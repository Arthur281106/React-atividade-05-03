import React from 'react'
import {View, Text} from 'react-native'

export default function App() {
  return(
    <View style={{
      flex:1, padding:30, backgroundColor: 'red'
    }}> 
      <Text style={{
        backgroundColor: 'purple', color: 'black', fontSize: 30,
        textAlign: 'center', fontFamily: 'cursive'}}>
        Poema</Text>
      <Text style={{fontSize: 30}}>
        <Text style={{fontFamily: 'fantasy'}}>{'\n'}Se você ficar sem chão {'\n'}E não tiver onde pisar</Text>
        <Text style={{fontFamily: 'fangsong'}}>{'\n'}Abra suas asas, {'\n'}É o momento a voar!</Text>
        <Text style={{fontFamily: 'math'}}>{'\n'}{'\n'}Quando você deseja,{'\n'}Difícil de alcançar.</Text>
        <Text style={{fontFamily: 'monospace'}}>{'\n'}Olhe para o alto {'\n'}E começe a voar!</Text>
      </Text>
      <Text style={{
        backgroundColor: 'purple', color: 'black', fontSize: 30,
        textAlign: 'center', marginTop: 50, fontFamily: 'cursive'
      }}>Pesquisei no Google{'\n'}(Muito tempo :0)</Text>
    </View>
  )
}