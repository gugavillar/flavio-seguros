import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'

import { NavLink } from '@/components/core'

type BreadcrumbBarProps = {
	breadcrumbs: Array<string>
}

export const BreadcrumbBar = ({ breadcrumbs }: BreadcrumbBarProps) => {
	if (!breadcrumbs.length) return null

	return (
		<div className='bg-off-white-2 border-t border-gray-300'>
			<div className='container mx-auto px-4 py-3'>
				<nav aria-label='Breadcrumb'>
					<ol className='flex flex-wrap items-center gap-1.5 text-sm text-gray-500 sm:gap-2.5'>
						<li className='inline-flex items-center gap-1.5'>
							<NavLink className='hover:text-primary text-gray-500' to='/'>
								Início
							</NavLink>
						</li>
						<li>
							<ChevronRight />
						</li>
						{breadcrumbs.map((crumb) => {
							return (
								<Fragment key={crumb}>
									<li className='inline-flex items-center gap-1.5' key={crumb}>
										<span className='text-black capitalize'>{crumb}</span>
									</li>
									<li className='last:hidden'>
										<ChevronRight />
									</li>
								</Fragment>
							)
						})}
					</ol>
				</nav>
			</div>
		</div>
	)
}
