import type { ComponentProps, ElementType } from 'react'
import { twMerge } from 'tailwind-merge'

type ButtonProps<T extends ElementType = 'button'> = {
	as?: T
} & ComponentProps<T>

export const Button = <T extends ElementType = 'button'>({ as, className, ...props }: ButtonProps<T>) => {
	const Component = as || 'button'
	return (
		<Component
			{...props}
			className={twMerge(
				'bg-primary ring-offset-primary hover:bg-primary/90 focus-visible:ring-ring inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap text-white shadow-2xs transition-all duration-500 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
				className
			)}
		/>
	)
}
