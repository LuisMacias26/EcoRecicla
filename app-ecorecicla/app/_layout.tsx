
import AuthProvider from "@/providers/AuthProvider";
import { useFonts } from 'expo-font';
import { Slot } from "expo-router";

export default function RootLayout() {
  const [loaded] = useFonts({
    RobotoRegular: require('../assets/fonts/Roboto-Regular.ttf'),
  });

  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.style = { fontFamily: 'Roboto-Regular' };

  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  )
}
