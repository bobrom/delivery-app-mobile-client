import React from 'react'
import { ScrollView } from 'react-native';
import { Product } from '../../components/HomeScreenComponents/Product'

export const Products = ({ addProductToCart, products }) => {
  return (
    <ScrollView>
      {products.map(product => (
        <Product key={product.id} product={product} addProductToCart={addProductToCart} />
      ))}
    </ScrollView>
  )
}