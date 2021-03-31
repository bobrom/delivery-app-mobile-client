export const storeData = async (value) => {
  try {
    await AsyncStorage.setItem('authToken', value);
  } catch (e) {
    // saving error
  }
}