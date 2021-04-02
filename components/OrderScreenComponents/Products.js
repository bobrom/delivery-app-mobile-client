import React from 'react'
import { Product } from './Product'

export const Products = ({ products }) => {
  let productsList = products.map(product => (
    <Product key={product.id} product={product} />
  ));
  return productsList
}