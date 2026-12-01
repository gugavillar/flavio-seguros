import { Home, Phone } from 'lucide-react'

import { messages } from '@/__mocks__/whatsapp'
import { Navbar } from '@/components/public'
import { generateWhatsAppLink } from '@/utils'

import { NavLink } from '../NavLink'
import { SusepNumber } from '../SusepNumber'

export const NotFound = () => {
	return (
		<section className='flex h-dvh flex-col'>
			<Navbar showLinks={false} />
			<div className='grow'>
				<div className='container mx-auto flex h-full items-center justify-center px-4'>
					<div className='mx-auto flex max-w-lg flex-col text-center'>
						<div className='mb-8'>
							<div className='font-title text-primary/20 text-[180px] leading-none font-bold md:text-[220px]'>404</div>
						</div>
						<h1 className='font-title mb-4 text-3xl font-bold text-black/80 md:text-4xl'>Página não encontrada</h1>
						<p className='mb-8 text-lg leading-relaxed text-gray-500'>
							Parece que você se perdeu no caminho. A página que você está procurando não existe ou foi movida.
						</p>
						<div className='flex flex-col justify-center gap-4 sm:flex-row'>
							<NavLink
								className='bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring inline-flex h-11 items-center justify-center gap-2 rounded-md px-8 text-sm font-medium whitespace-nowrap text-white transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0'
								to='/'
							>
								<Home className='size-5' />
								Voltar ao início
							</NavLink>
							<a
								className='hover:bg-primary/50 focus-visible:ring-ring inline-flex h-11 items-center justify-center gap-2 rounded-md border border-gray-300 bg-transparent px-8 text-sm font-medium whitespace-nowrap text-black/80 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0'
								href={generateWhatsAppLink({ message: messages.lost })}
								rel='noopener'
								target='_blank'
							>
								<Phone className='size-5' />
								Fale conosco
							</a>
						</div>
					</div>
				</div>
			</div>
			<footer className='border-t border-gray-300'>
				<div className='container mx-auto px-4'>
					<div className='flex flex-col items-center justify-between gap-4 py-8 md:flex-row'>
						<SusepNumber />
					</div>
				</div>
			</footer>
		</section>
	)
}
