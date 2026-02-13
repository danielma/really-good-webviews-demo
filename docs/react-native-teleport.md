# react-native-teleport

Native portal implementation for React Native. Teleports views in the native hierarchy while preserving React tree position (keeps context, state, etc.).

GitHub: https://github.com/kirillzyusko/react-native-teleport
Docs: https://kirillzyusko.github.io/react-native-teleport

## Installation

```bash
npx expo install react-native-teleport
```

**Requirements:**
- New Architecture (Fabric) required
- Cannot run in Expo Go - needs dev client build
- Rebuild native apps after install

## Core Components

### PortalProvider

Wrap your app root:

```tsx
import { PortalProvider } from "react-native-teleport"

export default function App() {
    return (
        <PortalProvider>
            {/* app content */}
        </PortalProvider>
    )
}
```

### PortalHost

Named destination where portals render. Place where you want teleported content to appear:

```tsx
import { PortalHost } from "react-native-teleport"

<PortalHost name="overlay" style={StyleSheet.absoluteFillObject} />
```

### Portal

Wraps content that can be teleported. The `hostName` prop controls destination:

```tsx
import { Portal } from "react-native-teleport"

// When hostName is set, content teleports to that PortalHost
// When hostName is undefined, content stays in its original position
<Portal hostName={shouldTeleport ? "overlay" : undefined}>
    <View>This content can move</View>
</Portal>
```

## Usage Pattern for WebView

Goal: Keep WebView alive across navigation screens without remounting.

### 1. Setup in root layout

```tsx
// app/_layout.tsx
import { PortalProvider, PortalHost } from "react-native-teleport"
import { StyleSheet } from "react-native"

export default function RootLayout() {
    return (
        <PortalProvider>
            <Stack />
            <PortalHost name="webview-host" style={StyleSheet.absoluteFillObject} />
        </PortalProvider>
    )
}
```

### 2. Wrap WebView in Portal

```tsx
// components/TeleportableWebView.tsx
import { Portal } from "react-native-teleport"
import { WebView } from "react-native-webview"

type Props = {
    hostName?: string  // undefined = stay in place, string = teleport to host
    // ... other webview props
}

export function TeleportableWebView({ hostName, ...webViewProps }: Props) {
    return (
        <Portal hostName={hostName}>
            <WebView {...webViewProps} />
        </Portal>
    )
}
```

### 3. Control teleportation based on screen

```tsx
// In your screen component
const [activeTab, setActiveTab] = useState("browse")

// WebView teleports to host when not on browse tab, stays in place when on browse tab
<TeleportableWebView
    hostName={activeTab !== "browse" ? "webview-host" : undefined}
    source={{ uri: "https://example.com" }}
/>
```

## Key Insight

The magic is in the `hostName` prop:
- `hostName={undefined}` - content renders in its normal React tree position
- `hostName="some-host"` - content teleports to `<PortalHost name="some-host" />`

This allows the same component instance to "move" between locations without unmounting, preserving all state (like WebView's loaded page, scroll position, etc.).

## Hooks

### usePortal

Imperative control over portals:

```tsx
import { usePortal } from "react-native-teleport"

function MyComponent() {
    const { removePortal } = usePortal("overlay")

    return (
        <Button onPress={() => removePortal("my-portal")} title="Remove" />
    )
}
```

## Common Patterns

### Conditional teleportation (Messenger example)

```tsx
const [isTeleported, setTeleported] = useState(false)

<Portal hostName={isTeleported ? "overlay" : undefined}>
    <Pressable onPress={() => setTeleported(t => !t)}>
        <Content />
    </Pressable>
</Portal>
```

### Multiple PortalHosts

You can have multiple named hosts for different purposes:

```tsx
<PortalProvider>
    <App />
    <PortalHost name="modals" style={styles.modalLayer} />
    <PortalHost name="tooltips" style={styles.tooltipLayer} />
    <PortalHost name="webview" style={styles.webviewLayer} />
</PortalProvider>
```
