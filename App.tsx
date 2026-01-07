import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { userService } from "./api/services/users.service";

export default function App() {
  const getSingleUserTodo = async () => {
    try {
      const { data } = await userService.getUserPost({ id: 1 });
      console.log("Single User Todo:", data);
    } catch (err) {
      console.log("Error fetching single user Todo:", err);
    }
  };

  const getAllUserTodo = async () => {
    try {
      const { data } = await userService.getAllUsersPost();
      console.log("All User Todo:", data);
    } catch (err) {
      console.log("Error fetching all user Todo:", err);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style='auto' />

      <Pressable
        style={styles.btn}
        onPress={async () => await getSingleUserTodo()}>
        <Text style={styles.btnText}>Get Single User</Text>
      </Pressable>

      <Pressable
        style={styles.btn}
        onPress={async () => await getAllUserTodo()}>
        <Text style={styles.btnText}>Get All User</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 15,
    backgroundColor: "#000000",
    borderRadius: 10,
    alignSelf: "center",
    marginVertical: 10,
  },
  btnText: {
    color: "#FFFFFF",
  },
});
