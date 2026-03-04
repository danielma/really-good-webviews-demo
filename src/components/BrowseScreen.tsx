import { useEffect, useRef } from "react"
import { View, StyleSheet, TouchableOpacity, Alert, Share } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { SymbolView } from "expo-symbols"
import { PortalHost } from "react-native-teleport"
import { useRouter } from "expo-router"
import { useIsFocused } from "@react-navigation/native"
import * as Clipboard from "expo-clipboard"
import { useWebView } from "../contexts/WebViewContext"
import { useWebViewHost } from "../hooks/useWebViewHost"

const GUESS_TAB_HEIGHT = 50

type Props = {
    onCleanup?: () => void
}

export function BrowseScreen({ onCleanup }: Props) {
    const { hostName } = useWebViewHost()
    const router = useRouter()
    const isFocused = useIsFocused()
    const { webviewRef, state, navigatingBackRef } = useWebView()
    const { canGoBack, canGoForward, currentUrl } = state
    const prevUrlRef = useRef(currentUrl)

    useEffect(() => {
        return () => {
            onCleanup?.()
        }
    }, [onCleanup])

    // Push a new screen when the WebView navigates forward
    useEffect(() => {
        if (!isFocused) return
        if (navigatingBackRef.current) {
            navigatingBackRef.current = false
            prevUrlRef.current = currentUrl
            return
        }
        if (currentUrl !== prevUrlRef.current) {
            prevUrlRef.current = currentUrl
            const id = Date.now().toString()
            router.push(`/(tabs)/browse/${id}`)
        }
    }, [currentUrl, isFocused, navigatingBackRef, router])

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
