import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders } from '../redux/reducers/ordersSlice'
import { Orders } from '../components/OrdersScreenComponents/Orders'
import Loader from '../components/Loader';
import { useIsFocused } from "@react-navigation/native";

const OrdersScreen = () => {
  const [isLoading, setLoading] = useState(true);
  const dispatch = useDispatch()
  const orders = useSelector((state) => state.ordersSlice.orders)
  const isFocused = useIsFocused()

  useEffect(() => {
    dispatch(getOrders(setLoading))
  }, [isFocused]);

  return (
    <Loader isLoading={isLoading}>
      <Orders orders={orders} />
    </Loader>
  )
}

OrdersScreen.navigationOptions = {
  header: null,
};

export default OrdersScreen
