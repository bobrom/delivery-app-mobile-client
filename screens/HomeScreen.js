import React, { useEffect, useState } from 'react';
import { Text, View, TouchableHighlight, Modal } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Products } from '../components/HomeScreenComponents/Products'
import { useNavigation } from '@react-navigation/native';
import { addProductToCart } from '../redux/reducers/cartSlice'
import { api } from '../api/api'
import { homeScreenStyles as styles } from './screensStyles/screensStyles'
import Loader from '../components/Loader';


const HomeScreen = () => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const token = useSelector((state) => state.tokenSlice.token)

  const dispatch = useDispatch()
  const navigation = useNavigation();

  const addProductToCartHandler = (product) => {
    dispatch(addProductToCart(product))
    setModalVisible(true);
  }

  useEffect(() => {
    api.getProductsRequest(token)
      .then((json) => {
        setData(json)
      })
      .then(() => setLoading(false))
      .catch((error) => {
        console.error(error)
      })
  }, []);

  return (
    <Loader isLoading={isLoading}>
      <View>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>Товар успешно добавлен в корзину!</Text>
              <TouchableHighlight
                style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
                onPress={() => {
                  setModalVisible(!modalVisible);
                }}
              >
                <Text style={styles.textStyle}>Продолжить</Text>
              </TouchableHighlight>
              <TouchableHighlight
                style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
                onPress={() => {
                  setModalVisible(!modalVisible);
                  navigation.navigate('Cart');
                }}
              >
                <Text style={styles.textStyle}>Перейти в корзину</Text>
              </TouchableHighlight>
            </View>
          </View>
        </Modal>
        <Products addProductToCart={addProductToCartHandler} products={data} />
      </View >
    </Loader>
  )
}

HomeScreen.navigationOptions = {
  header: null,
};

export default HomeScreen
