import React from 'react';
import { Products } from '../components/CartScreenComponents/Products'
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Loader from '../components/Loader';

const CartScreen = () => {

  const cartProducts = useSelector((state) => state.cartSlice.cartProducts)
  const navigation = useNavigation();

  return (
    <Loader>
      <Products navigation={navigation} products={cartProducts} />
    </Loader>
  )
}

CartScreen.navigationOptions = {
  header: null,
};

export default CartScreen
