import {
	ActivityIndicator,
	Image,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native'
import React, { useState } from 'react'
import { useUser } from '@clerk/clerk-expo'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import { Feather } from '@expo/vector-icons'
import * as ImagePicker from 'expo-image-picker'
import { AspectRatio } from './ui/aspect-ratio'
import { useCreatePost } from '@/hooks/useCreatePost'

const MessageSend = () => {
	const { user } = useUser()
	const {
		message,
		setMessage,
		isLoading,
		createPost,
		selectedImage,
		handleImagePicker,
		handleRemoveImage,
	} = useCreatePost()
	return (
		<View className=' py-2 max-w-fit px-4 border-b-[0.5px] border-gray-300'>
			<View className='flex flex-row gap-2 w-fit mb-5 '>
				<Image source={{ uri: user?.imageUrl! }} className='rounded-full size-12' />
				<View className=' flex-1 h-fit '>
					<TextInput
						multiline
						value={message}
						maxLength={500}
						onChangeText={setMessage}
						className={` bg-transparent text-black shadow-none border-neutral-50 placeholder:text-xl`}
						placeholder='What is happening?'
					/>
					{selectedImage && (
						<View className='relative mt-3'>
							<TouchableOpacity
								className='bg-white/90 absolute top-2 right-2 rounded-[5px] z-40'
								onPress={handleRemoveImage}
							>
								<Feather name='x' size={20} />
							</TouchableOpacity>

							<AspectRatio
								ratio={12 / 9}
								className='relative aspect-video  w-full overflow-hidden rounded-md'
							>
								<Image
									source={{
										uri: selectedImage,
									}}
									alt='image'
									resizeMode='cover'
									className='absolute bottom-0 left-0 right-0 top-0 object-contain'
								/>
							</AspectRatio>
						</View>
					)}
				</View>
			</View>
			<View className='flex flex-row'>
				<View className='flex-1'>
					<View className='flex flex-row gap-4'>
						<TouchableOpacity onPress={() => handleImagePicker(false)}>
							<Feather name='image' size={24} color={'#3499ec'} />
						</TouchableOpacity>
						<TouchableOpacity onPress={() => handleImagePicker(true)}>
							<Feather name='camera' size={24} color={'#3499ec'} />
						</TouchableOpacity>
					</View>
				</View>
				<View className='flex flex-row gap-4 items-center'>
					<Text>{500 - message.length}</Text>
					<Button
						onPress={createPost}
						variant={message.trim().length > 0 ? 'default' : 'outline'}
						className={cn(
							'rounded-2xl border-0  ',
							message.trim().length > 0 ? 'bg-blue-500 text-white' : 'bg-neutral-200'
						)}
					>
						{isLoading ? (
							<ActivityIndicator size='small' color='white' />
						) : (
							<Text className={message.trim().length > 0 ? 'text-white' : 'text-neutral-500'}>
								Post
							</Text>
						)}
					</Button>
				</View>
			</View>
		</View>
	)
}

export default MessageSend
