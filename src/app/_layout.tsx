import { StyleSheet } from "react-native"
import { Slot } from "expo-router"
import { PortalProvider, PortalHost } from "react-native-teleport"
import { WebViewProvider } from "../contexts/WebViewContext"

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
        <PortalHost name="webview-host" style={styles.portalHost} />
        <Slot />
      </WebViewProvider>
    </PortalProvider>
  )
}
