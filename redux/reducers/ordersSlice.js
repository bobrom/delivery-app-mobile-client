import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../api/api'
import AsyncStorage from '@react-native-async-storage/async-storage';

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

const { setOrders } = ordersSlice.actions

export const getOrders = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const json = await api.getOrdersRequest(token)
      console.log(json)
      dispatch(setOrders(json))
    }
  }
  catch (error) {
    console.error(error);
  }
}

export default ordersSlice.reducer