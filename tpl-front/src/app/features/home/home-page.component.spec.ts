import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { provideBonsaiI18n } from '@bonsai-hub/design-system';
import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  it('affiche le nom du front dans le titre de la page', async () => {
    await render(HomePageComponent, { providers: [provideBonsaiI18n('fr')] });

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('__NOM__');
  });
});
