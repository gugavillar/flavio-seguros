import type { LucideIcon } from 'lucide-react'

import { Card } from '../Card'

export const DescriptionCard = ({
	title,
	description,
	icon: Icon,
}: {
	title: string
	description: string
	icon: LucideIcon
}) => {
	return (
		<Card className='group'>
			<div className='flex flex-col space-y-1.5 p-6'>
				<div className='bg-primary-gradient mb-4 flex size-14 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:scale-110'>
					<Icon data-testid='description-card-icon' />
				</div>
				<h3 className='font-title group-hover:text-primary text-xl font-semibold tracking-tight text-black/80 transition-colors'>
					{title}
				</h3>
			</div>
			<div className='p-6 pt-0'>
				<p className='text-sm leading-relaxed text-gray-500'>{description}</p>
			</div>
		</Card>
	)
}
