type UserAvatarProps = {
	name: string
	description: string
	image?: string | null
}

const getFirstLetter = (name: string) => {
	const nameArray = name.split(' ')
	if (nameArray.length > 1) {
		return nameArray[0].charAt(0).toUpperCase() + nameArray.at(-1)?.charAt(0).toUpperCase()
	}
	return nameArray[0].charAt(0).toUpperCase()
}

export const UserAvatar = ({ name, description, image }: UserAvatarProps) => {
	const firstLetter = getFirstLetter(name)
	return (
		<div className='flex items-center gap-2'>
			{image ? (
				<img alt='User avatar' className='inline-flex size-11 items-center justify-center rounded-full' src={image} />
			) : (
				<div className='bg-primary-gradient inline-flex size-11 items-center justify-center rounded-full font-semibold text-white'>
					{firstLetter}
				</div>
			)}
			<div className='flex flex-col'>
				<span className='text-sm font-semibold text-black/80'>{name}</span>
				<span className='hidden text-xs text-gray-500 sm:block'>{description}</span>
			</div>
		</div>
	)
}
