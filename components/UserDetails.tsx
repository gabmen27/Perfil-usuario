import { View, Text, StyleSheet} from 'react-native'
import React from 'react'


export default function UserDetails(props:{edad: number, ciudad:string}) {
  return (
    <View>
      <Text style={styles.textcolor}>User Details</Text>
      <Text style={styles.textcolor}>Edad: {props.edad}</Text>
      <Text style={styles.textcolor}>Ciudad: {props.ciudad}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  textcolor:{
    color: '#fff',
  }        
})