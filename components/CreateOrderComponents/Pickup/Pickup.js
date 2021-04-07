import React, { useEffect, useState } from 'react'
import { api } from '../../../api/api';
import Loader from '../../Loader';
import { PickupsViewType } from './PickupsViewType'
import { Button } from 'react-native';
import { Map } from './Map/Map'
import { RadioButtons } from './RadioButtons/RadioButtons'
import { createOrderStyles } from '../../../screens/screensStyles/screensStyles'

export const Pickup = ({ setAddress, onConfirm, address }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedType, setSelectedType] = useState('list');
  const [data, setData] = useState([])

  useEffect(() => {
    api.getAllPickups()
      .then((json) => {
        setData(json)
        setIsLoading(false)
      })
      .catch((error) => console.error(error))
    setAddress('')
  }, [])

  return (
    <Loader isLoading={isLoading}>
      <PickupsViewType setSelectedType={setSelectedType} selectedType={selectedType} />
      {selectedType === 'list' && (
        <RadioButtons data={data} setAddress={setAddress} address={address} />
      )}
      {selectedType === 'map' && (
        <Map data={data} setAddress={setAddress} address={address} />
      )}
      <Button
        disabled={!address}
        title={'Оформить заказ'}
        style={createOrderStyles.input}
        onPress={onConfirm}
      />
    </Loader>
  )
}