import { KeyboardAvoidingView } from 'react-native';
import { ScrollView } from 'react-native';
import { Login } from './src/components/Login';
import { styles } from './App.styles';
import { Platform } from 'react-native';

export default function App() {
  return (
    <KeyboardAvoidingView
      style={
        styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.ScrollView}>

        <Login></Login>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
