import { useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { ArrowRight } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { firestoreDB } from '../../config/FirebaseConfig';

export default function UserCreatedAgentList() {

    const [agentList,setAgentList]=useState([]);

    const { user } = useUser();

    const router = useRouter();

    useEffect(()=>{
       user && GetUserAgents();
    },[user])

    const GetUserAgents = async() => {
        const q = query(collection(firestoreDB, "agents"),where("userEmail","==",user?.primaryEmailAddress?.emailAddress));

        setAgentList([]);
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc)=>{
            console.log(doc.data());
            setAgentList((prev)=>[...prev,{
                ...doc.data(),
                agentId:doc.id
            }]);
        })
    };


    return (
        <View className='mt-3 mb-3'>
        <Text className='text-lg font-semibold'>My Agent/Assistant</Text>
        <FlatList
            data={agentList}
            renderItem={({item,index})=>(
                <TouchableOpacity key={index} onPress={()=>router.push({
                    pathname:'/chat',
                    params:{
                        agentName:item.agentName,
                        initialText:"",
                        agentId:item.agentId,
                        agentPrompt:item.prompt,
                    }
                })} className='p-4 bg-white rounded-xl mt-2 flex flex-row items-center justify-between gap-3'>
                    <View className='flex flex-row items-center p-2 gap-3'>
                        <Text>{item.emoji}</Text>
                        <Text className='font-medium'>{item.agentName}</Text>
                    </View>
                    <ArrowRight />
                </TouchableOpacity>
            )}
        />
        </View>
    )
}