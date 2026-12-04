import { View, Text , TextInput , Alert , Button} from 'react-native'
import {React , useState} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const login = () => {
    const [email , setEmail] = useState("");
    const [Password , setPassword] = useState("");

const handleLogin =async()=>{
    if(!email || !Password){
   Alert.alert("All the fields are required");
   return;
    }
    const user = await AsyncStorage.getItem("user");
   if(!user){
    Alert.alert("Error" , "please register first");
    router.push("/register")
    return;
   }
    const data = JSON.parse(user);
    if(email.toLowerCase().trim() === data.email && Password.toLowerCase().trim()=== data.Password){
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
  <TextInput placeholder="Enter Your Email" value={email} onChangeText={setEmail}></TextInput>
  <TextInput placeholder="Enter Your Password" value={Password} onChangeText={setPassword}></TextInput>
  <Button onPress={handleLogin} title='Login'></Button>

    </View>
  )
}

export default login