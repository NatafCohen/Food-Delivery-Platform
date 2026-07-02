import { View, type ViewProps } from 'react-native';
import { useThemeColor } from '@/hooks/use-theme-color';
// Props definition for the ThemedView component, allowing customization of background color based on theme
export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};
// A view component that adapts its background color based on the current theme
export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
