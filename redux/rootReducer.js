import { combineReducers } from '@reduxjs/toolkit'
import cartSlice from './reducers/cartSlice'
import ordersSlice from './reducers/ordersSlice'
import tokenSlice from './reducers/tokenSlice'

export const rootReducer = combineReducers({
  cartSlice,
  ordersSlice,
  tokenSlice,
})