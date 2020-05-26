import React, { useEffect, useState } from 'react';
import {StyleSheet } from 'react-native';

import Main from './components/Main';
import { createStore } from 'redux';
import { Provider } from 'react-redux';

const initialState = {
  token: false,
  cartProducts: [],
  orders: [],
  lastRefresh: false
};

const reducer = (state = initialState, action = {}) => {
  let products;
  switch (action.type) {
    case 'SET_TOKEN':
      return {
        ...state,
        token: action.value
      };
    case 'REMOVE_TOKEN':
      return {
        ...state,
        token: false
      };
    case 'ADD_TO_CART':
      products = state.cartProducts;
      let added = false;
      let product = {};
      product.id = action.product.id;
      product.name = action.product.name;
      product.image = action.product.image;
      product.price = action.product.price;
      product.amount = parseInt(action.product.amount);
      products.forEach((value, index) => {
        if (action.product.id === value.id) {
          products[index].amount += parseInt(action.product.amount);
          added = true;
        }
      });
      if(!added) {
        products.push(product);
      }
      return {
        ...state,
        cartProducts: products,
        lastRefresh: !state.lastRefresh
      };
    case 'REMOVE_FROM_CART':
      products = state.cartProducts;
      products.forEach((value, index) => {
        if (action.id === value.id) {
          products.splice(index, 1);
        }
      });
      return {
        ...state,
        cartProducts: products,
        lastRefresh: !state.lastRefresh
      };
    case 'SET_ORDERS':
      return {
        ...state,
        orders: action.orders,
        lastRefresh: !state.lastRefresh
      };
    case 'ADD_ORDER':
      let orders = state.orders;
      return {
        ...state,
        orders: orders,
        lastRefresh: !state.lastRefresh
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cartProducts: [],
        lastRefresh: !state.lastRefresh
      };
  }
  return state;
};

const store = createStore(reducer);

export default function App(props) {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  logoutBtn: {
    marginRight: 10
  }
});
