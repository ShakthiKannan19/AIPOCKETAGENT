import { useUser } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { MessageCircle } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { firestoreDB } from '../../config/FirebaseConfig';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

export default function History() {

  const [historyList,setHistoryList]=useState([]);

  const[loading,setLoading]=useState(false);

  const {user} = useUser();

  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      if (user) {
        GetChatHistory();
      }
    }, [user])
  );


  const GetChatHistory = async() => {
    setLoading(true);
    try{
      const q = query(collection(firestoreDB, "chats"),where("userEmail","==",user?.primaryEmailAddress?.emailAddress),orderBy("docId","desc"));
    setHistoryList([]);
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc)=>{
        console.log(doc.data());
        setHistoryList((prev)=>[...prev,{...doc.data()}]);
    })
    }
    catch(err){
      console.log("Error fetching chat history:",err);
    }
    setLoading(false);
  };

  const OnClickHandle = (item) => {
    router.push({
      pathname:'/chat',
      params:{
        agentName:item.agentName,
        initialText:"",
        agentPrompt:item.agentPrompt,
        chatId:item.docId,
        messagesList:JSON.stringify(item.messages),

      }
    })
  };

  return (
    <View className='p-4'>
      {
        historyList.length > 0 ?
        <FlatList
        data={historyList}
        refreshing={loading}
        onRefresh={() => GetChatHistory()}
        renderItem={({item,index})=>(
          <TouchableOpacity onPress={()=>OnClickHandle(item)} className='flex flex-row p-2 bg-white mb-3 border-gray-300 rounded-lg gap-3 items-center' key={index}>
            <View className='flex items-center justify-center p-3 rounded-lg bg-gray-100'>
              <MessageCircle />
            </View>
            <View>
              <Text className='text-lg font-bold'>{item.agentName}</Text>
              <Text numberOfLines={2} className='w-[80%]'>{item.messages?.[item.messages.length - 1]?.content}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
      :
      <Text className='text-center text-gray-600'>No chat history available.</Text>
      }
    </View>
  )
}