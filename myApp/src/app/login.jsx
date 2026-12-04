import { View, Text , TextInput , Alert} from 'react-native'
import {React , useState} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const login = () => {
    const [name , setName] = useState("");
    const [Password , setPassword] = useState("");

const handleLogin =async()=>{
    if(!email || !Password){
   Alert.alert("All the fields are required");
   return;
    }
    const user = await AsyncStorage.getItem("user");
   if(!user){
    Alert.alert("Error" , "please register first");
    return;
   }
    const data = JSON.parse(user);
    if(email.toLowerCase().trim() === data.email && password.toLowerCase().trim()=== data.password){
        await AsyncStorage.getItem("LoggedIn" , "true");
        router.push("/home");
    }
    else{
        Alert.alert("Incorrect Email Or Password");
        return;
    }

}
  return (
    <View>
      <Text>Login</Text>
  <TextInput placeholder="Enter Your Email" value={name} onChangeText={setName}></TextInput>
  <TextInput placeholder="Enter Your Password" value={Password} onChangeText={setPassword}></TextInput>
  <button onPress={handleLogin}>Login</button>

    </View>
  )
}

export default login