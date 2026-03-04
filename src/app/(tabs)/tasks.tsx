import { View, Text, StyleSheet } from "react-native"
import { useWebView } from "../../contexts/WebViewContext"

export default function TasksTab() {
    const { state } = useWebView()

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tasks Tab</Text>
            <Text style={styles.subtitle}>
                WebView is teleported but still alive!
            </Text>

            <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>Current URL:</Text>
                <Text style={styles.infoValue} numberOfLines={2}>
                    {state.currentUrl}
                </Text>
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoLabel}>Navigation State:</Text>
                <Text style={styles.infoValue}>
                    Can go back: {state.canGoBack ? "Yes" : "No"}
                </Text>
                <Text style={styles.infoValue}>
                    Can go forward: {state.canGoForward ? "Yes" : "No"}
                </Text>
            </View>

            <Text style={styles.hint}>
                Navigate to some pages in the Browse tab, then come back here.
                The URL and navigation state persist because the WebView never
                unmounts!
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        marginBottom: 24,
    },
    infoBox: {
        backgroundColor: "#f5f5f5",
        padding: 16,
        borderRadius: 8,
        width: "100%",
        marginBottom: 16,
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 14,
        color: "#666",
    },
    hint: {
        fontSize: 14,
        color: "#888",
        textAlign: "center",
        marginTop: 16,
        lineHeight: 20,
    },
})
