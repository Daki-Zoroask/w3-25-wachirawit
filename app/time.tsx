import { View, Text, Button, StyleSheet,TextInput} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Time(){ // เปลี่ยนชื่อให้สื่อความหมายตาม logic ของคุณ

    const router = useRouter()

    const [distance, setdistance] = useState(0)
    const [speed, setspeed] = useState(0)
    const [period, setperiod] = useState(0)

    function calSquare(){
        let result = speed > 0 ? distance / speed : 0
        setperiod(result)
    }

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณเวลา</Text>

            <View style={styles.resultCard}>
                <Text style={styles.infoText}>ระยะทาง {distance} กม. ความเร็ว {speed} กม.</Text>
                <Text style={styles.resultText}>ระยะเวลา {period} ชม.</Text>
            </View>

            <TextInput
                style={styles.textInput} 
                placeholder="กรอกระยะทาง"
                value={distance.toString()}
                onChangeText={(p) => setdistance(Number(p))}
                keyboardType="numeric"
            />

            <TextInput 
                value={speed.toString()}
                onChangeText={(l) => setspeed(Number(l))}
                style={styles.textInput} 
                placeholder="กรอกความเร็ว"
                keyboardType="numeric"
            />

            <View style={styles.actionButtons}>
                <Button title="คำนวณ" onPress={() => calSquare()}/>
                <Button title="ไปหน้า 1" onPress={() => router.navigate('/')}/>
                <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"#fcfcfc",
        justifyContent:"center",
        alignItems:"center",
        gap:15,
        padding: 20
    },
    mainTitle:{
        fontSize:24,
        fontWeight:"600",
        color: '#2196F3'
    },
    resultCard: {
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#e3f2fd',
        width: '85%',
        alignItems: 'center'
    },
    infoText: { fontSize: 12, color: '#555' },
    resultText: { fontSize: 18, fontWeight: 'bold', color: '#0d47a1' },
    textInput:{
        borderWidth: 1,
        width:"85%",
        borderColor:"#2196F3", // เปลี่ยนสีเส้นขอบให้เข้ากับหน้า
        borderRadius: 8,
        padding: 12,
        backgroundColor: '#fff'
    },
    actionButtons: {
        width: '85%',
        gap: 8
    }
})