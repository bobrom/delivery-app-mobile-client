import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, View, TextInput, Button } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { connect } from 'react-redux';

import { MonoText } from '../components/StyledText';

function CreateOrderScreen({ navigation }) {
  const [address, setAddress] = useState();

  function onConfirm() {
    navigation.navigate('ConfirmOrder', { address: address })
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Введите адрес доставки</Text>
      <TextInput
        placeholder="Адрес"
        placeholderTextColor="#000"
        returnKeyType="go"
        autoCapitalize="none"
        value={address}
        onChangeText={(address) => setAddress(address)}
        style={styles.input}
      />
      <Button
        title={'Оформить заказ'}
        style={styles.input}
        onPress={onConfirm.bind(this)}
      />
    </View>
  );
}
CreateOrderScreen.navigationOptions = {
  header: null,
};

function mapStateToProps(state) {
  return {
    lastRefresh: state.lastRefresh,
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {

  }
}
export default connect(mapStateToProps, mapDispatchToProps)(CreateOrderScreen)

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  text: {
    fontSize: 18,
    marginBottom: 20
  },
  input: {
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 10,
    color: '#000',
    paddingHorizontal: 10
  },
});
