import {AppRegistry} from 'react-native';
import App from './App';

AppRegistry.registerComponent('MarvelReactNative', () => App);
AppRegistry.runApplication('MarvelReactNative', {
    rootTag: document.getElementById('root')
});