import { createClient } from '@prismicio/client'
import { createServerFn } from '@tanstack/react-start'
import z from 'zod'

import { TEN_SECONDS } from '@/constants'

type Method = 'getByUID' | 'getAllByType'

type Data = {
	method: Method
	args: Array<string>
}

const CACHE_TTL = 5 * 60 * 1000
const cache = new Map<string, { expiresAt: number; value: Promise<ReturnType<typeof JSON.parse>> }>()

export const getPageData = createServerFn()
	.validator((data: Data) => {
		return z
			.object({
				args: z.array(z.string()),
				method: z.enum(['getByUID', 'getAllByType']),
			})
			.parse(data)
	})
	.handler(async ({ data }) => {
		const { args, method } = data
		const key = JSON.stringify([method, args])
		const hit = cache.get(key)

		if (hit && hit.expiresAt > Date.now()) return hit.value

		const client = createClient(process.env.PRISMIC_ENDPOINT as string, {
			accessToken: process.env.PRISMIC_ACCESS_TOKEN,
			fetchOptions: {
				signal: AbortSignal.timeout(TEN_SECONDS),
			},
		})

		const request = method === 'getByUID' ? client.getByUID(args[0], args[1]) : client.getAllByType(args[0])
		const value = request.then((result) => JSON.parse(JSON.stringify(result)))

		// os args vêm do cliente, então o tamanho do cache é limitado
		if (cache.size >= 100) cache.clear()
		cache.set(key, { expiresAt: Date.now() + CACHE_TTL, value })
		value.catch(() => cache.delete(key))

		return value
	})
