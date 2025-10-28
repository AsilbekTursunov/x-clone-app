import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import '../global.css'
import { Appearance, Platform } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import * as NavigationBar from 'expo-navigation-bar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PortalHost } from '@rn-primitives/portal'
const queryClient = new QueryClient()

// Set navigation bar to red with light icons

import { Stack } from 'expo-router'

export default function RootLayout() {
	const colorScheme = Appearance.getColorScheme()

	const changeColor = async () => {
		await NavigationBar.setButtonStyleAsync(colorScheme === 'dark' ? 'dark' : 'light')
	}

	useEffect(() => {
		if (Platform.OS !== 'ios') {
			changeColor()
		}
	}, [])
	return (
		<ClerkProvider tokenCache={tokenCache}>
			<QueryClientProvider client={queryClient}>
				<Stack screenOptions={{ headerShown: false }}>
					<Stack.Screen name='(auth)' />
					<Stack.Screen name='(tabs)' />
					<Stack.Screen name='+not-found' />
				</Stack>
				<StatusBar style='dark' />
				<PortalHost />
			</QueryClientProvider>
		</ClerkProvider>
	)
}
