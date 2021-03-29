import { combineReducers } from '@reduxjs/toolkit'
import productsSlice from './reducers/productsSlice'
import tokenSlice from './reducers/tokenSlice'

export const rootReducer = combineReducers({
  productsSlice,
  tokenSlice,
})