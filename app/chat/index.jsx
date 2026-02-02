import { useUser } from '@clerk/clerk-expo';
import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { doc, setDoc } from 'firebase/firestore';
import { Camera, Copy, Plus, Send, X } from 'lucide-react-native';
import { use, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { firestoreDB } from '../../config/FirebaseConfig';
import { AIChatModel } from '../../Shared/GlobalApi';
import ImageUpload from '../../Shared/ImageUpload';



export default function ChatUI() {

    const navigation = useNavigation();

    const {agentName,agentPrompt,agentId,initialText,chatId,messagesList} =useLocalSearchParams();

    const [messages,setMessages] = useState([]);

    const [input,setInput] = useState("");

    const [file,setFile] = useState();

    const [docId,setDocId] = useState();

    const {user}= useUser();

    useEffect(() => {
      navigation.setOptions({
        headerShown: true,
        headerTitle: agentName || "Agent Chat",
        headerRight: () => <Plus />
      });

      setInput(initialText?.toString() || "");

     
    }, []); 

    useEffect(() => {
      if (chatId) {
        setDocId(chatId.toString());
      } else {
        setDocId(Date.now().toString());
      }

      // Reset per-chat state
      setMessages([]);
      setInput("");
      setFile(null);
    }, [chatId]);


    useEffect(() => {
      if (messagesList) {
        try {
          const parsedMessages = JSON.parse(messagesList);
          if (Array.isArray(parsedMessages)) {
            setMessages(parsedMessages);
          }
        } catch (e) {
          console.log("Failed to parse messagesList", e);
        }
      }
    }, [messagesList]);


  useEffect(() => {
    if (!messagesList && agentPrompt && messages.length === 0) {
      setMessages([
        { role: "system", content: agentPrompt.toString() }
      ]);
    }
  }, [agentPrompt, messagesList]);



    useEffect(() => {
      if (!docId || messages.length === 0) return;

      const saveChat = async () => {
        await setDoc(
          doc(firestoreDB, "chats", docId),
          {
            userEmail: user?.primaryEmailAddress?.emailAddress ?? "",
            messages,
            docId,
            agentName: agentName ?? "",
            agentPrompt: agentPrompt ?? "",
            initialText: initialText ?? "",
          },
          { merge: true }
        );
      };

      saveChat();
    }, [messages, docId]);




  const onSendMessage = async (e) => {

    if (!input?.trim()) return;

    let newMessage;

    if(file){
      const imageUrl = await ImageUpload(file);
      console.log("Uploaded image URL:", imageUrl);
      newMessage={
        role: "user",
        content:[
          {type:"text",text:input},
          {type:"image_url",image_url:imageUrl}
        ]
      }
      setInput("");
      setFile(null);
    }
    else{
      newMessage = { role: "user", content: input };
      setInput("");
    }
   
    setMessages((prev) => [...prev, newMessage]);

    const loadingMessage = { role: "assistant", content: "loading..." };
    setMessages((prev) => [...prev, loadingMessage]);

    const result = await AIChatModel([...messages, newMessage]);

    if (result?.aiResponse) {
      const aiMessage = {
        role: "assistant",
        content: result.aiResponse,
      };

      setMessages((prev) => {
        const updated=[...prev];
        updated[updated.length - 1] = aiMessage; // Replace loading message
        return updated;
      });
    } else {
      console.warn("AI response is empty", result);
    }
  };

  const copyToClipboard =async (message) => {
      await Clipboard.setStringAsync(message);
      ToastAndroid.show("Copied to Clipboard!", ToastAndroid.BOTTOM);
  };

  const PickImage = async()=>{
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes:['images'],
        allowsEditing:false,
        quality:0.5
      });

      if(!result.canceled){
        setFile(result.assets[0].uri);
      }
  };

  return (
    <KeyboardAvoidingView
      keyboardVerticalOffset={90} 
      behavior={Platform.OS==='android'?'padding':'height'}
      className="p-4 flex-1">
      <FlatList 
        data={messages}
        renderItem={({item,index})=>item.role!=='system' && (
          <View className={`max-w-[75%] p-3 rounded-xl ${item.role==="user"?"bg-blue-500 self-end":"bg-gray-300 self-start"} mb-2`} key={index}>
            {item.content == 'loading...'?(
              <ActivityIndicator size="small" color={item.role==="user"?"white":"black"} />
            ):(
              <View>
              {typeof item.content === 'string' ? (
                <Text className={`text-md ${item.role==="user"?"text-white":"text-black"}`}>{item.content}</Text>
              ):(
                <>
                  {item.content.find((c)=>c.type==="text") &&(
                    <Text className={`text-md ${item.role==="user"?"text-white":"text-black"}`}>{item.content.find((c)=>c.type==="text").text}</Text>
                  )}

                  {item.content.find((c)=>c.type==="image_url") &&(
                    <Image source={{uri: item.content.find(c=>c.type === 'image_url').image_url}} className='w-[100] h-[100] rounded-lg mt-1' />
                  )}
                </>
              )
                
              }
              {item.role==="assistant" && 
                <Pressable onPress={()=>copyToClipboard(item?.content.toString())}>
                  <Copy className='text-gray-300'/>
                </Pressable>
              }
              </View>
            )}
          </View>
      )}
      />

      <View>
        {file && (
          <View className='flex flex-row '>
            <Image source={{uri:file}} className="w-[50] h-[50] rounded-lg" />
            <TouchableOpacity onPress={()=>setFile(null)}>
              <X />
            </TouchableOpacity>
          </View>
        )}
        {/* Input Box */}
      <View className="flex flex-row items-center p-3 border border-gray-300 rounded-lg mt-4 gap-2">
        <TouchableOpacity onPress={PickImage}>
          <Camera color="#3692ff" size={20}/>
        </TouchableOpacity>
        <TextInput placeholder="Type a message..." value={input} onChangeText={(v)=>setInput(v)} className="flex-1 p-2 h-[40] border border-gray-300 rounded-lg bg-white"/>
        <TouchableOpacity className=" flex items-center bg-[#3692ff] p-2 rounded-full" onPress={onSendMessage}>
          <Send color="white" size={20}/>
        </TouchableOpacity>
      </View>
      </View>
    </KeyboardAvoidingView>
  )
}