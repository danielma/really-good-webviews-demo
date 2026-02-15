import { createContext, useContext, useState, useRef, ReactNode } from "react"
import { WebView } from "react-native-webview"

type WebViewState = {
    canGoBack: boolean
    canGoForward: boolean
    currentUrl: string
}

type WebViewContextType = {
    webviewRef: React.RefObject<WebView | null>
    state: WebViewState
    setState: React.Dispatch<React.SetStateAction<WebViewState>>
    activeScreen: string
    setActiveScreen: (screen: string) => void
}

const WebViewContext = createContext<WebViewContextType | null>(null)

export function WebViewProvider({ children }: { children: ReactNode }) {
    const webviewRef = useRef<WebView | null>(null)
    const [state, setState] = useState<WebViewState>({
        canGoBack: false,
        canGoForward: false,
        currentUrl: "https://danielma.online/",
    })
    const [activeScreen, setActiveScreen] = useState("browse")

    return (
        <WebViewContext.Provider
            value={{
                webviewRef,
                state,
                setState,
                activeScreen,
                setActiveScreen,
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
