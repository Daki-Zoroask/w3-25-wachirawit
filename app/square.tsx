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

            <View style={styles.resultDisplay}>
                <Text style={styles.resultText}>กว้าง {width} ซม. ยาว {lenght} ซม.</Text>
                <Text style={styles.areaText}>พื้นที่คือ {area} ต.ร ซม.</Text>
            </View>

            <TextInput
                style={styles.textInput} 
                placeholder="กรอกความกว้าง"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
                keyboardType="numeric"
            />

            <TextInput 
                value={lenght.toString()}
                onChangeText={(l) => setlenght(Number(l))}
                style={styles.textInput} 
                placeholder="กรอกความยาว"
                keyboardType="numeric"
            />

            <View style={styles.buttonGroup}>
                <Button title="คำนวณ" onPress={() => calSquare()}/>
                <Button title="ไปหน้า 1" onPress={() => router.navigate('/')}/>
                <Button title="ไปหน้า 3" onPress={() => router.navigate('/time')}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"#ffffff",
        justifyContent:"center",
        alignItems:"center",
        gap:15,
        padding: 20
    },
    mainTitle:{
        fontSize:24,
        fontWeight:"700",
        color: "green",
        marginBottom: 10
    },
    resultDisplay: {
        backgroundColor: '#f9f9f9',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
        width: '80%',
        borderWidth: 1,
        borderColor: '#eee'
    },
    resultText: { fontSize: 14, color: '#666' },
    areaText: { fontSize: 18, fontWeight: 'bold', marginTop: 5 },
    textInput:{
        borderWidth: 1,
        width:"80%",
        borderColor:"green",
        borderRadius: 8, // เพิ่มความโค้ง
        padding: 10, // เพิ่มพื้นที่ด้านใน
        backgroundColor: '#fff'
    },
    buttonGroup: {
        width: '80%',
        gap: 10,
        marginTop: 10
    }
})