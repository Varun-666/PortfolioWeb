import React, { createContext, useContext } from 'react';
import rawPortfolioData from '../data/portfolio.json';
import type { PortfolioData } from '../types/portfolio';

interface PortfolioContextValue {
  data: PortfolioData;
}

const PORTFOLIO_DATA = rawPortfolioData as PortfolioData;

const PortfolioContext = createContext<PortfolioContextValue>({
  data: PORTFOLIO_DATA,
});

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioContext.Provider value={{ data: PORTFOLIO_DATA }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
