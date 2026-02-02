import { View, Text, FlatList, Image } from 'react-native'
import React from 'react'
import { Agents } from '../../Shared/AgentList'

export default function NonFeaturedAgentCard({agent}) {
  return (
    <View className="bg-white p-4 rounded-lg shadow-md h-[220] overflow-hidden">
      <View>
        <View className="mb-2">
            {agent.image && (
            <Image source={agent.image} className="h-[100] w-[100]" style={{resizeMode: 'contain'}} />
        )}
        </View>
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
        
    </View>
  )
}