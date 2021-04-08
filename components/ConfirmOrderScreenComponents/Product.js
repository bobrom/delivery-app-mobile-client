import React from 'react'
import { Text, View, Image } from 'react-native';
import { styles } from '../../components/productStyles'
import env from '../../env';


export const Product = ({ product }) => {
  return (
    <View style={styles.productContainer}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Image
            source={{
              uri: env.BASE_URL + product.image,
            }}
            style={styles.productImage}
          />
        </View>
        <View style={styles.col}>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>{product.name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Кол-во: {product.amount}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Цена: {product.price} Р</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Всего: {product.price * product.amount} Р</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}