import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

const CreateOrderScreen = () => {
  const [address, setAddress] = useState();

  const navigation = useNavigation();

  const onConfirm = () => {
    navigation.navigate('ConfirmOrder', { address: address })
  }

  return (
    <View style={styles.container}>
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

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  text: {
    fontSize: 18,
    marginBottom: 20
  },
  input: {
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 10,
    color: '#000',
    paddingHorizontal: 10
  },
});
