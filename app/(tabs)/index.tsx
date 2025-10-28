import MessageSend from '@/components/MessageSend'
import PostList from '@/components/PostList'
import SignOutButton from '@/components/SignOutButton'
import { usePosts } from '@/hooks/usePost'
import { useSyncUser } from '@/hooks/useSyncUser'
import { useUser } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { RefreshControl, ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const HomeScreen = () => {
	const [isRefetching, setIsRefetching] = useState(false)
	const { refetch: refetchPosts } = usePosts()
	const handlePullToRefresh = async () => {
		setIsRefetching(true)

		await refetchPosts()
		setIsRefetching(false)
	}

	useSyncUser()

	return (
		<SafeAreaView className='flex-1 bg-white'>
			<View className='flex-row justify-between items-center px-4  android:pt-4 ios:pt-2  pb-2 border-b border-gray-100'>
				<Ionicons name='logo-twitter' size={24} color='#1DA1F2' />
				<Text className='text-xl font-bold text-gray-900'>Home</Text>
				<SignOutButton />
			</View>
			<ScrollView
				refreshControl={
					<RefreshControl refreshing={isRefetching} onRefresh={handlePullToRefresh} />
				}
				className='flex-1 '
			>
				<MessageSend />
				<PostList />
			</ScrollView>
		</SafeAreaView>
	)
}
export default HomeScreen
