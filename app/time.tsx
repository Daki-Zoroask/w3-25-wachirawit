// 1. นำเข้า Component พื้นฐานจาก react-native เพื่อใช้สร้างหน้าจอและรับค่าตัวเลข
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
// 2. นำเข้า Hook useState เพื่อใช้จัดการตัวแปรที่ต้องเปลี่ยนแปลงบนหน้าจอ
import { useState } from "react";
// 3. นำเข้า useRouter เพื่อใช้จัดการระบบนำทางระหว่างหน้า (Navigation)
import { useRouter } from "expo-router";

// 4. ประกาศฟังก์ชันหลักสำหรับหน้าคำนวณเวลา
export default function Time(){ 

    // 5. สร้างตัวแปร router เพื่อใช้เรียกคำสั่งนำทางไปยังหน้าอื่นๆ
    const router = useRouter()

    // 6. สร้าง State สำหรับเก็บค่า "ระยะทาง" (เริ่มต้นที่ 0)
    const [distance, setdistance] = useState(0)
    // 7. สร้าง State สำหรับเก็บค่า "ความเร็ว" (เริ่มต้นที่ 0)
    const [speed, setspeed] = useState(0)
    // 8. สร้าง State สำหรับเก็บค่า "ระยะเวลา" ที่คำนวณได้
    const [period, setperiod] = useState(0)

    // 9. ฟังก์ชันสำหรับคำนวณเวลา (สูตร: เวลา = ระยะทาง / ความเร็ว)
    function calSquare(){
        // 10. ตรวจสอบว่าความเร็วต้องมากกว่า 0 (เพื่อป้องกันการหารด้วยศูนย์ซึ่งจะทำให้ Error)
        // ถ้า speed > 0 ให้คำนวณ distance / speed ถ้าไม่ใช่ให้เป็น 0
        let result = speed > 0 ? distance / speed : 0
        // 11. อัปเดตค่าผลลัพธ์ลงใน State period เพื่อโชว์บนหน้าจอ
        setperiod(result)
    }

    // 12. ส่วนการวาดโครงสร้างหน้าจอ (UI)
    return(
        // 13. View หลักที่เป็นพื้นที่ทั้งหมดของหน้านี้
        <View style={styles.container}>
            {/* 14. หัวข้อประจำหน้าจอ "คำนวณเวลา" */}
            <Text style={styles.mainTitle}>คำนวณเวลา</Text>

            {/* 15. View แสดงผลลัพธ์ (ทำหน้าที่เป็น Card สีฟ้าอ่อน) */}
            <View style={styles.resultCard}>
                {/* 16. แสดงค่าระยะทางและความเร็วที่ผู้ใช้กรอกเข้ามา */}
                <Text style={styles.infoText}>ระยะทาง {distance} กม. ความเร็ว {speed} กม.</Text>
                {/* 17. แสดงผลลัพธ์เวลาที่คำนวณได้เป็นหน่วยชั่วโมง */}
                <Text style={styles.resultText}>ระยะเวลา {period} ชม.</Text>
            </View>

            {/* 18. ช่องสำหรับกรอกระยะทาง */}
            <TextInput
                style={styles.textInput} 
                placeholder="กรอกระยะทาง"
                value={distance.toString()} // 19. ดึงค่าจาก state มาโชว์ในช่อง
                onChangeText={(p) => setdistance(Number(p))} // 20. แปลงค่าที่พิมพ์เป็นตัวเลขเก็บเข้า State
                keyboardType="numeric" // 21. ให้มือถือแสดงแป้นพิมพ์ตัวเลข
            />

            {/* 22. ช่องสำหรับกรอกความเร็ว */}
            <TextInput 
                value={speed.toString()}
                onChangeText={(l) => setspeed(Number(l))}
                style={styles.textInput} 
                placeholder="กรอกความเร็ว"
                keyboardType="numeric"
            />

            {/* 23. View จัดกลุ่มปุ่มกดสำหรับการทำงานต่างๆ */}
            <View style={styles.actionButtons}>
                {/* 24. ปุ่มกดเพื่อสั่งคำนวณเวลา */}
                <Button title="คำนวณ" onPress={() => calSquare()}/>
                {/* 25. ปุ่มพากลับไปยังหน้าแรก (Index) */}
                <Button title="ไปหน้าแรก" onPress={() => router.navigate('/')}/>
                {/* 26. ปุ่มพาไปยังหน้าคำนวณพื้นที่ (Square) */}
                <Button title="ไปหน้าคำนวณพื้นที่สีเหลี่ยม" onPress={() => router.navigate('/square')}/>
            </View>
        </View>
    )
}

// 27. ส่วนการกำหนดหน้าตา (StyleSheet)
const styles = StyleSheet.create({
    container:{
        flex: 1,                 // 28. ขยายให้เต็มจอ
        backgroundColor:"#fcfcfc", // 29. สีพื้นหลังค่อนข้างขาว
        justifyContent:"center",  // 30. จัดกลางแนวตั้ง
        alignItems:"center",      // 31. จัดกลางแนวนอน
        gap:15,                  // 32. ระยะห่างของลูกๆ แต่ละอัน
        padding: 20              // 33. พื้นที่หายใจจากขอบจอ
    },
    mainTitle:{
        fontSize:24,             // 34. ขนาดหัวข้อ
        fontWeight:"600",        // 35. ความหนาพอประมาณ
        color: '#2196F3'         // 36. สีฟ้าสดใส
    },
    resultCard: {
        padding: 15,             // 37. พื้นที่ภายในการ์ดผลลัพธ์
        borderRadius: 12,        // 38. มุมโค้งมนของการ์ด
        backgroundColor: '#e3f2fd', // 39. สีพื้นหลังฟ้าอ่อน (Theme สีฟ้า)
        width: '85%',            // 40. กว้าง 85% ของจอ
        alignItems: 'center'     // 41. จัดตัวอักษรในส่วนแสดงผลให้อยู่กึ่งกลาง
    },
    infoText: { fontSize: 12, color: '#555' }, // 42. สไตล์ตัวหนังสืออธิบายเล็กๆ
    resultText: { fontSize: 18, fontWeight: 'bold', color: '#0d47a1' }, // 43. สไตล์ผลลัพธ์ตัวหนา
    textInput:{
        borderWidth: 1,          // 44. เส้นขอบบางๆ
        width:"85%",             // 45. ความกว้างช่องกรอก
        borderColor:"#2196F3",   // 46. เส้นขอบสีฟ้า
        borderRadius: 8,         // 47. ขอบโค้งมน
        padding: 12,             // 48. ระยะห่างข้อความในช่องกรอก
        backgroundColor: '#fff'  // 49. พื้นหลังช่องกรอกสีขาว
    },
    actionButtons: {
        width: '85%',            // 50. ความกว้างกลุ่มปุ่ม
        gap: 8                   // 51. ระยะห่างระหว่างปุ่มในกลุ่ม
    }
})