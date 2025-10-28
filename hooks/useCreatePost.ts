import { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'
import { useApiClient } from '@/lib/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Alert } from 'react-native'

export const useCreatePost = () => {
	const [message, setMessage] = useState('')
	const [selectedImage, setSelectedImage] = useState<string | null>(null)
	const api = useApiClient()
	const queryClient = useQueryClient()

	const createPostMutation = useMutation({
		mutationFn: async (postData: { content: string; imageUri?: string }) => {
			const formData = new FormData()

			if (postData.content) formData.append('content', postData.content)

			if (postData.imageUri) {
				const uriParts = postData.imageUri.split('.')
				const fileType = uriParts[uriParts.length - 1].toLowerCase()

				const mimeTypeMap: Record<string, string> = {
					png: 'image/png',
					gif: 'image/gif',
					webp: 'image/webp',
				}
				const mimeType = mimeTypeMap[fileType] || 'image/jpeg'

				formData.append('image', {
					uri: postData.imageUri,
					name: `image.${fileType}`,
					type: mimeType,
				} as any)
			}

			return api.post('/posts', formData, {
				headers: { 'Content-Type': 'multipart/form-data' },
			})
		},
		onSuccess: () => {
			setMessage('')
			setSelectedImage(null)
			queryClient.invalidateQueries({ queryKey: ['posts'] })
			Alert.alert('Success', 'Post created successfully!')
		},
		onError: () => {
			Alert.alert('Error', 'Failed to create post. Please try again.')
		},
	})

	const createPost = () => {
		if (!message.trim() && !selectedImage) {
			Alert.alert('Empty Post', 'Please write something or add an image before posting!')
			return
		}

		const postData: { content: string; imageUri?: string } = {
			content: message.trim(),
		}

		if (selectedImage) postData.imageUri = selectedImage

		createPostMutation.mutate(postData)
	}

	const handleImagePicker = async (useCamera?: boolean) => {
		// Ruxsat so‘rash
		const { status } = useCamera
			? await ImagePicker.requestCameraPermissionsAsync()
			: await ImagePicker.requestMediaLibraryPermissionsAsync()
		if (status !== 'granted') {
			alert('Please allow access to your gallery!')
			return
		}

		// Foydalanuvchi rasm tanlaydi
		const result = useCamera
			? await ImagePicker.launchCameraAsync({
					mediaTypes: ['images'],
					quality: 1,
				})
			: await ImagePicker.launchImageLibraryAsync({
					mediaTypes: ['images'],
					quality: 1,
				})

		// Agar foydalanuvchi rasm tanlagan bo‘lsa
		if (!result.canceled) {
			setSelectedImage(result.assets[0].uri)
		}
	}

	const handleRemoveImage = () => {
		setSelectedImage(null)
	}

	return {
		message,
		setMessage,
		isLoading: createPostMutation.isPending,
		selectedImage,
		setSelectedImage,
		createPost,
		handleImagePicker,
		handleRemoveImage,
	}
}
