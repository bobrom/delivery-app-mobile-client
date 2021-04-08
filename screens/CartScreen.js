import React, { useEffect, useState } from 'react';
import { Products } from '../components/CartScreenComponents/Products'
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Loader from '../components/Loader';
import { getOrderProducts } from '../redux/reducers/cartSlice'

const CartScreen = () => {
  const [isLoading, setIsLoading] = useState(true)
  const cartProducts = useSelector((state) => state.cartSlice.cartProducts)
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getOrderProducts(setIsLoading))
  }, []);

  return (
    <Loader isLoading={isLoading}>
      <Products navigation={navigation} products={cartProducts} />
    </Loader>
  )
}

CartScreen.navigationOptions = {
  header: null,
};

export default CartScreen
