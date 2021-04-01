import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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