import React from 'react'
import { Text, Image, View, TextInput, Button, StyleSheet } from 'react-native';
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

const styles = StyleSheet.create({
  productContainer: {
    padding: 15,
    margin: 15,
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  row: {
    flexDirection: 'row'
  },
  col: {

  },
  btnBlock: {
    //display: 'block'
  },
  productName: {
    //display: 'block'
    //fontSize: 17,
  },
  productNum: {
    //fontSize: 17,
  },
  productPrice: {
    //display: 'block'
    //fontSize: 17,
  },
  productImage: {
    width: 100,
    height: 100,
  },
  input: {
    borderWidth: 1,
    borderColor: '#808080',
    textAlign: 'center'
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  openButton: {
    backgroundColor: "#F194FF",
    borderRadius: 20,
    padding: 10,
    elevation: 2
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  }
});