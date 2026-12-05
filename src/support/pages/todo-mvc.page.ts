import type { Locator, Page } from 'playwright'

export class TodoMvcPage {
  private readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async open(baseUrl: string): Promise<void> {
    await this.page.goto(baseUrl)
  }

  async addTodo(title: string): Promise<void> {
    const input = this.page.getByPlaceholder('What needs to be done?')
    await input.fill(title)
    await input.press('Enter')
  }

  async completeTodo(title: string): Promise<void> {
    await this.item(title).getByRole('checkbox').check()
  }

  async todoTitle(title: string): Promise<string> {
    const item = this.item(title)
    await item.waitFor({ state: 'visible' })
    return (await item.getByTestId('todo-title').textContent())?.trim() ?? ''
  }

  async isCompleted(title: string): Promise<boolean> {
    return this.item(title).getByRole('checkbox').isChecked()
  }

  private item(title: string): Locator {
    return this.page.getByTestId('todo-item').filter({ hasText: title })
  }
}
