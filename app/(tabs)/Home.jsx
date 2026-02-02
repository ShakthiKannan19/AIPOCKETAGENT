import { useNavigation } from 'expo-router';
import { Settings } from 'lucide-react-native';
import { useEffect } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import AgentListComponents from '../../components/Home/AgentListComponents';
import CreateAgentBanner from '../../components/Home/CreateAgentBanner';

export default function Home() {

  const navigation =useNavigation();

  useEffect(()=>{
    navigation.setOptions({
        headerTitle:()=>(
          <Text className='font-bold text-xl'>AI Pocket Agent</Text>
        ),
        headerTitleAlign:'center',
    })
  })

  return (
    <FlatList 
      data={[]}
      renderItem={null}
      ListHeaderComponent={()=>(
        <View>
          <View className='p-4'><AgentListComponents isFeatured={true} /></View>
          <CreateAgentBanner />
          <AgentListComponents isFeatured={false}/>
        </View>
      )}
    />
  )
}