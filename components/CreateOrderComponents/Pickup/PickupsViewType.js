import React from 'react'
import { Text } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { createOrderStyles as styles } from '../../../screens/screensStyles/screensStyles'

export const PickupsViewType = ({ setSelectedType, selectedType }) => {
  return (
    <>
      <Text style={styles.text}>Просмотр пунктов самовывоза:</Text>
      <Picker
        selectedValue={selectedType}
        onValueChange={(itemValue, itemIndex) =>
          setSelectedType(itemValue)
        }
        style={styles.picker}>
        <Picker.Item label="Списком" value="list" />
        <Picker.Item label="На карте" value="map" />
      </Picker>
    </>
  )
}