import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { createOrderStyles as styles } from './screensStyles/screensStyles'
import { DeliveryTypes } from '../components/CreateOrderComponents/DeliveryTypes'
import { Delivery } from '../components/CreateOrderComponents/Delivery'
import { Pickup } from '../components/CreateOrderComponents/Pickup'
import moment from 'moment'
import 'moment/locale/ru'
moment.locale('ru')

const CreateOrderScreen = () => {
  const [selectedType, setSelectedType] = useState('delivery');
  const [address, setAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(moment(new Date()).format('LLLL'))

  const navigation = useNavigation();

  const onConfirm = () => {
    navigation.navigate('ConfirmOrder', { address: address, deliveryType: selectedType, deliveryDate: deliveryDate })
  }

  return (
    <View style={styles.container}>
      <DeliveryTypes setSelectedType={setSelectedType} selectedType={selectedType} />
      {selectedType === 'Доставка' && (<Delivery setAddress={setAddress} address={address} onConfirm={onConfirm} setDeliveryDate={setDeliveryDate} />)}
      {selectedType === 'Самовывоз' && (<Pickup />)}
    </View>
  );
}
CreateOrderScreen.navigationOptions = {
  header: null,
};
export default CreateOrderScreen


