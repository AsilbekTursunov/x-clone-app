import { View, Text, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { useAuth } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const SignOutButton = () => {
	const { signOut } = useAuth()
	const router = useRouter()

	const { isSignedIn } = useAuth()

	const handleLogOut = async () => {
		try {
			await signOut()
			router.push('/(auth)')
		} catch (error) {
			console.log('error', error)
		}
	}
	return (
		<TouchableOpacity
			className=''
			onPress={() =>
				Alert.alert(
					'Are you sure?',
					'Are you sure you want to logout?',
					[
						{ text: 'No', style: 'cancel' },
						{ text: 'Yes', onPress: handleLogOut, style: 'destructive' },
					],
					{}
				)
			}
		>
			<View>
				<Ionicons name='log-out-outline' color='#f03333' size={30} />
			</View>
		</TouchableOpacity>
	)
}

export default SignOutButton
