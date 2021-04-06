import React from 'react'
import { RadioButton } from 'react-native-paper';
import { Radio } from './Radio'

export const RadioButtons = ({ setAddress, data, address }) => {
  return (
    <RadioButton.Group onValueChange={newValue => {
      setAddress(newValue)
    }} value={address}>
      {
        data.map((pickup) => <Radio text={pickup.name} value={pickup.address} key={pickup.id} />)
      }
    </RadioButton.Group>
  )
}