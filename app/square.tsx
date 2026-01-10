// 1. นำเข้าส่วนประกอบพื้นฐานจาก react-native เพื่อใช้สร้างหน้าจอและรับค่า
import { View, Text, Button, StyleSheet, TextInput } from "react-native";
// 2. นำเข้า useState จาก react เพื่อใช้สร้างตัวแปรที่สามารถอัปเดตค่าบนหน้าจอได้อัตโนมัติ
import { useState } from "react";
// 3. นำเข้า useRouter เพื่อใช้ในการเปลี่ยนหน้าไปยังไฟล์อื่นๆ ในโปรเจกต์
import { useRouter } from "expo-router";

// 4. สร้างฟังก์ชันหลักชื่อ Square เพื่อแสดงผลหน้าจอคำนวณพื้นที่
export default function Square(){

    // 5. เรียกใช้งาน useRouter เพื่อสร้างตัวแปร router ไว้สั่งการนำทาง
    const router = useRouter()

    // 6. สร้าง State ชื่อ width เพื่อเก็บค่าความกว้าง และ setWidth เพื่อใช้เปลี่ยนค่า (เริ่มต้นที่ 0)
    const [width, setWidth] = useState(0)
    // 7. สร้าง State ชื่อ lenght เพื่อเก็บค่าความยาว และ setlenght เพื่อใช้เปลี่ยนค่า (เริ่มต้นที่ 0)
    const [lenght, setlenght] = useState(0)
    // 8. สร้าง State ชื่อ area เพื่อเก็บผลลัพธ์พื้นที่ และ setArea เพื่อใช้เปลี่ยนค่า (เริ่มต้นที่ 0)
    const [area, setArea] = useState(0)

    // 9. ฟังก์ชันสำหรับคำนวณพื้นที่ (กว้าง x ยาว)
    function calSquare(){
        // 10. นำค่า width คูณกับ lenght แล้วเก็บไว้ในตัวแปรชั่วคราวชื่อ result
        let result = width * lenght
        // 11. ส่งค่า result ไปเก็บในพื้นที่ (setArea) เพื่อให้หน้าจอแสดงผลลัพธ์ล่าสุด
        setArea(result)
    }

    // 12. ส่วนที่คืนค่าโครงสร้างหน้าจอ (UI) ออกไปแสดงผล
    return(
        // 13. View หลักที่เป็นเสมือนพื้นหลังหน้าจอ
        <View style={styles.container}>
            {/* 14. แสดงหัวข้อตัวอักษร "คำนวณพื้นที่สีเหลี่ยม" */}
            <Text style={styles.mainTitle}>คำนวณพื้นที่สีเหลี่ยม</Text>

            {/* 15. View สำหรับจัดกลุ่มส่วนที่แสดงผลลัพธ์ตัวเลข */}
            <View style={styles.resultDisplay}>
                {/* 16. แสดงค่า กว้าง และ ยาว ที่ดึงมาจาก State โดยตรง */}
                <Text style={styles.resultText}>กว้าง {width} ซม. ยาว {lenght} ซม.</Text>
                {/* 17. แสดงค่า พื้นที่ (area) ที่ได้จากการคำนวณ */}
                <Text style={styles.areaText}>พื้นที่คือ {area} ต.ร ซม.</Text>
            </View>

            {/* 18. ช่องรับข้อมูลความกว้าง */}
            <TextInput
                style={styles.textInput} // 19. ใส่การตกแต่งตามที่กำหนดใน styles.textInput
                placeholder="กรอกความกว้าง" // 20. ข้อความสีจางๆ แสดงในช่องเมื่อยังไม่มีการพิมพ์
                value={width.toString()} // 21. ดึงค่าจาก state width มาแสดง (ต้องแปลงเป็น string)
                onChangeText={(w) => setWidth(Number(w))} // 22. เมื่อพิมพ์ ให้รับค่า w แปลงเป็นตัวเลขแล้วเก็บที่ setWidth
                keyboardType="numeric" // 23. กำหนดให้แป้นพิมพ์ที่เด้งขึ้นมามีเฉพาะตัวเลข
            />

            {/* 24. ช่องรับข้อมูลความยาว */}
            <TextInput 
                value={lenght.toString()} // 25. ดึงค่าจาก state lenght มาแสดง
                onChangeText={(l) => setlenght(Number(l))} // 26. เมื่อพิมพ์ ให้รับค่า l แปลงเป็นตัวเลขแล้วเก็บที่ setlenght
                style={styles.textInput} // 27. ใส่การตกแต่งช่องกรอก
                placeholder="กรอกความยาว" // 28. ข้อความแนะนำในช่องกรอก
                keyboardType="numeric" // 29. กำหนดแป้นพิมพ์ตัวเลข
            />

            {/* 30. View สำหรับจัดวางกลุ่มปุ่มกดต่างๆ */}
            <View style={styles.buttonGroup}>
                {/* 31. ปุ่มกดคำนวณ: เมื่อกด (onPress) ให้เรียกฟังก์ชัน calSquare */}
                <Button title="คำนวณ" onPress={() => calSquare()}/>
                {/* 32. ปุ่มไปหน้า 1: เมื่อกด ให้กระโดดไปที่ path '/' (หน้าแรก) */}
                <Button title="ไปหน้าแรก" onPress={() => router.navigate('/')}/>
                {/* 33. ปุ่มไปหน้า 3: เมื่อกด ให้กระโดดไปที่ path '/time' (หน้าคำนวณเวลา) */}
                <Button title="ไปหน้าคำนวณเวลา" onPress={() => router.navigate('/time')}/>
            </View>
        </View>
    )
}

