import { useGetAccountInfo } from '@multiversx/sdk-dapp/hooks/account/useGetAccountInfo';
import { logout } from '@multiversx/sdk-dapp/utils/logout';
import { ExtensionLoginButton } from '@multiversx/sdk-dapp/UI/extension/ExtensionLoginButton';
import { WebWalletLoginButton } from '@multiversx/sdk-dapp/UI/webWallet/WebWalletLoginButton';
import { WalletConnectLoginButton } from '@multiversx/sdk-dapp/UI/walletConnect/WalletConnectLoginButton';
import Dashboard from './components/Dashboard';
import CreateOffer from './components/CreateOffer';
import './index.css';

export default function App() {
  const { address } = useGetAccountInfo();
  const isLoggedIn = Boolean(address);

  const handleLogout = () => {
    logout(`${window.location.origin}/`);
  };

  return (
    <div className="app-container">
      <header className="header glassmorphism">
        <div className="logo">Escrow DApp</div>
        <div className="header-actions">
          {isLoggedIn ? (
            <button className="btn btn-outline" onClick={handleLogout}>
              Disconnect ({address.substring(0, 6)}...{address.substring(address.length - 4)})
            </button>
          ) : null}
        </div>
      </header>

      <main className="main-content">
        {!isLoggedIn ? (
          <div className="login-card glassmorphism-dark">
            <h1 className="title-gradient">Connect Your Wallet</h1>
            <p className="subtitle">Choose a provider to access the escrow platform</p>
            <div className="login-buttons">
              <ExtensionLoginButton
                callbackRoute="/"
                buttonClassName="btn btn-primary btn-full"
                loginButtonText="DeFi Wallet Extension"
              />
              <WebWalletLoginButton
                callbackRoute="/"
                buttonClassName="btn btn-secondary btn-full"
                loginButtonText="Web Wallet"
              />
              <WalletConnectLoginButton
                callbackRoute="/"
                loginButtonText="xPortal App"
                buttonClassName="btn btn-tertiary btn-full"
              />
            </div>
          </div>
        ) : (
          <div className="dashboard-layout">
            <Dashboard address={address} />
            <CreateOffer />
          </div>
        )}
      </main>
    </div>
  );
}
