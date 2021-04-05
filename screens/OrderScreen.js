import React, { useEffect, useState } from 'react';
import { Text, ScrollView, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Loader from '../components/Loader';
import { api } from '../api/api';
import { Products } from '../components/OrderScreenComponents/Products'

const statusTypes = {
  1: 'Принят',
  2: 'Отправлен'
};

const OrderScreen = ({ route }) => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const token = useSelector((state) => state.tokenSlice.token)
  const navigation = useNavigation();

  useEffect(() => {
    api.getOrderRequest(token, route.params.id)
      .then((json) => setData(json))
      .finally(() => setLoading(false))
  }, []);

  return (
    <Loader isLoading={isLoading}>
      <ScrollView>
        <Text>Заказ №{data.id}</Text>
        <Text>Адрес доставки: {data.address}</Text>
        <Text>Тип доставки: {data.delivery_type}</Text>
        <Text>Статус заказа: {statusTypes[data.status]}</Text>
        <Products products={data.products} />
        <Button title={'На главную'}
          onPress={() => navigation.navigate('Root')}
        />
      </ScrollView>
    </Loader>
  )
}

OrderScreen.navigationOptions = {
  header: null,
};

export default OrderScreen
