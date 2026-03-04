import { StyleSheet } from "react-native"
import { Slot } from "expo-router"
import { PortalProvider, PortalHost } from "react-native-teleport"
import { WebViewProvider, WEBVIEW_PARKING_HOST } from "../contexts/WebViewContext"
import { TeleportableWebView } from "../components/TeleportableWebView"

const styles = StyleSheet.create({
    portalHost: {
        ...StyleSheet.absoluteFillObject,
        pointerEvents: "none",
    },
})

export default function RootLayout() {
    return (
        <PortalProvider>
            <WebViewProvider>
                <PortalHost
                    name={WEBVIEW_PARKING_HOST}
                    style={styles.portalHost}
                />
                <Slot />
                <TeleportableWebView />
            </WebViewProvider>
        </PortalProvider>
    )
}
