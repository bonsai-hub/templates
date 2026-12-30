import { render, screen } from '@testing-library/angular';
import { describe, expect, it } from 'vitest';
import { __Entite__CardComponent } from './__entite__-card.component';

describe('__Entite__CardComponent', () => {
  it('affiche le libellé de l\'élément', async () => {
    await render(__Entite__CardComponent, {
      inputs: { item: { id: '1', label: 'Exemple' } },
    });

    expect(screen.getByRole('button', { name: 'Exemple' })).toBeTruthy();
  });
});
