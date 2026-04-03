import { useRef } from "react"
import { StyleSheet, View } from "react-native"
import { WebView } from "react-native-webview"
import { Portal } from "react-native-teleport"
import { useRouter } from "expo-router"
import { useWebView } from "../contexts/WebViewContext"

const INITIAL_URL = "https://danielma.online/"

export function TeleportableWebView() {
  const { webviewRef, setState, activeHostName, navigatingBackRef } =
    useWebView()
  const router = useRouter()
  const prevUrlRef = useRef(INITIAL_URL)

  return (
    <Portal hostName={activeHostName}>
      <View style={styles.container}>
        <WebView
          ref={webviewRef}
          style={styles.webview}
          source={{ uri: INITIAL_URL }}
          sharedCookiesEnabled
          startInLoadingState
          webviewDebuggingEnabled
          allowsBackForwardNavigationGestures={false}
          onShouldStartLoadWithRequest={(request) => {
            if (!request.isTopFrame) return true
            if (request.url === prevUrlRef.current) return true

            prevUrlRef.current = request.url
            if (navigatingBackRef.current) {
              navigatingBackRef.current = false
              return true
            }

            if (request.url === "https://danielma.online/photos/") {
              router.push("/browser/photos")
              return false
            } else {
              const id = Date.now().toString()
              router.push(`/browser/${id}`)
              return true
            }
          }}
          onLoad={(event) => {
            const title = event.nativeEvent?.title
            if (title) {
              setState((prev) => ({ ...prev, title }))
            }
          }}
          onNavigationStateChange={(navState) => {
            setState((prev) => ({
              ...prev,
              canGoBack: navState.canGoBack,
              canGoForward: navState.canGoForward,
              currentUrl: navState.url,
              ...(navState.title ? { title: navState.title } : {}),
            }))
          }}
        />
      </View>
    </Portal>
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
