import { useRef } from "react"
import { StyleSheet, View } from "react-native"
import { WebView } from "react-native-webview"
import { Portal } from "react-native-teleport"
import { useRouter } from "expo-router"
import { useWebView } from "../contexts/WebViewContext"

export function TeleportableWebView() {
  const { webviewRef, setState, activeHostName, navigatingBackRef, state } =
    useWebView()
  const router = useRouter()
  const prevUrlRef = useRef(state.currentUrl)
  const initialUrlRef = useRef(state.currentUrl)

  return (
    <Portal hostName={activeHostName}>
      <View style={styles.container}>
        <WebView
          ref={webviewRef}
          style={styles.webview}
          source={{ uri: initialUrlRef.current }}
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

            const u = new URL(request.url)

            if (u.pathname === "/pages/sites.html") {
              router.push("/browser/sites")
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
