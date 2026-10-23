import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { vicePresidentGuard } from './vice-president.guard';

describe('vicePresidentGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => vicePresidentGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
