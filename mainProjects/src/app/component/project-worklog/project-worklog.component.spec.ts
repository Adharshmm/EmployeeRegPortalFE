import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectWorklogComponent } from './project-worklog.component';

describe('ProjectWorklogComponent', () => {
  let component: ProjectWorklogComponent;
  let fixture: ComponentFixture<ProjectWorklogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectWorklogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectWorklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
