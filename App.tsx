import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import EmployeeListScreen from './src/screens/employees/EmployeeListScreen';
import AppNavigator from './src/navigation/AppNavigator';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );


}
const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    marginTop: 15,
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: "#225fe3",

  },
  subtitle: {
    fontSize: 8,
    marginTop: 8,

  },
});
export default App;










// {npx tsc --noEmit}  used to check for type error 
//  withput actually compiling 