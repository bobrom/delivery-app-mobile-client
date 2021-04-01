import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Text, View, TextInput, Button } from 'react-native';
import { createOrderStyles as styles } from './screensStyles/screensStyles'
import { DeliveryTypes } from '../components/CreateOrderComponents/DeliveryTypes'

const CreateOrderScreen = () => {
  const [address, setAddress] = useState();

  const navigation = useNavigation();

  const onConfirm = () => {
    navigation.navigate('ConfirmOrder', { address: address })
  }

  return (
    <View style={styles.container}>
      <DeliveryTypes />
      <Text style={styles.text}>Введите адрес доставки</Text>
      <TextInput
        placeholder="Адрес"
        placeholderTextColor="#000"
        returnKeyType="go"
        autoCapitalize="none"
        value={address}
        onChangeText={(address) => setAddress(address)}
        style={styles.input}
      />
      <Button
        title={'Оформить заказ'}
        style={styles.input}
        onPress={onConfirm}
      />
    </View>
  );
}
CreateOrderScreen.navigationOptions = {
  header: null,
};
export default CreateOrderScreen


