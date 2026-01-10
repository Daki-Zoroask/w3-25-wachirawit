import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            <View style={styles.buttonWrapper}>
                <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
                <Button title="ไปหน้า 3" onPress={() => router.navigate('/time')}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"#f0f2f5", // เปลี่ยนเป็นสีเทาอ่อนๆ
        justifyContent:"center",
        alignItems:"center",
        gap: 20
    },
    mainTitle:{
        fontSize:40, // ขยายขนาด
        fontWeight:"bold", // ปรับเป็นตัวหนา
        color: "#333",
        marginBottom: 20
    },
    buttonWrapper: {
        width: '60%',
        gap: 15 // เพิ่มระยะห่างระหว่างปุ่ม
    }
})