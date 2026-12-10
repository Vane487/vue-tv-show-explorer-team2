export class HttpError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`Помилка запиту: ${status}`)
    this.name = 'HttpError'
    this.status = status
  }
}

export function isHttpError(error: unknown, status?: number): error is HttpError {
  return error instanceof HttpError && (status === undefined || error.status === status)
}

export async function getJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)

  if (!response.ok) {
    throw new HttpError(response.status)
  }

  return response.json() as Promise<T>
}
