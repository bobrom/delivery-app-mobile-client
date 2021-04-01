import React, { useState } from 'react'
import { Text, StyleSheet } from 'react-native'
import { Picker } from '@react-native-picker/picker'

export const DeliveryTypes = () => {
  const [selectedType, setSelectedType] = useState();
  return (
    <>
      <Text style={styles.text}>Выберите способ получения заказа:</Text>
      <Picker
        selectedValue={selectedType}
        onValueChange={(itemValue, itemIndex) =>
          setSelectedType(itemValue)
        }
        style={styles.picker}>
        <Picker.Item label="Доставка" value="delivery" />
        <Picker.Item label="Самовывоз" value="pickup" />
      </Picker>
    </>
  )
}

export const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    marginBottom: 10
  },
  picker: {
    marginBottom: 10,
  }
})