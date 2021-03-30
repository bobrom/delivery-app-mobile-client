import React, { useState } from 'react';
import { useDispatch } from 'react-redux'
import { Button, StyleSheet, View, Image, Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocus } from '../../hooks/useFocus'
import { useNavigation } from '@react-navigation/native';
import { tokenSlice } from '../../redux/reducers/tokenSlice'
import env from '../../env';
import { api } from '../../api/api';


const storeData = async (value) => {
    try {
        await AsyncStorage.setItem('authToken', value);
    } catch (e) {
        // saving error
    }
}

export const Login = () => {
    const [email, setEmail] = useState('test2@mail.ru')
    const [password, setPassword] = useState('123456')
    const [error, setError] = useState(false)

    const [inputRef, setInputFocus] = useFocus()
    const dispatch = useDispatch()

    const navigation = useNavigation();

    const onLogin = () => {
        setError(false)
        api.loginRequest(email, password)
            .then((json) => {
                if (json.errors) {
                    setError(json.message)
                } else {
                    storeData(json.token);
                    dispatch(tokenSlice.actions.setToken(json.token))
                }
            })
    }

    const toRegistration = () => {
        navigation.navigate('Registration');
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    style={styles.logo}
                    source={require('../../assets/images/axeta_logo_white.png')}
                />
                <Text style={styles.title}>Пройдите авторизацию что-бы использовать приложение</Text>
            </View>
            <View style={styles.formContainer}>
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#fff"
                    returnKeyType="next"
                    onSubmitEditing={setInputFocus}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={(email) => setEmail(email)}
                    style={styles.input}
                />
                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#fff"
                    returnKeyType="go"
                    secureTextEntry
                    value={password}
                    onChangeText={(password) => setPassword(password)}
                    style={styles.input}
                    ref={inputRef}
                />
                {error && <Text style={styles.error}>{error}</Text>}
                <Button
                    title={'Войти'}
                    buttonStyle={styles.input}
                    onPress={onLogin}
                />
                <Button
                    title={'Зарегистрироваться'}
                    buttonStyle={styles.input}
                    onPress={toRegistration}
                />
            </View>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    logoContainer: {
        alignItems: 'center',
        flexGrow: 1,
        justifyContent: 'center'
    },
    formContainer: {
        padding: 20
    },
    logo: {
        width: 200,
        height: 40,
    },
    title: {
        color: '#fff',
        marginTop: 10,
        width: 160,
        textAlign: 'center'
    },
    input: {
        height: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        marginBottom: 10,
        color: '#fff',
        paddingHorizontal: 10
    },
    error: {
        color: 'red',
        marginBottom: 10,
        textAlign: 'center'
    }
});