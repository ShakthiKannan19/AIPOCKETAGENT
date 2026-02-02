import { useAuth, useSSO, useUser } from "@clerk/clerk-expo";
import * as AuthSession from 'expo-auth-session';
import { useRouter } from "expo-router";
import * as WebBrowser from 'expo-web-browser';
import { doc, setDoc } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Image, Platform, Text, TouchableOpacity, View } from "react-native";
import { firestoreDB } from "../config/FirebaseConfig.js";

export const useWarmUpBrowser = () => {
  useEffect(() => {
    if (Platform.OS !== 'android') return
    void WebBrowser.warmUpAsync()
    return () => {
      // Cleanup: closes browser when component unmounts
      void WebBrowser.coolDownAsync()
    }
  }, [])
}

// Handle any pending authentication sessions
WebBrowser.maybeCompleteAuthSession()

export default function Index() {

  const { isSignedIn } = useAuth();

  const { startSSOFlow } = useSSO();

  const {user}  = useUser();

  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const onLoginPage = useCallback(async () => {
    try {
      // Start the authentication process by calling `startSSOFlow()`
      const { createdSessionId, setActive, signIn, signUp } = await startSSOFlow({
        strategy: 'oauth_google',
        // For web, defaults to current path
        // For native, you must pass a scheme, like AuthSession.makeRedirectUri({ scheme, path })
        // For more info, see https://docs.expo.dev/versions/latest/sdk/auth-session/#authsessionmakeredirecturioptions
        redirectUrl: AuthSession.makeRedirectUri({
          scheme: "ai-pocket-app",
        }),
      })

      if(signUp && signUp.id){
        
        await  setDoc(doc(firestoreDB,"users",signUp.id),{
          email: signUp?.emailAddress ?? null,
          joinDate:Date.now(),
          fullName: signUp?.firstName + " " + signUp?.lastName,
          credits:20
        },
        {merge:true}
      );
      }

      // If sign in was successful, set the active session
      if (createdSessionId) {
        setActive({
          session: createdSessionId,
          // Check for session tasks and navigate to custom UI to help users resolve them
          // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
          navigate: async ({ session }) => {
            if (session?.currentTask) {
              console.log(session?.currentTask)
              return
            }

            router.push('/')
          },
        })
      } else {
        // If there is no `createdSessionId`,
        // there are missing requirements, such as MFA
        // See https://clerk.com/docs/guides/development/custom-flows/authentication/oauth-connections#handle-missing-requirements
      }
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }, [])

  console.log(user?.primaryEmailAddress?.emailAddress);

  useEffect(()=>{
    if(isSignedIn){
      console.log("User is signed in");
      router.replace('/(tabs)/Home');
    }
    if(isSignedIn !== undefined){
      setLoading(false);
    }
  },[isSignedIn]);


  return (
      <View 
      className={'flex-1 justify-center items-center px-6 bg-white'}
      style={{paddingTop:Platform.OS === 'android' ? 30 : 40}}
    >

     <Image 
      source={require("../assets/images/landingicon.png")} 
      style={{ 
        resizeMode: "contain",
      }}
      className="w-full h-[280] mb-10"
     />

      <View className="mb-5">
        <Text
          className="text-3xl font-bold text-[#3692ff]"
        >
            Welcome to AI Pocket App!
        </Text>
      </View>

      <View className="mb-5">
        <Text 
          className="text-center text-gray-600 text-md" 
        >
          Your Ultimate AI Personal Assistant to make life easier. Try it Today, Completely Free!
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <TouchableOpacity
          className="bg-[#3692ff] w-full items-center justify-center py-2 px-1 rounded-lg mt-4"
          onPress={onLoginPage}
        >
          <Text className="text-white text-lg font-semibold px-6 py-3 rounded-md">
            Get Started
          </Text>
        </TouchableOpacity>
      )}
    </View>

  );
}
