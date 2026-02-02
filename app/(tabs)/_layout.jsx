import { Tabs } from 'expo-router'
import { Globe, History, House, CircleUser } from 'lucide-react-native'

export default function TabLayout() {
  return (
    <Tabs>
         <Tabs.Screen name="Home" options={{
            tabBarIcon:({color,size})=><House size={size} color={color}/>
         }} />
         <Tabs.Screen name="Explore" options={{
            tabBarIcon:({color,size})=><Globe size={size} color={color}/>
         }} />
         <Tabs.Screen name='History' options={{
            tabBarIcon:({color,size})=><History size={size} color={color}/>
         }} />
         <Tabs.Screen name='Profile' options={{
            tabBarIcon:({color,size})=><CircleUser size={size} color={color}/>
         }} />
    </Tabs>
  )
}