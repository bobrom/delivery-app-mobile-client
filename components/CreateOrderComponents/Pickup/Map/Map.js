import React from 'react'
import { Text } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import { createOrderStyles as styles } from '../../../../screens/screensStyles/screensStyles'

export const Map = ({ data, setAddress, address }) => {
  return (
    <>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 55.751244,
          longitude: 37.618423,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        {data.map(pickup => (
          <Marker
            coordinate={{ latitude: pickup.lat, longitude: pickup.long }}
            title={pickup.name}
            description={pickup.address}
            onCalloutPress={() => { setAddress(pickup.address) }}
            key={pickup.id}
          />
        ))}
      </MapView>
      <Text style={styles.mapText}>Выбранный пункт: {address}</Text>
    </>
  )
}