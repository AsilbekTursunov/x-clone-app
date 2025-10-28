import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native'
import authImage from '../../assets/images/auth2.png'
import google from '../../assets/images/google.png'
import apple from '../../assets/images/apple.png'
import { Link } from 'expo-router'
import { useSocialAuth } from '@/hooks/useSocialAuth'
import { useSignIn } from '@clerk/clerk-expo'

export default function Index() {
	const { isLoading, handleAuth, type } = useSocialAuth()
	const { signIn } = useSignIn()

	return (
		<View className='flex-1 items-center justify-center bg-white'>
			<View className='flex-1 justify-center px-8'>
				<Image source={authImage} className='size-96' />
				<View className='flex gap-3 flex-col mt-4'>
					<TouchableOpacity
						onPress={() => handleAuth('oauth_google')}
						className='border border-neutral-300 bg-white rounded-full py-3 shadow shadow-neutral-200 '
					>
						{isLoading && type === 'oauth_google' ? (
							<ActivityIndicator size='small' />
						) : (
							<View className='flex flex-row gap-2 justify-center items-center  '>
								<Image source={google} className='size-8' resizeMode='contain' />
								<Text className='text-center leading-7'>Continue with Google</Text>
							</View>
						)}
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => handleAuth('oauth_apple')}
						className='border border-neutral-300 bg-white rounded-full py-4 shadow shadow-neutral-200'
					>
						{isLoading && type === 'oauth_apple' ? (
							<ActivityIndicator size='small' />
						) : (
							<View className='flex flex-row gap-2 justify-center items-center  '>
								<Image source={apple} resizeMode='contain' className='size-6' />
								<Text className='text-center leading-7'>Continue with Apple</Text>
							</View>
						)}
					</TouchableOpacity>
				</View>
				<View className=' flex flex-row flex-wrap'>
					<Text className='text-center leading-7 mt-4'>
						By sign up, you agree to our{' '}
						<Link href='/' className='text-blue-500'>
							Terms of Service and Privacy Policy
						</Link>{' '}
						and{' '}
						<Link href='/' className='text-blue-500'>
							Cookie use
						</Link>{' '}
					</Text>
				</View>
			</View>
		</View>
	)
}
