import React from 'react'
import { Text, Image, View, TextInput, Button } from 'react-native';
import { styles } from '../productStyles'
import env from '../../env'

export const Product = ({ product, addProductToCart }) => {
  return (
    <View style={styles.productContainer}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Image
            style={styles.productImage}
            source={{
              uri: env.BASE_URL + product.image,
            }}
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
              <Text>Цена: {product.price} Р</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Кол-во:</Text>
            </View>
            <View style={styles.col}>
              <TextInput
                style={styles.input}
                keyboardType='numeric'
                onChangeText={(e) => product.amount = e}
                defaultValue={product.amount}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.btnBlock}>
        <Button
          title={'В корзину'}
          style={{ marginTop: 15 }}
          onPress={() => {
            addProductToCart(product);
          }}
        />
      </View>
    </View>
  );
}

