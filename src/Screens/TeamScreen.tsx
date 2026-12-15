import React from 'react';
import {FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Data/ParamList';
import { Team } from '../Data/Team';
import marvelData from '../Resources/Marvel.json';

type Props = NativeStackScreenProps<RootStackParamList, 'Teams'>;

const teams: Team[] = marvelData as Team[];


export default function TeamListScreen({navigation} : Props) {
    return (
        <View style = {styles.container}>
            <FlatList
                data = {teams}
                keyExtractor={(item) => item.name}
                renderItem={({item}) => (
                    <TouchableOpacity
                        style = {styles.card}
                        onPress = {() => navigation.navigate('Heroes', {team: item})}  
                        >
                            <Text style = {styles.title}>{item.name}</Text>
                            <Text style = {styles.subtitle}>Tap to view roster</Text>
                        </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: 16, backgroundColor: '#121212'},
    card: {backgroundColor: '#1E1E1E', padding: 20, borderRadius: 10, marginBottom: 12},
    title: {color: '#FFFFFF', fontSize: 22, fontWeight: 'bold'},
    subtitle: {color: '#AAAAAA', marginTop: 4}
})