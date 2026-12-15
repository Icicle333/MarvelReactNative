import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/Data/ParamList';
import TeamListScreen from './src/Screens/TeamScreen';
import HeroesScreen from './src/Screens/HeroesScreen';
import InfoScreen from './src/Screens/InfoScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {backgroundColor: '#E62429'},
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {fontWeight: 'bold'}
        }}
      >
        <Stack.Screen name = "Teams" component = {TeamListScreen} options = {{title: 'Marvel Teams who/could be in Doomsday'}} />
        <Stack.Screen 
          name = "Heroes"
          component={HeroesScreen}
          options = {({route}) => ({title: route.params.team.name})}
        />
        <Stack.Screen 
          name = "Info"
          component={InfoScreen}
          options = {({route}) => ({title: route.params.hero.name})}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}