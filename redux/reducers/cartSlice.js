import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cartProducts: [],
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      let added = false;
      let product = {};
      product.id = action.payload.id;
      product.name = action.payload.name;
      product.image = action.payload.image;
      product.price = action.payload.price;
      product.amount = parseInt(action.payload.amount);

      state.cartProducts.forEach((value, index) => {
        if (action.payload.id === value.id) {
          state.cartProducts[index].amount += parseInt(action.payload.amount);
          added = true;
        }
      });
      if (!added) {
        state.cartProducts.push(product);
      }
    },
    removeFromCart(state, action) {
      console.log('123')
      state.cartProducts.forEach((value, index) => {
        if (action.payload === value.id) {
          state.cartProducts.splice(index, 1);
        }
      });
    },
    clearCart(state) {
      state.cartProducts = []
    }
  },
})

export const { addToCart, removeFromCart } = cartSlice.actions

export default cartSlice.reducer