import { useCallback } from "react"
import { useWebView } from "../../../contexts/WebViewContext"
import { BrowseScreen } from "../../../components/BrowseScreen"
import { usePreventRemove } from "@react-navigation/core"
import { useNavigation } from "expo-router"

export default function BrowsePage() {
  const { webviewRef, navigatingBackRef } = useWebView()
  const navigation = useNavigation()

  usePreventRemove(true, ({ data }) => {
    navigatingBackRef.current = true
    webviewRef.current?.goBack()
    navigation.dispatch(data.action)
  })

  return <BrowseScreen />
}
