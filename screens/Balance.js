import React, { useEffect, useState } from 'react';
import { Text, FlatList } from 'react-native';
import { useWallet } from '@tether/wdk-react-native';

const Balance = () => {
  const { getBalance, selectedChain } = useWallet();
  const [balances, setBalances] = useState([]);

  useEffect(() => {
    const fetchBalances = async () => {
      const bals = await getBalance(supportedChains.find(c => c.id === selectedChain.id));
      setBalances(bals); // [{ symbol: 'USDT', amount: '100.5', chain: 'eth' }, ...]
    };
    fetchBalances();
  }, [selectedChain]);

  return (
    <FlatList
      data={balances}
      renderItem={({ item }) => <Text>{item.symbol}: {item.amount} ({item.chain})</Text>}
      keyExtractor={item => item.symbol}
    />
  );
};

export default Balance;