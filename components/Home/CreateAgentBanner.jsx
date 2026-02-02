import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function CreateAgentBanner() {

    const router=useRouter();

  return (
    <View className="p-4 flex">
        <View className="bg-[#3692ff] rounded-lg flex flex-row">
            <Image source={require("../../assets/images/agentGroup.png")} className="w-[185] h-[120]" style={{resizeMode: 'contain'}} 
            />
            <View className="p-2 flex flex-col flex-1">
                <Text className="text-white font-bold text-xl">Create Your Own Agent</Text>
                <TouchableOpacity onPress={()=>router.push("/create-agent")} className="bg-white p-2 rounded-lg items-center justify-center mt-4">
                    <Text className="text-[#3692ff] font-semibold">Create Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    </View>
  )
}