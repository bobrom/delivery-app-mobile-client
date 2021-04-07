import React from 'react'

import { ActivityIndicator } from 'react-native';

const Loader = ({ isLoading, children }) => {
  return isLoading ? <ActivityIndicator size='large' color="#1976d2" /> : children
}

export default Loader