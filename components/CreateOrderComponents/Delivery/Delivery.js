import React, { useEffect, useState } from 'react'
import { DateAndTimePicker } from './DateAndTimePicker'
import { createOrderStyles as styles } from '../../../screens/screensStyles/screensStyles'
import { Text, TextInput, Button } from 'react-native';

export const Delivery = ({ setAddress, onConfirm, address, setDeliveryDate }) => {
  const [isDisabled, setIsDisabled] = useState(false)

  useEffect(() => {
    setAddress('')
  }, [])

  return (
    <>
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
      <DateAndTimePicker setIsDisabled={setIsDisabled} setDeliveryDate={setDeliveryDate} />
      <Button
        disabled={isDisabled || !address}
        title={'Оформить заказ'}
        style={styles.input}
        onPress={onConfirm}
      />
      {isDisabled && <Text style={{ ...styles.text, color: 'red', textAlign: 'center' }}>Неверная дата и время доставки</Text>}
    </>
  )
}