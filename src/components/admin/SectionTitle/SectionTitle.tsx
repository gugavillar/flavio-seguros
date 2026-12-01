import type { ReactNode } from 'react'

type SectionTitleProps = {
	title: string
	icon: ReactNode
}

export const SectionTitle = ({ title, icon }: SectionTitleProps) => {
	return (
		<div className='flex items-center gap-3'>
			<div className='bg-primary/25 text-primary rounded-lg p-2'>{icon}</div>
			<h2 className='font-title text-xl font-semibold tracking-tight'>{title}</h2>
			<div className='bg-primary/40 h-px flex-1' />
		</div>
	)
}
