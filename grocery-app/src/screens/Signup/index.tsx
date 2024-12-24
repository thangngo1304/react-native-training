import { StyleSheet, View } from 'react-native';

// Components
import { SignupForm } from '@/components';

// Themes
import { AppTheme } from '@/themes';

export const SignupScreen = () => {
  return (
    <View style={styles.container}>
      <SignupForm error="" onSubmit={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.backgroundBody,
  },
});
