import { useUser } from '@clerk/clerk-expo';
import { useNavigation, useRouter } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EmojiPicker from 'rn-emoji-keyboard';
import { firestoreDB } from '../../config/FirebaseConfig';

export default function CreateAgent() {

    const navigation = useNavigation();

    const [emoji,setEmoji]=useState("🤖");

    const [isOpen,setIsOpen]=useState(false);

    const [agentName,setAgentName]=useState("");

    const [instruction,setInstruction]=useState("");

    const {user} = useUser();

    const router = useRouter();

    useEffect(()=>{
        navigation.setOptions({
            headerShown:true,
            headerTitle: "Create Agent",
            headerTitleAlign:'center',
        })
    }, []);

    const createNewAgent = async() => {
      if(!agentName || !instruction || !emoji) {
        Alert.alert("Please enter all details");
        return;
      }
      const agentId = Date.now().toString();
      await setDoc(doc(firestoreDB,"agents",agentId),{
        emoji:emoji,
        agentName:agentName,
        prompt: instruction,
        userEmail:user?.primaryEmailAddress?.emailAddress,
        agentId:agentId,
      })

      Alert.alert("Confirmation","Agent Created Successfully!",
        [
          {
            text: "OK",
            onPress: () => console.log("OK Pressed"),
            style:'cancel'
          },
          {
            text: "Try It Now",
            onPress: () => router.push({
              pathname:'/chat',
              params:{
                agentName:agentName,
                agentId:agentId,
                initialText:'',
                agentPrompt: instruction,
              }
            })
          }
        ]
      );

      setInstruction("");
      setAgentName("");
      setEmoji("🤖");
    }

  return (
    <View className="p-4">
      <View className="flex items-center justify-center mb-6">
        <TouchableOpacity onPress={()=>setIsOpen(true)} className="border rounded-lg border-gray-300 bg-white p-4">
            <Text className="text-3xl">{emoji}</Text>
        </TouchableOpacity>
        <EmojiPicker onEmojiSelected={(e)=>setEmoji(e.emoji)} open={isOpen} onClose={() => setIsOpen(false)} />
      </View>
      <View className='p-3'>
        <Text className='font-medium text-lg'>Agent/Assistant Name</Text>
        <TextInput placeholder='Agent Name' onChangeText={(v)=>setAgentName(v)} className='bg-white p-2 text-xl rounded-lg mt-3' />
      </View>
      <View className='p-3'>
        <Text className='font-medium text-lg'>Instruction</Text>
        <TextInput placeholder='Ex: You are a profession teacher' multiline={true} onChangeText={(v)=>setInstruction(v)} className='bg-white p-2 text-xl rounded-lg mt-3 h-[200] align-top' />
      </View>
      <TouchableOpacity onPress={createNewAgent} className='p-4 bg-[#3692ff] rounded-lg mt-2'>
        <Text className='text-white font-bold text-center text-lg'>Create Agent</Text>
      </TouchableOpacity>
    </View>
  )
}