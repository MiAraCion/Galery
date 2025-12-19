import { TestBed } from '@angular/core/testing';

import { PeticionesConfig } from './peticiones-config';

describe('PeticionesConfig', () => {
  let service: PeticionesConfig;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PeticionesConfig);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
