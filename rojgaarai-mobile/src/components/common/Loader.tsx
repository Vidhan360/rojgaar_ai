import { ActivityIndicator, View } from "react-native";

import { Colors } from "../../theme/colors";

export default function Loader() {
  return (
    <View
      style={{
        flex: 1,

        justifyContent: "center",

        alignItems: "center",
      }}
    >
      <ActivityIndicator
        size="large"
        color={Colors.primary}
      />
    </View>
  );
}