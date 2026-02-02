import { View, Text, TouchableOpacity } from 'react-native'
import { Image } from 'react-native'
import { useRouter } from 'expo-router'

export default function AgentCard({agent}) {



  return (    
    <View className="bg-white p-4 rounded-lg shadow-md h-[190] overflow-hidden" >
      <View>
        <Text
          className="text-lg font-bold"
        >
          {agent.name}
        </Text>
        <Text
          numberOfLines={2}
          className="text-gray-600 mt-2 text-sm"
        >
          {agent.desc}
        </Text>
      </View> 
      <View className="absolute bottom-0 right-0">
        {agent.image && (
          <Image source={agent.image} className="h-[100] w-[100]" style={{resizeMode: 'contain'}} />
        )}
      </View>  
      
    </View> 
  )
}