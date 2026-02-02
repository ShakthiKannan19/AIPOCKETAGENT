import { useRouter } from 'expo-router'
import { FlatList, TouchableOpacity, View } from 'react-native'
import { Agents } from '../../Shared/AgentList'
import AgentCard from './AgentCard'
import NonFeaturedAgentCard from './NonFeaturedAgentCard'

export default function AgentListComponents({isFeatured}) {
  const router = useRouter();
  return (
    <View>
      <FlatList 
        data={Agents}
        numColumns={2}
        renderItem={({item,index})=>item.featured === isFeatured && (
            <TouchableOpacity className="flex-1 m-2"
              onPress={()=>router.push({
              pathname:"/chat",
              params:{
                agentName: item.name,
                initialText: item.initialText,
                agentPrompt: item.prompt,
                agentId: item.id,
                messageList: JSON.stringify([]),
              }
            })}
            >
              {item.featured?
                <AgentCard agent={item} key={index} />:
                <NonFeaturedAgentCard agent={item} key={index} />
              }
          </TouchableOpacity>          
        )}
      />
    </View>
  )
}