export interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

export interface ApiResponse<T> {
  status: number
  contentType: string | null
  body: T
}

export class TodoApi {
  private readonly baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async getTodo(id: number): Promise<ApiResponse<Todo>> {
    const response = await fetch(`${this.baseUrl}/todos/${id}`)
    const body = (await response.json()) as Todo
    return {
      status: response.status,
      contentType: response.headers.get('content-type'),
      body,
    }
  }
}
