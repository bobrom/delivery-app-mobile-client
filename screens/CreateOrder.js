import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { createOrderStyles as styles } from './screensStyles/screensStyles'
import { DeliveryTypes } from '../components/CreateOrderComponents/DeliveryTypes'
import { Delivery } from '../components/CreateOrderComponents/Delivery'

const CreateOrderScreen = () => {
  const [selectedType, setSelectedType] = useState();
  const [address, setAddress] = useState();

  const navigation = useNavigation();

  const onConfirm = () => {
    navigation.navigate('ConfirmOrder', { address: address })
  }

  return (
    <View style={styles.container}>
      <DeliveryTypes setSelectedType={setSelectedType} selectedType={selectedType} />
      {selectedType === 'delivery' && (<Delivery setAddress={setAddress} address={address} onConfirm={onConfirm} />)}
    </View>
  );
}
CreateOrderScreen.navigationOptions = {
  header: null,
};
export default CreateOrderScreen


