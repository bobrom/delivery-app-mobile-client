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
      state.token = action.payload
    },
    removeToken(state) {
      state.token = false
    }
  },
})

const { setToken, removeToken } = tokenSlice.actions

export const logout = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    await api.logoutRequest(token)
    await AsyncStorage.setItem('authToken', (false).toString());
    dispatch(removeToken())
  } catch (error) {
    console.error(error);
  }
}

export const getToken = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const response = await api.getUserInfoRequest(token)
      const json = await response.json()
      dispatch(setToken(json))
    }
  } catch (error) {
    console.error(error);
  }
}

export default tokenSlice.reducer