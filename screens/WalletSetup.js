import React, { useState } from 'react';
import { View, Button, Text, Alert } from 'react-native';
import { generateMnemonic, validateMnemonic } from 'bip39';
import { derivePath } from 'ethers'; // HD wallet için
import Keychain from 'react-native-keychain'; // Güvenli depolama
import { useWallet } from '@tether/wdk-react-native';

const WalletSetup = () => {
  const { createWallet, importWallet } = useWallet();
  const [mnemonic, setMnemonic] = useState('');

  const createNewWallet = async () => {
    const seed = generateMnemonic(128); // 12 kelime
    setMnemonic(seed);
    await Keychain.setGenericPassword('wallet_seed', seed); // Güvenli sakla
    await createWallet(seed, 'eth'); // Varsayılan chain
    Alert.alert('Cüzdan Oluşturuldu!', `Seed: ${seed}\nYedekle!`);
  };

  const importExisting = () => {
    if (validateMnemonic(mnemonic)) {
      importWallet(mnemonic);
    } else {
      Alert.alert('Hata', 'Geçersiz seed phrase');
    }
  };

  return (
    <View>
      <Button title="Yeni Cüzdan Oluştur" onPress={createNewWallet} />
      <Text>Seed Phrase: {mnemonic}</Text>
      <Button title="Mevcut İçe Aktar" onPress={importExisting} />
    </View>
  );
};

export default WalletSetup;