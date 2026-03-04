import { createContext, useContext, useState, useRef, ReactNode } from "react"
import { WebView } from "react-native-webview"

export const WEBVIEW_PARKING_HOST = "webview-parking"

type WebViewState = {
    canGoBack: boolean
    canGoForward: boolean
    currentUrl: string
}

type WebViewContextType = {
    webviewRef: React.RefObject<WebView | null>
    state: WebViewState
    setState: React.Dispatch<React.SetStateAction<WebViewState>>
    activeHostName: string
    setActiveHostName: (hostName: string) => void
    navigatingBackRef: React.RefObject<boolean>
}

const WebViewContext = createContext<WebViewContextType | null>(null)

export function WebViewProvider({ children }: { children: ReactNode }) {
    const webviewRef = useRef<WebView | null>(null)
    const navigatingBackRef = useRef(false)
    const [state, setState] = useState<WebViewState>({
        canGoBack: false,
        canGoForward: false,
        currentUrl: "https://danielma.online/",
    })
    const [activeHostName, setActiveHostName] = useState(WEBVIEW_PARKING_HOST)

    return (
        <WebViewContext.Provider
            value={{
                webviewRef,
                state,
                setState,
                activeHostName,
                setActiveHostName,
                navigatingBackRef,
            }}
        >
            {children}
        </WebViewContext.Provider>
    )
}

export function useWebView() {
    const context = useContext(WebViewContext)
    if (!context) {
        throw new Error("useWebView must be used within a WebViewProvider")
    }
    return context
}
