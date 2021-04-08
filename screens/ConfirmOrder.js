import React, { useEffect, useState } from 'react';
import { Text, View, Modal, TouchableHighlight } from 'react-native';
import { Products } from '../components/ConfirmOrderScreenComponents/Products'
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { api } from '../api/api';
import { confirmOrderStyles as styles } from './screensStyles/screensStyles'
import Loader from '../components/Loader';

const ConfirmOrderScreen = ({ route }) => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  const { address, deliveryType, deliveryDate } = route.params

  const token = useSelector((state) => state.tokenSlice.token)

  useEffect(() => {
    api.getCartProductsRequest(token)
      .then((json) =>
        setData(json)
      )
      .then(() => setLoading(false))
      .catch((error) => console.error(error))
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
        <Products products={data} address={address} setModalVisible={setModalVisible} deliveryType={deliveryType} deliveryDate={deliveryDate} />
      </View>
    </Loader>
  )
}

ConfirmOrderScreen.navigationOptions = {
  header: null,
};

export default ConfirmOrderScreen
