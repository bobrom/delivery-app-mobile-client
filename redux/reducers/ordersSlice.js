import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  orders: [],
}

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders(state, action) {
      state.orders = action.orders
      state.lastRefresh = !state.lastRefresh
    },
    addOrder(state, action) {
      state.orders = [...state.orders, action.order]
      state.lastRefresh = !state.lastRefresh
    }
  },
})

export default ordersSlice.reducer