import {AppRegistery} from 'react-native';
import App from './App';

AppRegistery.registerComponent('MarvelReactNative', () => App);
AppRegistery.runApplication('MarvelReactNative', {
    rootTag: document.getElementById('root')
});