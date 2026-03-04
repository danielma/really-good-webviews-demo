import { useId, useEffect } from "react"
import { useIsFocused } from "@react-navigation/native"
import { useWebView } from "../contexts/WebViewContext"

export function useWebViewHost() {
    const hostName = useId()
    const isFocused = useIsFocused()
    const { setActiveHostName } = useWebView()

    useEffect(() => {
        if (isFocused) {
            setActiveHostName(hostName)
        }
    }, [isFocused, hostName, setActiveHostName])

    return { hostName }
}
