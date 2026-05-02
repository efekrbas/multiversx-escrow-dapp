#![no_std]

use multiversx_sc::imports::*;
use multiversx_sc::derive_imports::*;

#[derive(TypeAbi, TopEncode, TopDecode, NestedEncode, NestedDecode, ManagedVecItem, Clone)]
pub struct Offer<M: ManagedTypeApi> {
    pub creator: ManagedAddress<M>,
    pub receiver: ManagedAddress<M>,
    pub offered_token: TokenIdentifier<M>,
    pub offered_amount: BigUint<M>,
    pub requested_token: TokenIdentifier<M>,
    pub requested_amount: BigUint<M>,
}

#[multiversx_sc::contract]
pub trait TokenEscrow {
    #[init]
    fn init(&self) {
        if self.next_offer_id().get() == 0 {
            self.next_offer_id().set(1);
        }
    }

    /// Creates an escrow offer. Requires an ESDT payment.
    #[payable("*")]
    #[endpoint(createOffer)]
    fn create_offer(
        &self,
        receiver: ManagedAddress,
        requested_token: TokenIdentifier,
        requested_amount: BigUint,
    ) -> u64 {
        let payment = self.call_value().single_esdt();
        let caller = self.blockchain().get_caller();

        require!(payment.amount > 0, "Offered amount must be greater than 0");
        require!(requested_amount > 0, "Requested amount must be greater than 0");
        require!(caller != receiver, "Creator and receiver cannot be the same");

        let offer_id = self.next_offer_id().get();
        self.next_offer_id().set(offer_id + 1);

        let offer = Offer {
            creator: caller.clone(),
            receiver,
            offered_token: payment.token_identifier,
            offered_amount: payment.amount,
            requested_token,
            requested_amount,
        };

        self.offers(offer_id).set(&offer);
        self.user_offers(&caller).insert(offer_id);

        offer_id
    }

    /// Accepts an existing offer by sending the requested tokens.
    #[payable("*")]
    #[endpoint(acceptOffer)]
    fn accept_offer(&self, offer_id: u64) {
        let payment = self.call_value().single_esdt();
        let caller = self.blockchain().get_caller();

        require!(!self.offers(offer_id).is_empty(), "Offer does not exist");
        
        let offer = self.offers(offer_id).get();
        require!(caller == offer.receiver, "You are not the intended receiver");
        require!(payment.token_identifier == offer.requested_token, "Wrong token sent");
        require!(payment.amount == offer.requested_amount, "Wrong amount sent");

        // Remove offer before sending to avoid reentrancy/duplicate actions
        self.offers(offer_id).clear();
        self.user_offers(&offer.creator).swap_remove(&offer_id);

        // Send the initially offered tokens to the receiver (the caller)
        self.send().direct_esdt(
            &caller,
            &offer.offered_token,
            0,
            &offer.offered_amount,
        );

        // Send the requested tokens (from the payment) to the creator
        self.send().direct_esdt(
            &offer.creator,
            &payment.token_identifier,
            0,
            &payment.amount,
        );
    }

    /// Cancels a pending offer and refunds the creator's tokens.
    #[endpoint(cancelOffer)]
    fn cancel_offer(&self, offer_id: u64) {
        let caller = self.blockchain().get_caller();

        require!(!self.offers(offer_id).is_empty(), "Offer does not exist");
        let offer = self.offers(offer_id).get();
        
        require!(caller == offer.creator, "Only the creator can cancel this offer");

        // Remove offer
        self.offers(offer_id).clear();
        self.user_offers(&caller).swap_remove(&offer_id);

        // Refund the offered tokens to the creator
        self.send().direct_esdt(
            &caller,
            &offer.offered_token,
            0,
            &offer.offered_amount,
        );
    }

    // --- View Functions ---

    #[view(getOffer)]
    #[storage_mapper("offers")]
    fn offers(&self, offer_id: u64) -> SingleValueMapper<Offer<Self::Api>>;

    #[view(getUserOffers)]
    #[storage_mapper("userOffers")]
    fn user_offers(&self, user: &ManagedAddress) -> UnorderedSetMapper<u64>;

    // --- Internal Storage ---

    #[storage_mapper("nextOfferId")]
    fn next_offer_id(&self) -> SingleValueMapper<u64>;
}
