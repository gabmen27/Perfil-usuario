import { View, StyleSheet } from 'react-native'
import { Persona } from '../models/Persona'
import UserHeader from './UserHeader'
import UserDetails from './UserDetails';



export default function UserProfile(props: Persona) {

  return (
    <View style={styles.card}>
      <UserHeader  nombre={props.nombre} ocupacion={props.ocupacion} />
      <UserDetails edad={props.edad} ciudad={props.ciudad} />
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: 300,        
    padding: 15, 
    marginBottom: 20,   
    backgroundColor: '#56afeb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'flex-start', 
  }
});