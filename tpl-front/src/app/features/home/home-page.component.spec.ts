import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  it('affiche le message d’accueil', async () => {
    await render(HomePageComponent);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Hello world');
  });
});
