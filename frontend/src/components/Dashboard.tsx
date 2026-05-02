import { useEffect, useState } from 'react';
import { useGetNetworkConfig } from '@multiversx/sdk-dapp/hooks/useGetNetworkConfig';
import axios from 'axios';

interface DashboardProps {
  address: string;
}

interface EsdtToken {
  identifier: string;
  name: string;
  balance: string;
  decimals: number;
}

export default function Dashboard({ address }: DashboardProps) {
  const { network } = useGetNetworkConfig();
  const [tokens, setTokens] = useState<EsdtToken[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!address || !network.apiAddress) return;

    const fetchBalances = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${network.apiAddress}/accounts/${address}/tokens`
        );
        setTokens(response.data);
      } catch (err) {
        console.error("Failed to fetch tokens", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBalances();
  }, [address, network.apiAddress]);

  return (
    <div className="dashboard-card glassmorphism">
      <h2>Your Assets</h2>
      {loading ? (
        <div className="loader"></div>
      ) : tokens.length === 0 ? (
        <p className="empty-state">No ESDT tokens found.</p>
      ) : (
        <div className="token-list">
          {tokens.map((t) => (
            <div key={t.identifier} className="token-item">
              <span className="token-name">{t.name}</span>
              <span className="token-badge">{t.identifier}</span>
              <span className="token-balance">
                {(Number(t.balance) / Math.pow(10, t.decimals || 18)).toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
