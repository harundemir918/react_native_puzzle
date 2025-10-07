import { View } from "react-native";
import PuzzleBoard from "./screens/puzzle-board";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <PuzzleBoard image={require("../assets/images/image.jpg")}
         />
    </View>
  );
}
