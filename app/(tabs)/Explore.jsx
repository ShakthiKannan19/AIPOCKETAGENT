import { Text, View } from 'react-native'
import AgentListComponents from '../../components/Home/AgentListComponents'
import CreateAgentBanner from '../../components/Home/CreateAgentBanner'
import UserCreatedAgentList from '../../components/Home/UserCreatedAgentList'

export default function Explore() {
  return (
    <View className='p-4'>
      <CreateAgentBanner />
      {/* User Created Agent */}

      <UserCreatedAgentList />
      
      <Text className='font-bold text-lg'>Featured Agent</Text>
      <AgentListComponents isFeatured={true}/> 
    </View>
  )
}