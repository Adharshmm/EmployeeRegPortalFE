import { TestBed } from '@angular/core/testing';

import { EmployeeWorklogService } from './employee-worklog.service';

describe('EmployeeWorklogService', () => {
  let service: EmployeeWorklogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeWorklogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
