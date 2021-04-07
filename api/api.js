import env from '../env';

export const api = {
  loginRequest: async (email, password) => {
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
  },
  registrationRequest: async (name, email, password, passConfirmation) => {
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
  },
  logoutRequest: async (token) => {
    const response = await fetch(env.BASE_URL + '/api/logout', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    });
    return await response.json();
  },
  getProductsRequest: async (token) => {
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
  },
  getOrdersRequest: async (token) => {
    const response = await fetch(env.BASE_URL + '/api/orders', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
    return await response.json()
  },
  getCartProductsRequest: async (token) => {
    const response = await fetch(env.BASE_URL + '/api/cart-products', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
    return await response.json()
  },
  createOrderRequest: async (token, ids, address, deliveryType, deliveryDate) => {
    const response = await fetch(env.BASE_URL + '/api/create-order', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({
        products: ids,
        address: address,
        delivery_type: deliveryType,
        delivery_date: deliveryDate
      })
    })
    return await response.json()
  },
  addProductToCartRequest: async (token, id, amount) => {
    const response = await fetch(env.BASE_URL + '/api/add-to-cart/' + id + '/' + amount, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
    const json = await response.json()
  },
  removeProductFromCartRequest: async (token, id) => {
    const response = await fetch(env.BASE_URL + '/api/remove-from-cart/' + id, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
    return await response.json()
  },
  getOrderRequest: async (token, id) => {
    const response = await fetch(env.BASE_URL + '/api/order/' + id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    })
    return await response.json()
  },
  getAllPickups: async () => {
    const response = await fetch(env.BASE_URL + '/api/pickups/', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      }
    })
    return await response.json()
  }
}
