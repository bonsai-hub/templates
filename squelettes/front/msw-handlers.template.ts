import { HttpResponse, http } from 'msw';
import type { __Entite__Dto } from '../app/features/__entite__/__entite__.api-model';

export const __entite__Handlers = [
  http.get('/api/__entites__', () =>
    HttpResponse.json<__Entite__Dto[]>([{ id: '1', name: 'Exemple' }]),
  ),
];
