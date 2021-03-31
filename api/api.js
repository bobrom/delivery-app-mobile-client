import env from '../env';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const api = {
  loginRequest: async (email, password) => {
    try {
      const response = await fetch(env.BASE_URL + '/api/login', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password,
        })
      });
      return await response.json();
    } catch (error) {
      console.error(error);
    }
  },
  registrationRequest: async (name, email, password, passConfirmation) => {
    try {
      const response = await fetch(env.BASE_URL + '/api/register', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: passConfirmation
        })
      });
      return await response.json();
    } catch (error) {
      console.error(error);
    }
  },
  getUserInfoRequest: (token) => {
    return fetch(env.BASE_URL + '/api/user', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
  },
  logoutRequest: async (token) => {
    try {
      const response = await fetch(env.BASE_URL + '/api/logout', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token
        }
      });
      return await response.json();
    } catch (error) {
      console.error(error);
    }
  },
  getProductsRequest: async (token) => {
    try {
      const response = await fetch(env.BASE_URL + '/api/products', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token
        }
      });
      const json = await response.json();
      json.forEach(element => element.amount = "1");
      return json;
    } catch (error) {
      console.error(error);
    }
  },
  getOrdersRequest: async (token) => {
    try {
      const response = await fetch(env.BASE_URL + '/api/orders', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token
        }
      })
      return await response.json()
    }
    catch (error) {
      console.error(error);
    }
  }
}
