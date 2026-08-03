"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type WalletContextType = {
  address: string;
  connect: (wallet: string) => void;
  disconnect: () => void;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [address, setAddress] = useState("");

  useEffect(() => {
    const savedWallet = localStorage.getItem("wallet");

    if (savedWallet) {
      setAddress(savedWallet);
    }
  }, []);

  const connect = (wallet: string) => {
    setAddress(wallet);
    localStorage.setItem("wallet", wallet);
  };

  const disconnect = () => {
    setAddress("");
    localStorage.removeItem("wallet");
  };

  return (
    <WalletContext.Provider
      value={{
        address,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("useWallet must be used inside WalletProvider");
  }

  return context;
}