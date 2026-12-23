import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}

export default App;





// {npx tsc --noEmit}  used to check for type error 
//  withput actually compiling 
//git add and for specific file , git add  {file name}
// git commit -m "..."
//git push origin main
