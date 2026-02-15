import { StyleSheet, View } from "react-native"
import { WebView } from "react-native-webview"
import { Portal } from "react-native-teleport"
import { useWebView } from "../contexts/WebViewContext"

const INITIAL_URL = "https://danielma.online/"

type Props = {
    hostName?: string
}

export function TeleportableWebView({ hostName }: Props) {
    const { webviewRef, setState } = useWebView()

    return (
        <Portal hostName={hostName}>
            <View style={styles.container}>
                <WebView
                    ref={webviewRef}
                    style={styles.webview}
                    source={{ uri: INITIAL_URL }}
                    sharedCookiesEnabled
                    startInLoadingState
                    webviewDebuggingEnabled
                    allowsBackForwardNavigationGestures
                    onNavigationStateChange={(navState) => {
                        setState({
                            canGoBack: navState.canGoBack,
                            canGoForward: navState.canGoForward,
                            currentUrl: navState.url,
                        })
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
