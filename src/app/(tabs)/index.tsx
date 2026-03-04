import { View, StyleSheet, TouchableOpacity, Alert, Share } from "react-native"
import { useEffect } from "react"
import { SafeAreaView } from "react-native-safe-area-context"
import { SymbolView } from "expo-symbols"
import * as Clipboard from "expo-clipboard"
import { useIsFocused } from "@react-navigation/native"
import { TeleportableWebView } from "../../components/TeleportableWebView"
import { useWebView } from "../../contexts/WebViewContext"

const GUESS_TAB_HEIGHT = 50

export default function BrowseTab() {
    const isFocused = useIsFocused()
    const { webviewRef, state, setActiveScreen } = useWebView()
    const { canGoBack, canGoForward, currentUrl } = state

    useEffect(() => {
        if (isFocused) {
            setActiveScreen("browse")
        }
    }, [isFocused, setActiveScreen])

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

    // When focused, render in place (hostName undefined)
    // When not focused, teleport to the host to stay alive
    const hostName = isFocused ? undefined : "webview-host"

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: styles.navbar.backgroundColor,
                paddingBottom: GUESS_TAB_HEIGHT,
            }}
        >
            <SafeAreaView style={styles.container}>
                <TeleportableWebView hostName={hostName} />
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
    webview: {
        flex: 1,
    },
})
