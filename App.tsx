import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'react-native';

function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <StatusBar hidden={true} />
        <AppNavigator />
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;





// {npx tsc --noEmit}  used to check for type error 
//  withput actually compiling 
//git add and for specific file , git add  {file name}
// git commit -m "..."
//git push origin main
// git status for checking the name of all staged files

