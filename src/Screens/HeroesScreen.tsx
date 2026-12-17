import React from 'react';
import {View, Text, SectionList, TouchableOpacity, Image, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import { RootStackParamList  } from '../Data/ParamList';
import { Hero } from '../Data/Hero';

type Props = NativeStackScreenProps<RootStackParamList, 'Heroes'>;

export default function HeroesScreen({route, navigation}: Props) {
    const {team} = route.params;

    const sections = [
        {title: 'Confirmed Members', data: team.members.confirmed ?? []  },
        {title: 'Unconfirmed Members', data: team.members.unconfirmed?? [] },
    ].filter((section) => section.data.length > 0);

    const renderMember = ({item}: {item: Hero}) => (
        <TouchableOpacity
            style = {styles.row}
            onPress={() => navigation.navigate('Info', {hero: item})}
        >
            <Image source = {{uri: item.image}} style = {styles.avatar}/>
            <View>
                <Text style = {styles.name}>{item.name}</Text>
                <Text style = {styles.alias}>{item.info.alias ?? 'No other alias'}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style = {styles.container}>
            <SectionList
                sections = {sections}
                keyExtractor={(item) => item.name}
                renderItem={renderMember}
                renderSectionHeader={({section: {title}}) => (
                    <Text style = {styles.sectionHeader}>{title}</Text>
                )}
            />
        </View>
    );
    
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: 16, backgroundColor: '#121212'},
    sectionHeader: {color: '#E62429', fontSize: 18, fontWeight: 'bold', marginVertical: 10},
    row: {flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', padding: 12, borderRadius: 10, marginBottom: 10},
    avatar: {width: 56, height: 56, borderRadius: 28, marginRight: 14, backgroundColor: '#333'},
    name: {color: '#FFFFFF', fontSize: 18, fontWeight: '600'},
    alias: {color: '#AAAAAA', fontSize: 14}
})