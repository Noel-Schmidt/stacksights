import { lookup } from 'node:dns/promises'

export async function resolveIp(hostname: string): Promise<string | undefined> {
  try {
    const { address } = await lookup(hostname)

    return address
  } catch {
    return undefined
  }
}
