import { useClerk, useUser } from '@clerk/clerk-expo';
import { useNavigation, useRouter } from 'expo-router';
import { Clock, Compass, LogOut, PlusCircle } from 'lucide-react-native';
import { useEffect } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function Profile() {

  const {user} = useUser();

  const {signOut} = useClerk();

  const navigation = useNavigation();

  const router = useRouter();

  useEffect(()=>{
    navigation.setOptions({
      showerHead: true,
      headerTitle:'Profile',
    })
  });

  const menuItems =[
    {title:'Create New Agent', icon:<PlusCircle size={24} color="#4f8EF7"/>, path:'/create-agent'},
    {title:'Explore', icon:<Compass size={24} color="#4f8EF7"/>,path:'/(tabs)/Explore'},
    {title:'My History', icon:<Clock size={24} color="#4f8EF7"/>,path:'/(tabs)/History'},
    {title:'Logout', icon:<LogOut size={24} color="#4f8EF7"/>,path:'logout'},
  ];

  const OnMenuClick = async (item) =>{
    if(item.path=='logout'){
      await signOut();
      router.replace('/');
    }
    else{
      router.push(item.path);
    }
  }

  return (
    <ScrollView>

      <View className='flex items-center justify-center mt-10 mb-10'>
        <Image source={{uri:user?.imageUrl}} className='w-[100] h-[100] rounded-full' />
        <Text className='text-lg font-semibold'>{user?.primaryEmailAddress?.emailAddress}</Text>
      </View>

      <View className='flex flex-col gap-2 mt-10'>
        {menuItems.map((item,index)=>(
          <TouchableOpacity key={index} className='flex-row justify-start items-center p-4 border-b gap-2 border-gray-200' onPress={()=>OnMenuClick(item)}>
            {item.icon}
            <Text className="text-lg">{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
    </ScrollView>
  )
}