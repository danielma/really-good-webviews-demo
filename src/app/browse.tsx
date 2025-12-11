import { View, Text, StyleSheet } from "react-native"
import { WebView } from "react-native-webview"

export default function Tab() {
  return (
    <View style={styles.container}>
      <WebView
        style={styles.webview}
        source={{ uri: "http://home.planningcenteronline.com" }}
        sharedCookiesEnabled
        startInLoadingState
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
})
