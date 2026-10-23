import { TestBed } from '@angular/core/testing';

import { WorklogFormService } from './worklog-form.service';

describe('WorklogFormService', () => {
  let service: WorklogFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorklogFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
