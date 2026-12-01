import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

type CardContentProps<T extends ElementType = 'div'> = {
	as?: T
	icon: ReactNode
	title: string
	description?: string
} & ComponentPropsWithoutRef<T>

export const CardContent = <T extends ElementType = 'div'>({
	as,
	icon,
	title,
	description,
	children,
	...props
}: CardContentProps<T>) => {
	const Component = as || 'div'
	const isLink = as === 'a'
	return (
		<Component
			className={twMerge(
				'group block rounded-lg border border-slate-300 shadow-lg transition-all duration-300 ease-out backdrop:blur-sm',
				isLink && 'hover:border-primary hover:scale-105'
			)}
			{...props}
		>
			<div className='relative h-full overflow-hidden font-sans'>
				<div className='relative p-6'>
					<div className='flex items-start gap-4'>
						<div className='bg-primary/5 text-primary rounded-xl p-3'>{icon}</div>
						<div className='min-w-0 flex-1'>
							<h3
								className={twMerge(
									'font-title truncate font-semibold text-black/80',
									isLink && 'group-hover:text-primary transition-colors duration-300'
								)}
							>
								{title}
							</h3>
							{description && <p className='mt-1 line-clamp-2 text-sm text-gray-500'>{description}</p>}
							{children}
						</div>
					</div>
				</div>
			</div>
		</Component>
	)
}
