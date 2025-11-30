// App.js
import React from 'react';
import { WalletProvider } from '@tether/wdk-react-native';
import { supportedChains } from './config/chains'; // Aşağıda tanımla

const App = () => {
  return (
    <WalletProvider chains={supportedChains}>
      {/* Ana App Stack */}
    </WalletProvider>
  );
};

export default App;