import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  item: {
    position: 'relative',
    height: 94,
    padding: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: '40%',
    width: '100%',
    paddingVertical: 5,
    alignItems: 'center',
  },
});
