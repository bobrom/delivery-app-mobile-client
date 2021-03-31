import React, { useEffect, useState } from 'react';
import { Text, View, Modal, TouchableHighlight, StyleSheet } from 'react-native';
import { Products } from '../components/ConfirmOrderScreenComponents/Products'
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { api } from '../api/api';
import Loader from '../components/Loader';

const ConfirmOrderScreen = ({ route }) => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const { address } = route.params

  const token = useSelector((state) => state.tokenSlice.token)

  useEffect(() => {
    api.getCartProductsRequest(token)
      .then((json) => setData(json))
      .finally(() => setLoading(false))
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
              <Text style={styles.modalText}>Заказ успешно создан!</Text>
              <TouchableHighlight
                style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
                onPress={() => {
                  setModalVisible(!modalVisible);
                  navigation.navigate('Root');
                }}
              >
                <Text style={styles.textStyle}>На главную</Text>
              </TouchableHighlight>
            </View>
          </View>
        </Modal>
        <Products products={data} address={address} setModalVisible={setModalVisible} />
      </View>
    </Loader>
  )
}

ConfirmOrderScreen.navigationOptions = {
  header: null,
};

export default ConfirmOrderScreen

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
  productImage: {
    width: 100,
    height: 100,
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
  addressTextContainer: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    marginBottom: 20
  },
  addressText: {
    fontSize: 17,
    textAlign: 'center',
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
