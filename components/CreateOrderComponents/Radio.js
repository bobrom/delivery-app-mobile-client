import React from 'react'
import { View, Text } from 'react-native';
import { RadioButton } from 'react-native-paper';

export const Radio = ({ text, value }) => {
  return (
    <>
      <View>
        <Text>{text}</Text>
        <RadioButton value={value} />
      </View>
    </>
  )
}