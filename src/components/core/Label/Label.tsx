import type { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

type LabelProps = ComponentProps<'label'>

export const Label = ({ className, ...props }: LabelProps) => {
	return (
		<label
			className={twMerge(
				'text-sm leading-none text-black/80 peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
				className
			)}
			{...props}
		/>
	)
}
