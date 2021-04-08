import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../api/api'
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
  cartProducts: [],
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      let added = false;
      let product = {};
      product.id = action.payload.id;
      product.name = action.payload.name;
      product.image = action.payload.image;
      product.price = action.payload.price;
      product.amount = parseInt(action.payload.amount);

      state.cartProducts.forEach((value, index) => {
        if (action.payload.id === value.id) {
          state.cartProducts[index].amount += parseInt(action.payload.amount);
          added = true;
        }
      });
      if (!added) {
        state.cartProducts.push(product);
      }
    },
    removeFromCart(state, action) {
      state.cartProducts.forEach((value, index) => {
        if (action.payload === value.id) {
          state.cartProducts.splice(index, 1);
        }
      });
    },
    clearCart(state) {
      state.cartProducts = []
    },
    setProductToCart(state, action) {
      state.cartProducts = action.payload
    }
  },
})

export const { addToCart, removeFromCart, clearCart, setProductToCart } = cartSlice.actions

export const addProductToCart = (product) => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      await api.addProductToCartRequest(token, product.id, product.amount)
      dispatch(addToCart(product))
    }
  }
  catch (error) {
    console.error(error)
  }
}

export const removeProductFromCart = (id) => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      await api.removeProductFromCartRequest(token, id)
      dispatch(removeFromCart(id))
    }
  }
  catch (error) {
    console.error(error)
  }
}

export const getOrderProducts = (setIsLoading) => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const response = await api.getCartProductsRequest(token)
      dispatch(setProductToCart(response))
      setIsLoading(false)
    }
  }
  catch (error) {
    console.error(error)
  }
}

export default cartSlice.reducer