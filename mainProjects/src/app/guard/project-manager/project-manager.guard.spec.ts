import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { projectManagerGuard } from './project-manager.guard';

describe('projectManagerGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => projectManagerGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
