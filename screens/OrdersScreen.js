import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders } from '../redux/reducers/ordersSlice'
import { Orders } from '../components/OrdersScreenComponents/Orders'
import Loader from '../components/Loader';

const OrdersScreen = () => {
  const [isLoading, setLoading] = useState(false);
  const dispatch = useDispatch()
  const orders = useSelector((state) => state.ordersSlice.orders)

  useEffect(() => {
    dispatch(getOrders())
      .finally(() => setLoading(false))
  }, []);

  return (
    <Loader isLoading={isLoading}>
      {console.log(orders)}
      <Orders orders={orders} />
    </Loader>
  )
}

OrdersScreen.navigationOptions = {
  header: null,
};

export default OrdersScreen
