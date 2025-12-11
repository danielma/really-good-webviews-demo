import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { WebView } from "react-native-webview"
import { useRef, useState } from "react"
import { SafeAreaView } from "react-native-safe-area-context"

const GUESS_TAB_HEIGHT = 60

export default function Tab() {
  const webviewRef = useRef<WebView>(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)

  const handleGoBack = () => {
    webviewRef.current?.goBack()
  }

  const handleGoForward = () => {
    webviewRef.current?.goForward()
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: styles.navbar.backgroundColor,
        paddingBottom: GUESS_TAB_HEIGHT,
      }}
    >
      <SafeAreaView style={styles.container}>
        <WebView
          ref={webviewRef}
          style={styles.webview}
          source={{ uri: "http://home.planningcenteronline.com" }}
          sharedCookiesEnabled
          startInLoadingState
          webviewDebuggingEnabled
          allowsBackForwardNavigationGestures
          onNavigationStateChange={(navState) => {
            setCanGoBack(navState.canGoBack)
            setCanGoForward(navState.canGoForward)
          }}
        />
        <View style={styles.navbar}>
          <TouchableOpacity
            style={[styles.button, !canGoBack && styles.buttonDisabled]}
            onPress={handleGoBack}
            disabled={!canGoBack}
          >
            <Text
              style={[
                styles.buttonText,
                !canGoBack && styles.buttonTextDisabled,
              ]}
            >
              ← Back
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, !canGoForward && styles.buttonDisabled]}
            onPress={handleGoForward}
            disabled={!canGoForward}
          >
            <Text
              style={[
                styles.buttonText,
                !canGoForward && styles.buttonTextDisabled,
              ]}
            >
              Forward →
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#f0f0f0",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#007AFF",
    borderRadius: 6,
    minWidth: 100,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonTextDisabled: {
    color: "#888",
  },
  webview: {
    flex: 1,
  },
})
