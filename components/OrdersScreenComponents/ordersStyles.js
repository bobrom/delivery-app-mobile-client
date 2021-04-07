import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12
  },
  orderItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  idCol: {
    flex: 1
  },
  orderCol: {
    flex: 2,
  },
  orderColAction: {
    flex: 2,
  }
});