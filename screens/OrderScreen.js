import React, { useEffect, useState } from 'react';
import { Text, ScrollView, Button, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Loader from '../components/Loader';
import { api } from '../api/api';
import { createOrderStyles as styles } from '../screens/screensStyles/screensStyles'
import { statusTypes } from '../constants/constants'
import { Steps } from '../components/OrderScreenComponents/Steps'
import { Products } from '../components/OrderScreenComponents/Products'

const OrderScreen = ({ route }) => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState({});
  const token = useSelector((state) => state.tokenSlice.token)
  const navigation = useNavigation();

  useEffect(() => {
    api.getOrderRequest(token, route.params.id)
      .then((json) =>
        setData(json)
      )
      .then(() => setLoading(false))
      .catch((error) => console.log(error))
  }, []);

  return (
    <Loader isLoading={isLoading}>
      <ScrollView>
        <View style={styles.container}>
          {console.log(data.products)}
          <Text style={styles.text}>Заказ №{data.id}</Text>
          <Text style={styles.text}>Адрес доставки: {data.address}</Text>
          <Text style={styles.text}>Тип доставки: {data.delivery_type}</Text>
          <Text style={styles.text}>Статус заказа: {statusTypes[data.status]}</Text>
          <View style={{ flex: 1 }}>
            {data.status !== 4 && <Steps status={3 - 1} />}
            {/* {data.status !== 4 && <Steps status={data.status - 1} />} */}
          </View>
          <Products products={data.products} />
          <Button title={'На главную'}
            onPress={() => navigation.navigate('Root')}
          />
        </View>
      </ScrollView>
    </Loader>
  )
}

OrderScreen.navigationOptions = {
  header: null,
};

export default OrderScreen
