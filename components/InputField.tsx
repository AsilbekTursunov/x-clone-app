import {
	View,
	Text,
	TextInputProps,
	TextInput,
	StyleSheet,
	KeyboardAvoidingView,
	Platform,
	Keyboard,
	TouchableWithoutFeedback,
} from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
interface Input extends TextInputProps {
	label?: string
	icon?: any
	iconSize?: number
	value: string
	placeholder?: string
	onChangeText: (value: string) => void
	autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters'
	props?: TextInputProps
	height?: number
	textAlignVertical?: 'auto' | 'center' | 'top' | 'bottom'
	password?: boolean
	inputWrapperStyle?: string
}

const InputField = ({
	label,
	icon,
	value,
	onChangeText,
	props,
	iconSize,
	placeholder,
	height = 48,
	textAlignVertical = 'center',
	password,
	inputWrapperStyle,
	className,
}: Input & TextInputProps) => {
	return (
		<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
			<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
				<View>
					{label && <Text className='text-[14px]  mb-2 font-medium text-blue-400'>{label}</Text>}
					<View
						className={
							'flex flex-row items-center rounded-[12px] border border-neutral-300 px-3 bg-neutral-50' +
							' ' +
							inputWrapperStyle
						}
					>
						{icon && <Ionicons name={icon} size={iconSize} color={'#242424'} className='mr-2.5' />}
						<TextInput
							style={[
								{
									minHeight: height,
									textAlignVertical,
								},
								props?.style,
							]}
							className={
								'flex-1 h-12 flex items-center justify-center text-neutral-800' + ' ' + className
							}
							placeholder={placeholder}
							value={value}
							onChangeText={onChangeText}
							{...props}
							secureTextEntry={password}
						/>
					</View>
				</View>
			</TouchableWithoutFeedback>
		</KeyboardAvoidingView>
	)
}

export default InputField

// const styles = StyleSheet.create({
// 	label: {
// 		fontSize: 14,
// 		marginBottom: 8,
// 		color: COLORS.textPrimary,
// 		fontWeight: '500',
// 	},
// 	inputContainer: {
// 		flexDirection: 'row',
// 		alignItems: 'center',
// 		backgroundColor: COLORS.inputBackground,
// 		borderRadius: 12,
// 		borderWidth: 1,
// 		borderColor: COLORS.border,
// 		paddingHorizontal: 12,
// 	},
// 	inputIcon: {
// 		marginRight: 10,
// 	},
// 	input: {
// 		flex: 1,
// 		height: 48,
// 		display: 'flex',
// 		alignItems: 'flex-start',
// 		justifyContent: 'flex-start',
// 		color: COLORS.textDark,
// 	},
// })
