import type { ComponentProps, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

export type BadgeProps = ComponentProps<'div'> & {
	icon?: ReactNode
	label: string
}

export const Badge = ({ icon, label, className, ...props }: BadgeProps) => {
	return (
		<div
			className={twMerge(
				'bg-primary/25 text-primary mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 font-sans text-sm font-medium',
				className
			)}
			{...props}
		>
			{icon}
			<span>{label}</span>
		</div>
	)
}
