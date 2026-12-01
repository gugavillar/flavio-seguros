import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/core'

type AccordionContentTextProps = {
	faqs: Array<{
		'faq-question': string
		'faq-answer': string
	}>
}

export const AccordionContentText = ({ faqs }: AccordionContentTextProps) => {
	return (
		<Accordion className='space-y-4' collapsible type='single'>
			{faqs.map((faq, index) => (
				<AccordionItem
					className='data-[state=open]:shadow-card rounded-xl border border-gray-300 bg-white px-6 transition-shadow'
					key={faq['faq-question']}
					value={`item-${index}`}
				>
					<AccordionTrigger className='hover:text-primary data-[state=open]:text-primary cursor-pointer py-6 text-left font-semibold text-black/80 hover:no-underline'>
						{faq['faq-question']}
					</AccordionTrigger>
					<AccordionContent className='pb-6 text-left leading-relaxed text-gray-500'>
						{faq['faq-answer']}
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}
