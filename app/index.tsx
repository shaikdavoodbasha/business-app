import Colors from "@/services/Colors";
import { axiosClient } from "@/services/GlobalApi";
import { useSSO, useUser } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";
import { useNavigation, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import React, { useCallback, useEffect } from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export const useWarmUpBrowser = () => {
  useEffect(() => {
    if (Platform.OS !== "android") return;
    void WebBrowser.warmUpAsync();
    return () => {
      // Cleanup: closes browser when component unmounts
      void WebBrowser.coolDownAsync();
    };
  }, []);
};
WebBrowser.maybeCompleteAuthSession();

export default function Index() {
  useWarmUpBrowser();
  const { startSSOFlow } = useSSO();
  const navigation = useNavigation();
  const router = useRouter();
  const { user } = useUser();
  console.log(user);
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  useEffect(()=>{
    user && CreateNewUser()

  },[])
  const CreateNewUser = async () => {
    try {
      const result = await axiosClient.post('/user-lists'),{
        data:{
          fullName:user?.fullName,
          email:user?.primaryEmailAddress?.emailAddress
        }

      };
    } catch (error) {
      console.log(e);
    }
  };

  const onPress = useCallback(async () => {
    try {
      // Start the authentication process by calling `startSSOFlow()`
      const { createdSessionId, setActive, signIn, signUp } =
        await startSSOFlow({
          strategy: "oauth_google",
          // For web, defaults to current path
          // For native, you must pass a scheme, like AuthSession.makeRedirectUri({ scheme, path })
          // For more info, see https://docs.expo.dev/versions/latest/sdk/auth-session/#authsessionmakeredirecturioptions
          redirectUrl: AuthSession.makeRedirectUri(),
        });

      // If sign in was successful, set the active session
      if (createdSessionId) {
        setActive!({
          session: createdSessionId,
          // Check for session tasks and navigate to custom UI to help users resolve them
          // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
          navigate: async ({ session }) => {
            if (session?.currentTask) {
              console.log(session?.currentTask);
              return;
            }
            //                 navigate to Home after user logged in
            router.push("/");
          },
        });
      } else {
        // If there is no `createdSessionId`,
        // there are missing requirements, such as MFA
        // See https://clerk.com/docs/guides/development/custom-flows/authentication/oauth-connections#handle-missing-requirements
      }
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/datasientist.png")}
        style={{
          width: "80%",
          height: 200,
          marginTop: 130,
          marginRight: 20,
          marginLeft: 20,
          marginBottom: 20,
        }}
      />
      <Text style={styles.heading}>Welcome to My Application</Text>
      <Text style={styles.subheading}>Welcome to Business-App</Text>
      <View
        style={{
          padding: 20,
          backgroundColor: Colors.WHITE,
          margin: 20,
          borderRadius: 20,
        }}
      >
        <Text style={{ textAlign: "center" }}>
          Discover thousands of local business all in one place
        </Text>
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.button,
            {
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              gap: 10,
            },
          ]}
        >
          <Image
            source={require("./../assets/images/google.png")}
            style={{ width: 20, height: 20 }}
          />
          <Text style={{ fontSize: 18, textAlign: "center" }}>
            Sign in with Google
          </Text>
        </TouchableOpacity>
        <View style={[styles.button, { backgroundColor: Colors.PRIMARY }]}>
          <Text
            style={{
              fontSize: 18,
              textAlign: "center",
              borderWidth: 0,
            }}
          >
            Skip
          </Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
    height: "100%",
  },
  heading: {
    fontFamily: "appFontBold",
    fontSize: 32,
    textAlign: "center",
  },
  subheading: {
    fontFamily: "appFontSemiBold",
    fontSize: 24,
    color: Colors.WHITE,
    textAlign: "center",
  },
  button: {
    borderWidth: 1,
    borderRadius: 99,
    padding: 15,
    marginTop: 15,
  },
});
