import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import InputField from '@/components/InputField'

const trendingTopics = [
	{ topic: 'Honeywell', views: '12k' },
	{ topic: 'Productivity', views: '2k' },
	{ topic: 'Growth', views: '1.5k' },
	{ topic: 'Leadership', views: '1.2k' },
	{ topic: 'Productivity', views: '1.2k' },
	{ topic: 'Growth', views: '1.2k' },
	{ topic: 'Leadership', views: '1.2k' },
	{ topic: 'Productivity', views: '1.2k' },
	{ topic: 'Growth', views: '1.2k' },
	{ topic: 'Leadership', views: '1.2k' },
	{ topic: 'Growth', views: '1.2k' },
	{ topic: 'Leadership', views: '1.2k' },
	{ topic: 'Productivity', views: '1.2k' },
	{ topic: 'Growth', views: '1.2k' },
	{ topic: 'Leadership', views: '1.2k' },
]

const SearchPage = () => {
	const [searchTerm, setSearchTerm] = useState('')

	return (
		<SafeAreaView className=' bg-white px-4'>
			<InputField
				icon={'search'}
				className=''
				iconSize={20}
				placeholder='Search'
				value={searchTerm}
				onChangeText={value => setSearchTerm(value)}
			/>
			<ScrollView showsVerticalScrollIndicator={false}>
				{trendingTopics.map((topic, index) => (
					<TouchableOpacity className='p-3' key={index}>
						<Text className='text-lg text-neutral-950 font-bold'>#{topic.topic}</Text>
						<Text className='text-sm text-neutral-500'>{topic.views} tweets</Text>
					</TouchableOpacity>
				))}
			</ScrollView>
		</SafeAreaView>
	)
}

export default SearchPage
