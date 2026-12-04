import { View, Text , TextInput , Alert , Button} from 'react-native'
import {React,useState} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function register() {
    const [name , setName] = useState("");
    const [Password , setPassword] = useState("");
    const [confirmpassword , setConfirmPassword] = useState("");
    const [email , setEmail] = useState("");
  
    const handleregister = async()=>{
        if(!name || !email || !Password){
            Alert.alert("All the Fields Necessary");
            return;
        }
        if(Password !== confirmpassword){
            Alert.alert("Password and confrim aint the same");
            return;
        }

        const user = {
            name , 
            email:email.toLowerCase().trim,
            Password
        }


        await AsyncStorage.setItem("user" , JSON.stringify(user));
        Alert.alert("Success","Registeration Successful");
            router.push("/login");

    }
  return (
    <View>
      <Text>register</Text>
      <TextInput placeholder='Enter Your Name' value={name} onChangeText={setName}></TextInput>
      <TextInput placeholder='Enter Your Email' value={email} onChangeText={setEmail}></TextInput>
      <TextInput placeholder='Enter Your Password' value={Password} onChangeText={setPassword}></TextInput>
      <TextInput placeholder='Enter Your Password' value={confirmpassword} onChangeText={setConfirmPassword}></TextInput>

      <Button onPress={handleregister} title="Registration"></Button>

    </View>
  )
}