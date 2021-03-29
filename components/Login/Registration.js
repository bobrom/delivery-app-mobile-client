import React, { Component } from 'react';
import { Alert, Button, StyleSheet, View, Image, Text, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import env from '../../env';

const storeData = async (value) => {
    try {
        await AsyncStorage.setItem('authToken', value);
    } catch (e) {
        // saving error
    }
}
export default class Registration extends Component {
    constructor(props) {
        super(props);

        this.state = {
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
            error: false
        };
    }

    onRegister(navigation) {
        this.setState({ 'error': false })

        const { name, email, password, password_confirmation } = this.state;
        fetch(env.BASE_URL + '/api/register', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password,
                password_confirmation: password_confirmation
            })
        })
            .then((response) => response.json())
            .then((json) => {
                console.log(json);
                if (json.errors) {
                    this.setState({ 'error': json.message })
                } else {
                    navigation.navigate('Root');
                }
            })
            .catch((error) => {
                console.error(error);
            });
    }

    toLogin(navigation) {
        navigation.navigate('Root');
    }

    render() {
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
                        onSubmitEditing={() => this.emailInput.focus()}
                        value={this.state.name}
                        onChangeText={(name) => this.setState({ name })}
                        style={styles.input}
                    />
                    <TextInput
                        placeholder="Email"
                        placeholderTextColor="#fff"
                        returnKeyType="next"
                        onSubmitEditing={() => this.passwordInput.focus()}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={this.state.email}
                        onChangeText={(email) => this.setState({ email })}
                        style={styles.input}
                        ref={(input) => this.emailInput = input}
                    />
                    <TextInput
                        placeholder="Пароль"
                        placeholderTextColor="#fff"
                        returnKeyType="next"
                        secureTextEntry
                        onSubmitEditing={() => this.repeatPasswordInput.focus()}
                        value={this.state.password}
                        onChangeText={(password) => this.setState({ password })}
                        style={styles.input}
                        ref={(input) => this.passwordInput = input}
                    />
                    <TextInput
                        placeholder="Подтвердите пароль"
                        placeholderTextColor="#fff"
                        returnKeyType="go"
                        secureTextEntry
                        value={this.state.password_confirmation}
                        onChangeText={(password_confirmation) => this.setState({ password_confirmation })}
                        style={styles.input}
                        ref={(input) => this.repeatPasswordInput = input}
                    />
                    {this.state.error && <Text style={styles.error}>{this.state.error}</Text>}
                    <Button
                        title={'Зарегестрироваться'}
                        style={styles.input}
                        onPress={this.onRegister.bind(this, this.props.navigation)}
                    />
                    <Button
                        title={'Назад'}
                        style={styles.input}
                        onPress={this.toLogin.bind(this, this.props.navigation)}
                    />
                </View>
            </View>
        )
    }
}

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