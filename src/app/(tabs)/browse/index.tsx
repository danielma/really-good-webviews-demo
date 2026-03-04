import { View, StyleSheet, TouchableOpacity, Alert, Share } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { SymbolView } from "expo-symbols"
import { PortalHost } from "react-native-teleport"
import * as Clipboard from "expo-clipboard"
import { useWebView } from "../../../contexts/WebViewContext"
import { useWebViewHost } from "../../../hooks/useWebViewHost"

const GUESS_TAB_HEIGHT = 50

export default function BrowseIndex() {
    const { hostName } = useWebViewHost()
    const { webviewRef, state } = useWebView()
    const { canGoBack, canGoForward, currentUrl } = state

    const handleGoBack = () => {
        webviewRef.current?.goBack()
    }

    const handleGoForward = () => {
        webviewRef.current?.goForward()
    }

    const handleCopyUrl = async () => {
        await Clipboard.setStringAsync(currentUrl)
        Alert.alert("Copied", "URL copied to clipboard")
    }

    const handleShare = async () => {
        try {
            await Share.share({
                url: currentUrl,
            })
        } catch (error) {
            console.error("Error sharing:", error)
        }
    }

    const handleMenu = () => {
        Alert.alert("Options", currentUrl, [
            {
                text: "Copy URL",
                onPress: handleCopyUrl,
            },
            {
                text: "Share",
                onPress: handleShare,
            },
            {
                text: "Cancel",
                style: "cancel",
            },
        ])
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
                <PortalHost name={hostName} />
                <View style={styles.navbar}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={handleGoBack}
                        disabled={!canGoBack}
                    >
                        <SymbolView
                            name="arrow.backward"
                            size={28}
                            tintColor={canGoBack ? "#007AFF" : "#ccc"}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={handleGoForward}
                        disabled={!canGoForward}
                    >
                        <SymbolView
                            name="arrow.forward"
                            size={28}
                            tintColor={canGoForward ? "#007AFF" : "#ccc"}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={handleMenu}
                    >
                        <SymbolView
                            name="ellipsis.circle"
                            size={28}
                            tintColor="#007AFF"
                        />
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
        paddingVertical: 4,
        paddingHorizontal: 4,
        backgroundColor: "#f0f0f0",
        borderTopWidth: 1,
        borderTopColor: "#ddd",
    },
    iconButton: {
        padding: 8,
    },
})
