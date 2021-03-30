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

export const logout = () => async (dispatch) => {
  try {
    await api.logoutRequest()
    await AsyncStorage.setItem('authToken', (false).toString());
    dispatch(tokenSlice.actions.removeToken())
  } catch (error) {
    console.error(error);
  }
}

export const getToken = () => async (dispatch) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      const response = await api.getUserInfoRequest(token)
      dispatch(tokenSlice.actions.setToken(response))
    }
  } catch (error) {
    console.error(error);
  }
}

export default tokenSlice.reducer