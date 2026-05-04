
import { StyleSheet, Text, View, Button } from 'react-native';
import UserProfile from './components/UserProfile';


export default function App() {


  const persona = {
    nombre: 'Gabriel',
    edad: 25,
    ciudad: 'Buenos Aires',
    ocupacion: 'Desarrollador de Software'
  }

  
  const persona2 = {
    nombre: 'Maria',
    edad: 30,
    ciudad: 'Madrid',
    ocupacion: 'Diseñadora Gráfica'
  }
  return (
    <View style={styles.container}>
      
      <UserProfile nombre={persona.nombre} edad={persona.edad} ciudad={persona.ciudad} ocupacion={persona.ocupacion} />
      <UserProfile nombre={persona2.nombre} edad={persona2.edad} ciudad={persona2.ciudad} ocupacion={persona2.ocupacion} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {

    flex: 1,
    backgroundColor: '#D3D3D3',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
