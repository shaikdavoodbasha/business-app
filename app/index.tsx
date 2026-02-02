import Colors from "@/services/Colors";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* <Text>Davood</Text> */}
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
        <View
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
        </View>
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
