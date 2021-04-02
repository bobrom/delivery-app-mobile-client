import React from 'react'

import { ActivityIndicator } from 'react-native';

const Loader = ({ isLoading, children }) => {
  return isLoading ? <ActivityIndicator size='large' color="#0000ff" /> : children
}

export default Loader