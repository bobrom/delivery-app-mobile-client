import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../api/api'
import AsyncStorage from '@react-native-async-storage/async-storage';

const initialState = {
  token: false,
}

export const tokenSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload === 'false' ? false : action.payload
    },
    removeToken(state) {
      state.token = false
    }
  },
})

export const { setToken, removeToken } = tokenSlice.actions

export const logout = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    await api.logoutRequest(token)
    await AsyncStorage.setItem('authToken', 'false');
    dispatch(removeToken())
  } catch (error) {
    console.error(error);
  }
}

export const getToken = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    console.log(token)
    dispatch(setToken(token))
  } catch (error) {
    console.error(error);
  }
}

export default tokenSlice.reducer