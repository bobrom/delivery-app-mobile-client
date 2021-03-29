import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cartProducts: [],
  orders: [],
  lastRefresh: false
}

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addToCart(state, action) {
      let added = false;
      let product = {};
      product.id = action.product.id;
      product.name = action.product.name;
      product.image = action.product.image;
      product.price = action.product.price;
      product.amount = parseInt(action.product.amount);

      state.cartProducts.forEach((value, index) => {
        if (action.product.id === value.id) {
          products[index].amount += parseInt(action.product.amount);
          added = true;
        }
      });
      if (!added) {
        state.cartProducts.push(product);
      }
      state.lastRefresh = !state.lastRefresh
    },
    removeFromCart(state, action) {
      state.cartProducts.forEach((value, index) => {
        if (action.id === value.id) {
          products.splice(index, 1);
        }
      });
      state.lastRefresh = !state.lastRefresh
    },
    setOrders(state, action) {
      state.orders = action.orders
      state.lastRefresh = !state.lastRefresh
    },
    addOrder(state, action) {
      state.orders = [...state.orders, action.order]
      state.lastRefresh = !state.lastRefresh
    },
    clearCart(state) {
      state.cartProducts = []
      state.lastRefresh = !state.lastRefresh
    }
  },
})

export default productsSlice.reducer