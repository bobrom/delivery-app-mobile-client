import React from 'react'
import { useNavigation } from '@react-navigation/core';
import { Text, View, FlatList, Button, StyleSheet } from 'react-native';

const statusTypes = {
  1: 'Принят',
  2: 'Отправлен'
};

export const Orders = ({ orders }) => {

  const navigation = useNavigation()

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        renderItem={({ item }) => <View key={item.id} style={styles.orderItem}>
          <Text style={styles.orderCol}>{item.id}</Text>
          <Text style={styles.orderCol}>{item.address}</Text>
          <Text style={styles.orderCol}>{statusTypes[item.status]}</Text>
          <Button
            title={'Подробнее'}
            style={styles.orderColAction}
            onPress={() => {
              navigation.navigate('Order', { id: item.id })
            }}
          />
        </View>}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12
  },
  orderItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  orderCol: {
    flex: 2,
  },
  orderColAction: {
    flex: 2,
  }
});