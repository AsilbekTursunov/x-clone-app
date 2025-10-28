import { useApiClient, userApi } from '@/lib/api'
import { useAuth } from '@clerk/clerk-expo'
import { useQuery } from '@tanstack/react-query'

export const useCurrentUser = () => {
	const { isSignedIn } = useAuth()
	const api = useApiClient()

	const {
		data: currentUser,
		isLoading,
		error,
		refetch,
	} = useQuery({
		queryKey: ['user'],
		queryFn: () => userApi.getCurrentUser(api),
		enabled: isSignedIn,
		select: response => response.data.user,
	})

	return { currentUser, isLoading, error, refetch }
}
