import './register-node-shims';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { DappProvider } from '@multiversx/sdk-dapp/wrappers/DappProvider';
import { TransactionsToastList } from '@multiversx/sdk-dapp/UI/TransactionsToastList';
import { SignTransactionsModals } from '@multiversx/sdk-dapp/UI/SignTransactionsModals';
import { NotificationModal } from '@multiversx/sdk-dapp/UI/NotificationModal';
import App from './App';
import './index.css';

const environment = 'devnet';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Router>
      <DappProvider
        environment={environment}
        customNetworkConfig={{
          name: 'customConfig',
          apiTimeout: 6000,
          walletConnectV2ProjectId: '9b1a9564f91cb659ffe21b73d5c4e2d8' // public test id
        }}
      >
        <TransactionsToastList />
        <NotificationModal />
        <SignTransactionsModals />
        <App />
      </DappProvider>
    </Router>
  </React.StrictMode>
);
