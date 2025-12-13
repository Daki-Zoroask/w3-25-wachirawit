import { View, Text, Button, StyleSheet,TextInput} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Square(){

    const router = useRouter()

    const [distance, setdistance] = useState(0)
     const [speed, setspeed] = useState(0)
      const [period, setperiod] = useState(0)

      function calSquare(){
        let result = distance / speed
        setperiod(result)
      }

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณเวลา</Text>
            {}

            <Text>ระยะทาง {distance} กม. ความเร็ว {speed} กม. ระยะเวลา {period} ชม.</Text>

            <TextInput
             style={styles.textInput} 
             placeholder="กรอกความกว้าง"
             value={distance.toString()}
             onChangeText={(p) => setdistance(Number(p))}
             />

            <TextInput 
            value={speed.toString()}
            onChangeText={(l) => setspeed(Number(l))}
            style={styles.textInput} 
            placeholder="กรอกความยาว"/>

            <Button title="คำนวณ" onPress={() => calSquare()}/>
                <Button title="ไปหน้า 1" onPress={() => router.navigate('/')}/>
                    <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"white",
        justifyContent:"center",
        alignItems:"center",
        gap:20
    },
    mainTitle:{

    fontSize:20,
    fontWeight:"600"
    },
    textInput:{
        borderWidth: 1,
        width:"80%",
        borderColor:"green"
    }
})