import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>หน้าแรก</Text>
            <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')}/>
            <Button title="ไปหน้า 3" onPress={() => router.navigate('/time')}/>

        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"white",
        justifyContent:"center",
        alignItems:"center"
    },
    mainTitle:{

    fontSize:20,
    fontWeight:"600"
    }
})