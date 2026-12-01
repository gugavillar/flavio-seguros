import { PageContainer } from '@/components/core'

import { Form } from './Form'

export const FormCareer = () => {
	return (
		<PageContainer>
			<div className='mb-16 text-center'>
				<h2 className='font-title mb-4 text-3xl font-bold text-black/80 md:text-4xl'>Envie seu currículo</h2>
				<p className='mx-auto max-w-2xl text-gray-500'>
					Preencha o formulário abaixo e anexe seu currículo em PDF. Entraremos em contato quando surgir uma
					oportunidade compatível com seu perfil.
				</p>
			</div>
			<Form />
		</PageContainer>
	)
}
