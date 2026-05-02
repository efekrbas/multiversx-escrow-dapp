import React, { useState } from 'react';
import { sendTransactions } from '@multiversx/sdk-dapp/services/transactions/sendTransactions';
import { useTrackTransactionStatus } from '@multiversx/sdk-dapp/hooks/transactions/useTrackTransactionStatus';

const toHex = (str: string) => str.split('').map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');

export default function CreateOffer() {
  const [receiver, setReceiver] = useState('');
  const [offeredToken, setOfferedToken] = useState('');
  const [offeredAmount, setOfferedAmount] = useState('');
  const [requestedToken, setRequestedToken] = useState('');
  const [requestedAmount, setRequestedAmount] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Escrow contract address on devnet
  const CONTRACT_ADDRESS = 'erd1qqqqqqqqqqqqqpgqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqllq24z';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiver || !offeredToken || !offeredAmount || !requestedToken || !requestedAmount) return;

    // A simplified hex conversion for smart contract calls
    const offeredAmountHex = BigInt(Math.floor(parseFloat(offeredAmount) * 1e18)).toString(16);
    const requestedAmountHex = BigInt(Math.floor(parseFloat(requestedAmount) * 1e18)).toString(16);
    const tokenHex = toHex(offeredToken);
    const requestedTokenHex = toHex(requestedToken);
    const funcNameHex = toHex('createOffer');
    // Note: Receiver should be decoded properly to bech32 hex using @multiversx/sdk-core in a real app
    // For this boilerplate, we'll keep the mock string building.
    
    // ESDTTransfer argument format:
    // ESDTTransfer@token@amount@funcName@arg1@arg2
    const data = `ESDTTransfer@${tokenHex}@${offeredAmountHex}@${funcNameHex}@${receiver}@${requestedTokenHex}@${requestedAmountHex}`; 
    
    const { sessionId: newSessionId } = await sendTransactions({
      transactions: [{
        value: '0',
        data: data,
        receiver: CONTRACT_ADDRESS,
        gasLimit: 10000000
      }],
      transactionsDisplayInfo: {
        processingMessage: 'Processing Offer Creation',
        errorMessage: 'An error has occurred during creation',
        successMessage: 'Offer created successfully'
      },
      redirectAfterSign: false
    });
    
    if (newSessionId) {
      setSessionId(newSessionId);
    }
  };

  useTrackTransactionStatus({
    transactionId: sessionId,
    onSuccess: () => {
      console.log('Transaction Success!');
      alert('Transaction Successful! Offer Created.');
      setSessionId(null);
    },
    onFail: (transaction) => {
      console.error('Transaction Failed!', transaction);
      alert('Transaction Failed.');
      setSessionId(null);
    },
    onCancelled: () => {
      setSessionId(null);
    }
  });

  return (
    <div className="create-offer-card glassmorphism">
      <h2 className="title-gradient">Create Offer</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="input-group">
          <label>Receiver Address</label>
          <input 
            type="text" 
            placeholder="erd1..." 
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
          />
        </div>
        <div className="grid-2">
          <div className="input-group">
            <label>Offered Token ID</label>
            <input 
              type="text" 
              placeholder="e.g. USDC-123456" 
              value={offeredToken}
              onChange={(e) => setOfferedToken(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Offered Amount</label>
            <input 
              type="number" 
              placeholder="0.00" 
              step="0.01"
              value={offeredAmount}
              onChange={(e) => setOfferedAmount(e.target.value)}
            />
          </div>
        </div>
        <div className="grid-2">
          <div className="input-group">
            <label>Requested Token ID</label>
            <input 
              type="text" 
              placeholder="e.g. MEX-123456" 
              value={requestedToken}
              onChange={(e) => setRequestedToken(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Requested Amount</label>
            <input 
              type="number" 
              placeholder="0.00" 
              step="0.01"
              value={requestedAmount}
              onChange={(e) => setRequestedAmount(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-full submit-btn">Submit Offer</button>
      </form>
    </div>
  );
}
