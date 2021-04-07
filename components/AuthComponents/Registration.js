import React, { useState } from 'react';
import { Button, View, Image, Text, TextInput } from 'react-native';
import { styles } from './registrationStyles'
import { useNavigation } from '@react-navigation/native';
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
            }).catch((error) => console.error(error))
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
                    onPress={() => navigation.navigate('Root')}
                />
            </View>
        </View>
    )
}

export default Registration