// 34. ส่วนการสร้าง StyleSheet เพื่อกำหนดหน้าตาของแต่ละส่วน
const styles = StyleSheet.create({
    container:{
        flex: 1, // 35. ให้ View หลักใช้พื้นที่เต็มหน้าจอ
        backgroundColor:"#ffffff", // 36. พื้นหลังสีขาว
        justifyContent:"center", // 37. จัดเนื้อหาให้อยู่กลางแนวตั้ง
        alignItems:"center", // 38. จัดเนื้อหาให้อยู่กลางแนวนอน
        gap:15, // 39. กำหนดระยะห่างระหว่างชิ้นส่วนต่างๆ ตัวละ 15 หน่วย
        padding: 20 // 40. เว้นระยะห่างจากขอบหน้าจอเข้ามา 20 หน่วย
    },
    mainTitle:{
        fontSize:24, // 41. ขนาดตัวอักษรหัวข้อ
        fontWeight:"700", // 42. ความหนาของตัวอักษร
        color: "green", // 43. สีตัวอักษรเป็นสีเขียว
        marginBottom: 10 // 44. เว้นระยะด้านล่างหัวข้อ 10 หน่วย
    },
    resultDisplay: {
        backgroundColor: '#f9f9f9', // 45. สีพื้นหลังเทาอ่อนๆ ในกรอบโชว์ผลลัพธ์
        padding: 20, // 46. พื้นที่ภายในกรอบ
        borderRadius: 10, // 47. ทำขอบกรอบให้มน
        alignItems: 'center', // 48. จัดตัวอักษรข้างในให้อยู่ตรงกลาง
        width: '80%', // 49. ความกว้างกรอบเป็น 80% ของหน้าจอ
        borderWidth: 1, // 50. ความหนาของเส้นขอบกรอบ
        borderColor: '#eee' // 51. สีเส้นขอบกรอบ
    },
    resultText: { fontSize: 14, color: '#666' }, // 52. สไตล์ตัวหนังสือประกอบ
    areaText: { fontSize: 18, fontWeight: 'bold', marginTop: 5 }, // 53. สไตล์ตัวหนังสือผลลัพธ์ (เน้นตัวหนา)
    textInput:{
        borderWidth: 1, // 54. เส้นขอบช่องกรอกหนา 1 หน่วย
        width:"80%", // 55. ช่องกรอกกว้าง 80%
        borderColor:"green", // 56. เส้นขอบช่องกรอกสีเขียว
        borderRadius: 8, // 57. ขอบช่องกรอกมีความโค้งมน
        padding: 10, // 58. ระยะห่างของตัวอักษรกับขอบช่องกรอก
        backgroundColor: '#fff' // 59. พื้นหลังช่องกรอกสีขาว
    },
    buttonGroup: {
        width: '80%', // 60. พื้นที่รวมของกลุ่มปุ่มกว้าง 80%
        gap: 10, // 61. ระยะห่างระหว่างปุ่มแต่ละปุ่ม 10 หน่วย
        marginTop: 10 // 62. เว้นระยะห่างจากชิ้นส่วนด้านบน 10 หน่วย
    }
})