import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeData = async (value) => {
  try {
    await AsyncStorage.setItem('authToken', value);
  } catch (e) {
    console.log(e)
    // saving error
  }
}