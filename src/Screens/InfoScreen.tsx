import React from 'react';
import {ScrollView, Text, Image, View, StyleSheet} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Data/ParamList';

type Props = NativeStackScreenProps<RootStackParamList, 'Info'>;

export default function InfoScreen({route}: Props){
    const {hero} = route.params

    return (
       <ScrollView style = {styles.container} contentContainerStyle = {styles.container}>
            <Image source={{uri : hero.image}} style = {styles.heroImage} resizeMode='contain'/>
            <Text style = {styles.name}>{hero.name}</Text>
            <Text style = {styles.alias}>Alias: {hero.info.alias ?? "No Other Alias"}</Text>
            <Text style = {styles.alias}>Actor: {hero.info.actor}</Text>
            <Text style = {styles.heading}>Bio (MCU Phases 4-6)</Text>
            <Text style = {styles.bio}>{hero.info.bio}</Text>
            <Text style = {styles.heading}>Powers & Abilities</Text>
            <View style = {styles.list}>
                {hero.info.powers.map((power) => (
                    <Text key = {power} style = {styles.item}> {power}</Text>
                ))}
            </View>

            <Text style = {styles.heading}>Movies / TV Appearances</Text>
            <View style = {styles.list}>
                {hero.info['movies/tv'].map((title) => (
                    <Text key = {title} style = {styles.item}> -{title}</Text>
                ))}
            </View>

       </ScrollView>
    )
}


const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: '#121212'},
    content: {padding: 20},
    heroImage: {width: '100%', height: 180, borderRadius: 12, marginTop: 12, marginBottom: 16, backgroundColor: '#333'},
    name: {backgroundColor: '#3ebe21', color: '#FFFFF', fontSize: 28, fontWeight: 'bold'},
    alias: {backgroundColor: '#3ebe21', color: ' #7d3232', fontSize: 16, marginBottom: 20},
    heading: {color: '#E62429', fontSize: 20, fontWeight: 'bold', marginTop: 16, marginBottom: 8},
    list: {backgroundColor: '#1E1E1E', padding: 14, borderRadius: 10},
    bio: {backgroundColor: '#1E1E1E', color: '#FFFFFF',padding: 14, borderRadius: 10},
    item: {color: '#EAEAEA', fontSize: 15, marginBottom: 6}
})