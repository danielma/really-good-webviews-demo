import { NativeTabs, Icon, Label } from "expo-router/unstable-native-tabs"

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="browser">
        <Icon sf="globe" />
        <Label>Browse</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="index">
        <Label>Tasks</Label>
        <Icon sf="checkmark.circle" />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
