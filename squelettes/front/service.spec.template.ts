import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { __Entite__ApiService } from './__entite__.api.service';

describe('__Entite__ApiService', () => {
  let service: __Entite__ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(__Entite__ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('appelle la liste de la ressource', () => {
    let received: unknown;
    service.list().subscribe((value) => (received = value));

    http.expectOne('/api/__entites__').flush([]);

    expect(received).toEqual([]);
  });
});
