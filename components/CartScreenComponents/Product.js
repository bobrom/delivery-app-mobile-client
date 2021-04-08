import React from 'react'
import { useDispatch } from 'react-redux'
import { Text, View, Button, Image } from 'react-native';
import { styles } from '../../components/productStyles'
import { removeProductFromCart } from '../../redux/reducers/cartSlice'
import env from '../../env'

export const Product = ({ product }) => {

  const dispatch = useDispatch()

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
      <View style={styles.btnBlock}>
        <Button
          title={'Удалить'}
          style={{ marginTop: 15 }}
          onPress={() => {
            dispatch(removeProductFromCart(product.id))
          }}
        />
      </View>
    </View>
  );
}