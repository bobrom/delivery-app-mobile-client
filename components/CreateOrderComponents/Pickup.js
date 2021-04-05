import React, { useEffect, useState } from 'react'
import { RadioButton } from 'react-native-paper';
import { api } from '../../api/api';
import Loader from '../Loader';
import { Radio } from './Radio'

export const Pickup = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [value, setValue] = React.useState('');

  useEffect(() => {
    api.getAllPickups()
      .then((json) => {
        setData(json)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])
  return (
    <Loader isLoading={isLoading}>
      {console.log(value)}
      <RadioButton.Group onValueChange={newValue => setValue(newValue)} value={value}>
        {
          data.map((pickup) => <Radio text={pickup.name} value={pickup.address} />)
        }
      </RadioButton.Group>
    </Loader>

  )
}