import { sendTransaction } from '@tether/wdk-react-native';

const SendTx = ({ to, amount, chainId }) => {
  const handleSend = async () => {
    const tx = await sendTransaction({
      to,
      value: ethers.utils.parseEther(amount),
      chainId,
      gasPrice: await getGasPrice(chainId), // WDK helper
    });
    Alert.alert('Başarılı!', `Tx Hash: ${tx.hash}`);
  };
  // UI ile tetikle
};