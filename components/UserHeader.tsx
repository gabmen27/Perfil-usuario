import { View, Text,StyleSheet } from 'react-native'
import React from 'react'


export default function UserHeader(props:{nombre: string, ocupacion:string}) {
  return (
    <View>
       <Text style={styles.text}>Nombre: {props.nombre}</Text>
       <Text style={styles.text}>Ocupación: {props.ocupacion}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  text:{
    color: '#fff',
  }        
})