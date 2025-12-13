import { View, Text, Button, StyleSheet,TextInput} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Square(){

    const router = useRouter()

    const [width, setWidth] = useState(0)
     const [lenght, setlenght] = useState(0)
      const [area, setArea] = useState(0)

      function calSquare(){
        let result = width * lenght
        setArea(result)
      }

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สีเหลี่ยม</Text>
            {}

            <Text>กว้าง {width} ซม. ยาว {lenght} ซม. พื้นที่คือ {area} ต.ร ซม.</Text>

            <TextInput
             style={styles.textInput} 
             placeholder="กรอกความกว้าง"
             value={width.toString()}
             onChangeText={(w) => setWidth(Number(w))}
             />

            <TextInput 
            value={lenght.toString()}
            onChangeText={(l) => setlenght(Number(l))}
            style={styles.textInput} 
            placeholder="กรอกความยาว"/>

            <Button title="คำนวณ" onPress={() => calSquare()}/>
                <Button title="ไปหน้า 1" onPress={() => router.navigate('/')}/>
                    <Button title="ไปหน้า 3" onPress={() => router.navigate('/time')}/>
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