import { useState, useEffect, useCallback } from 'react';
import { API_URL } from '@/lib/constants';

export interface TrendingToken {
  symbol: string;
  name: string;
  mint: string;
  icon: string | null;
  price: number;
  priceFormatted: string;
  change24h: number;
  change1h: number;
  up: boolean;
  volume24h: number;
  mcap: number;
  sparkline: number[];
}

export interface EarnRate {
  token: string;
  icon?: string | null;
  apy: string;
  apyNum: number;
  tvl?: string;
}

export interface Prediction {
  id: string;
  title: string;
  category: string;
  imageUrl?: string | null;
  volume: string;
  volume24h: string;
  marketsCount: number;
  isLive: boolean;
}

export interface MarketData {
  tokens: TrendingToken[];
  earnRates: EarnRate[];
  predictions: Prediction[];
  loading: boolean;
  lastUpdated: Date | null;
}

// Sparkline price history
const sparkHistory: Record<string, number[]> = {};

export function useMarketData(refreshInterval = 30000): MarketData {
  const [tokens, setTokens] = useState<TrendingToken[]>([]);
  const [earnRates, setEarnRates] = useState<EarnRate[]>([]);
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Fetch trending tokens from our backend → Jupiter search API
  const fetchTrending = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/jupiter/trending`, {
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) return;

      const json = await res.json();
      const rawTokens = json?.data?.tokens || json?.tokens || [];

      if (!Array.isArray(rawTokens) || rawTokens.length === 0) return;

      const result: TrendingToken[] = rawTokens
        .filter((t: any) => t.price > 0)
        .map((t: any) => {
          // Build sparkline
          if (!sparkHistory[t.symbol]) sparkHistory[t.symbol] = [];
          sparkHistory[t.symbol].push(t.price);
          if (sparkHistory[t.symbol].length > 12) sparkHistory[t.symbol].shift();

          const change24h = typeof t.change24h === 'number' ? Math.round(t.change24h * 100) / 100 : 0;
          const change1h = typeof t.change1h === 'number' ? Math.round(t.change1h * 100) / 100 : 0;

          return {
            symbol: t.symbol,
            name: t.name || t.symbol,
            mint: t.mint || '',
            icon: t.icon || null,
            price: t.price,
            priceFormatted: formatPrice(t.price),
            change24h,
            change1h,
            up: change24h >= 0,
            volume24h: t.volume24h || 0,
            mcap: t.mcap || 0,
            sparkline: [...(sparkHistory[t.symbol] || [])],
          };
        });

      if (result.length > 0) {
        setTokens(result);
        setLastUpdated(new Date());
      }
    } catch (err) {
      console.error('Trending fetch failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchEarnRates = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/jupiter/earn/tokens`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return;

      const json = await res.json();
      const list = json?.data?.tokens || json?.data || [];

      if (Array.isArray(list) && list.length > 0) {
        setEarnRates(list.slice(0, 6).map((t: any) => {
          const apyNum = typeof t.apy === 'number' ? t.apy : 0;
          const tvlNum = typeof t.tvl === 'number' ? t.tvl : 0;
          return {
            token: t.symbol || t.token || 'Unknown',
            icon: t.icon || null,
            apy: apyNum > 0 ? `${apyNum.toFixed(2)}%` : '—',
            apyNum,
            tvl: tvlNum > 1e6 ? `$${(tvlNum / 1e6).toFixed(0)}M` : (tvlNum > 1e3 ? `$${(tvlNum / 1e3).toFixed(0)}K` : undefined),
          };
        }));
      }
    } catch { /* silent */ }
  }, []);

  const fetchPredictions = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/jupiter/prediction/events`, {
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) return;

      const json = await res.json();
      const events = json?.data?.events || json?.data || [];

      if (Array.isArray(events) && events.length > 0) {
        setPredictions(events.map((e: any) => ({
          id: e.id || '',
          title: e.title || 'Unknown',
          category: e.category || '',
          imageUrl: e.imageUrl || null,
          volume: formatVol(e.volumeUsd || 0),
          volume24h: formatVol(e.volume24h || 0),
          marketsCount: e.marketsCount || 0,
          isLive: e.isLive || false,
        })));
      }
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    fetchTrending();
    fetchEarnRates();
    fetchPredictions();

    const trendingInterval = setInterval(fetchTrending, refreshInterval);
    const earnInterval = setInterval(fetchEarnRates, 120000);
    const predInterval = setInterval(fetchPredictions, 120000);

    return () => {
      clearInterval(trendingInterval);
      clearInterval(earnInterval);
      clearInterval(predInterval);
    };
  }, [fetchTrending, fetchEarnRates, fetchPredictions, refreshInterval]);

  return { tokens, earnRates, predictions, loading, lastUpdated };
}

function formatVol(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(0)}K`;
  return v > 0 ? `$${v.toFixed(0)}` : '—';
}

function formatPrice(price: number): string {
  if (price >= 1000) return `$${price.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  return `$${price.toFixed(6)}`;
}
