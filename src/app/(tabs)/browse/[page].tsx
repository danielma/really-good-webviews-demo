import { useCallback } from "react"
import { useWebView } from "../../../contexts/WebViewContext"
import { BrowseScreen } from "../../../components/BrowseScreen"

export default function BrowsePage() {
    const { webviewRef, navigatingBackRef } = useWebView()

    const handleCleanup = useCallback(() => {
        navigatingBackRef.current = true
        webviewRef.current?.goBack()
    }, [webviewRef, navigatingBackRef])

    return <BrowseScreen onCleanup={handleCleanup} />
}
