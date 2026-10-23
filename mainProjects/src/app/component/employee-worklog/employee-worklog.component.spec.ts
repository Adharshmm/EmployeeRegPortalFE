import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeWorklogComponent } from './employee-worklog.component';

describe('EmployeeWorklogComponent', () => {
  let component: EmployeeWorklogComponent;
  let fixture: ComponentFixture<EmployeeWorklogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeWorklogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeWorklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
