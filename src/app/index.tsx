import { Redirect } from 'expo-router';

// Root index redirects to the hymns tab (avoids conflict with (tabs)/index)
export default function Root() {
  return <Redirect href="/hymns" />;
}
