import { View, TouchableOpacity, Alert, Platform } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Redirect, Tabs, useRouter } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
const TabIcon = ({
	source,
	color,
}: {
	source: any
	focused: boolean
	name: string
	color: string
}) => (
	<View>
		<Ionicons name={source} color={color} size={30} />
		{/* <Text style={{ ...styles.iconName, color }}>{name}</Text> */}
	</View>
)

const TabsLayout = () => {
	const insets = useSafeAreaInsets()

	return (
		<Tabs
			initialRouteName='index'
			screenOptions={{
				tabBarActiveTintColor: '#1DA1F2',
				tabBarInactiveTintColor: '#657786',
				tabBarShowLabel: false,
				tabBarStyle: {
					backgroundColor: '#fff',
					borderTopWidth: 1,
					borderTopColor: '#E1E8ED',
					height: 50 + insets.bottom,
					paddingTop: Platform.OS === 'ios' ? 8 : 5,
				},
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name='index'
				options={{
					title: 'Home',
					tabBarIcon: ({ color, focused }) => (
						<TabIcon source={'home-outline'} focused={focused} name='Home' color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name='search'
				options={{
					title: 'Search',
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<TabIcon source={'search-outline'} focused={focused} name='Search' color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name='notification'
				options={{
					title: 'Notification',
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<TabIcon
							source={'notifications-outline'}
							focused={focused}
							name='Search'
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name='chats'
				options={{
					title: 'Chats',
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<TabIcon source={'chatbubbles-outline'} focused={focused} name='Search' color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name='profile'
				options={{
					title: 'Profile',
					headerShown: false,
					tabBarIcon: ({ color, focused }) => (
						<TabIcon source={'person-outline'} focused={focused} name='Search' color={color} />
					),
				}}
			/>
			<StatusBar style='dark' />
		</Tabs>
	)
}

export default TabsLayout
