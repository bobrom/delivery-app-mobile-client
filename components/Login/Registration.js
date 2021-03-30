import React, { useState } from 'react';
import { Button, StyleSheet, View, Image, Text, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import env from '../../env';
import { api } from '../../api/api';

const Registration = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passConfirmation, setPassConfirmation] = useState('')
    const [error, setError] = useState(false)

    const inputRefs = [
        React.createRef(),
        React.createRef(),
        React.createRef(),
    ]

    const navigation = useNavigation();

    const onRegister = () => {
        setError(false)
        api.registrationRequest(name, email, password, passConfirmation)
            .then((json) => {
                if (json.errors) {
                    setError(json.message)
                } else {
                    navigation.navigate('Root');
                }
            })
    }

    const toLogin = () => {
        navigation.navigate('Root');
    }

    const goNextInput = (index) => {
        inputRefs[index].current.focus()
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    style={styles.logo}
                    source={require('../../assets/images/axeta_logo_white.png')}
                />
                <Text style={styles.title}>Регистрация</Text>
            </View>
            <View style={styles.formContainer}>
                <TextInput
                    placeholder="Имя"
                    placeholderTextColor="#fff"
                    returnKeyType="next"
                    onSubmitEditing={() => goNextInput(0)}
                    value={name}
                    onChangeText={(name) => setName(name)}
                    style={styles.input}
                />
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#fff"
                    returnKeyType="next"
                    onSubmitEditing={() => goNextInput(1)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={email}
                    onChangeText={(email) => setEmail(email)}
                    style={styles.input}
                    ref={inputRefs[0]}
                />
                <TextInput
                    placeholder="Пароль"
                    placeholderTextColor="#fff"
                    returnKeyType="next"
                    secureTextEntry
                    onSubmitEditing={() => goNextInput(2)}
                    value={password}
                    onChangeText={(password) => setPassword(password)}
                    style={styles.input}
                    ref={inputRefs[1]}
                />
                <TextInput
                    placeholder="Подтвердите пароль"
                    placeholderTextColor="#fff"
                    returnKeyType="go"
                    secureTextEntry
                    value={passConfirmation}
                    onChangeText={(confValue) => setPassConfirmation(confValue)}
                    style={styles.input}
                    ref={inputRefs[2]}
                />
                {error && <Text style={styles.error}>{error}</Text>}
                <Button
                    title={'Зарегистрироваться'}
                    style={styles.input}
                    onPress={onRegister}
                />
                <Button
                    title={'Назад'}
                    style={styles.input}
                    onPress={toLogin}
                />
            </View>
        </View>
    )
}

export default Registration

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