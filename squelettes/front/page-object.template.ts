import type { Locator, Page } from '@playwright/test';

export class __Entite__Page {
  readonly heading: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/__entites__');
  }
}
