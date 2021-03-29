import env from '../env';
import AsyncStorage from '@react-native-async-storage/async-storage';

const token = AsyncStorage.getItem('authToken');

export const api = {
  getUserInfoRequest: (token) => {
    fetch(env.BASE_URL + '/api/user', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
  },
  logoutRequest: () => {
    fetch(env.BASE_URL + '/api/logout', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
      .then((response) => response.json())
      .then(() => {
        AsyncStorage.setItem('authToken', false);
      })
      .catch((error) => {
        console.error(error);
      });
  }
}
