import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../api/api'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clearCart } from '../reducers/cartSlice'

const initialState = {
  orders: [],
}

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders(state, action) {
      state.orders = action.payload
    },
    addOrder(state, action) {
      state.orders = [...state.orders, action.payload]
    }
  },
})

const { setOrders, addOrder } = ordersSlice.actions

export const getOrders = (setLoading) => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const json = await api.getOrdersRequest(token)
      dispatch(setOrders(json))
      setLoading(false)
    }
  }
  catch (error) {
    console.error(error);
  }
}

export const createOrder = (ids, address, deliveryType, deliveryDate) => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const json = await api.createOrderRequest(token, ids, address, deliveryType, deliveryDate)
      console.log(json)
      dispatch(clearCart())
      dispatch(addOrder(json))
    }
  }
  catch (error) {
    console.error(error)
  }
}

export default ordersSlice.reducer