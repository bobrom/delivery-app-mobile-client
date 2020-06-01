import React, {Component} from 'react';
import { Alert, Button, StyleSheet, View, Image, Text, TextInput, AsyncStorage } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { connect } from 'react-redux';
import env from '../../env';


const storeData = async (value) => {
    try {
        await AsyncStorage.setItem('authToken', value);
    } catch (e) {
        // saving error
    }
}

class Login extends Component {
    constructor(props) {
        super(props);

        this.state = {
            email: '',
            password: '',
            error: false,
			      lastRefresh: Date(Date.now()).toString(),
        };
    }

    onLogin() {
        let self = this;
        this.setState({'error': false})
        console.log(this.props);

        const { email, password } = this.state;
            fetch(env.BASE_URL + '/api/login', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            })
            .then((response) => response.json())
            .then((json) => {
                if(json.errors) {
                    this.setState({'error': json.message})
                } else {
                    storeData(json.token);
                    this.props.setToken(json.token);
					          console.log(this.props);
                }
            })
            .catch((error) => {
                console.error(error);
            });
    }

    toRegistration(navigation) {
        navigation.navigate('Registration');
    }

    render() {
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
                        onSubmitEditing={() => this.passwordInput.focus()}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        value={this.state.email}
                        onChangeText={(email) => this.setState({ email })}
                        style={styles.input}
                    />
                    <TextInput
                        placeholder="Password"
                        placeholderTextColor="#fff"
                        returnKeyType="go"
                        secureTextEntry
                        value={this.state.password}
                        onChangeText={(password) => this.setState({ password })}
                        style={styles.input}
                        ref={(input) => this.passwordInput = input}
                    />
                    {this.state.error && <Text style={styles.error}>{this.state.error}</Text>}
                    <Button
                        title={'Войти'}
                        buttonStyle={styles.input}
                        onPress={this.onLogin.bind(this)}
                    />
                    <Button
                        title={'Зарегистрироваться'}
                        buttonStyle={styles.input}
                        onPress={this.toRegistration.bind(this, this.props.navigation)}
                    />
                </View>
            </View>
        )
    }
}

function mapStateToProps(state) {
  return {
      token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
      setToken: (token) => dispatch({type: 'SET_TOKEN', value: token})
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Login)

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