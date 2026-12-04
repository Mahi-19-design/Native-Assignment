import { View, Text , TextInput , Alert} from 'react-native'
import {React,useState} from 'react'

export default function register() {
    const [name , setName] = useState("");
    const [password , setPassword] = useState("");
    const [email , setEmail] = useState("");
  
    const handleregister = async()=>{
        if(!name || !email || !password){
            Alert.alert("All the Fields Necessary");
            return;
        }

    }
  return (
    <View>
      <Text>register</Text>
      <TextInput placeholder='Enter Your Name' value={name} onChangeText={setName}></TextInput>
      <TextInput placeholder='Enter Your Email' value={email} onChangeText={setEmail}></TextInput>
      <TextInput placeholder='Enter Your Password' value={password} onChangeText={setPassword}></TextInput>
      <TextInput placeholder='Enter Your Password' value={} onChangeText={setPassword}></TextInput>

      <button onPress={handleregister}>Register</button>

    </View>
  )
}