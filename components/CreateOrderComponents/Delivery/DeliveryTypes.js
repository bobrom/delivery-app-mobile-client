import React from 'react'
import { Text, StyleSheet } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { createOrderStyles as styles } from '../../../screens/screensStyles/screensStyles'

export const DeliveryTypes = ({ setSelectedType, selectedType }) => {
  return (
    <>
      <Text style={styles.text}>Выберите способ получения заказа:</Text>
      <Picker
        selectedValue={selectedType}
        onValueChange={(itemValue, itemIndex) =>
          setSelectedType(itemValue)
        }
        style={styles.picker}>
        <Picker.Item label="Доставка" value="Доставка" />
        <Picker.Item label="Самовывоз" value="Самовывоз" />
      </Picker>
    </>
  )
}