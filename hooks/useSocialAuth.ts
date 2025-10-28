import { useSSO } from '@clerk/clerk-expo'
import { useState } from 'react'

export const useSocialAuth = () => {
	const [isLoading, setIsLoading] = useState(false)
	const [socialType, setsocialType] = useState('')
	const { startSSOFlow } = useSSO()

	const handleAuth = async (strategy: 'oauth_google' | 'oauth_apple') => {
		setsocialType(strategy)
		setIsLoading(true)
		try {
			const { createdSessionId, setActive } = await startSSOFlow({ strategy })
			if (createdSessionId && setActive) {
				await setActive({ session: createdSessionId })
			}
		} catch (error) {
			console.error('error', error)
		} finally {
			setIsLoading(false)
		}
	}
	return {
		isLoading,
		handleAuth,
		type: socialType,
	}
}
