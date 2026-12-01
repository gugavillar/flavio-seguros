import { ClientOnly, createFileRoute, Outlet } from '@tanstack/react-router'

import { Footer, Navbar, ScriptChat } from '@/components/public'

export const Route = createFileRoute('/(public)/_layout')({
	component: PublicLayoutComponent,
})

function PublicLayoutComponent() {
	return (
		<>
			<Navbar />
			<main>
				<Outlet />
			</main>
			<Footer />
			<ClientOnly>
				<ScriptChat />
			</ClientOnly>
		</>
	)
}
