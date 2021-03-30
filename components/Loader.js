import React from 'react'

import { ActivityIndicator } from 'react-native';

const Loader = ({ isLoading, children }) => {
  return (
    isLoading ? <ActivityIndicator /> : children
  )
}

export default Loader