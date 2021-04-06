import React from 'react'
import { View } from 'react-native';
import { RadioButton } from 'react-native-paper';

export const Radio = ({ text, value }) => {
  return (
    <>
      <View>
        <RadioButton.Item value={value} label={text} />
      </View>
    </>
  )
}