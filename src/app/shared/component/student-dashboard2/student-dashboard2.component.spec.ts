import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentDashboard2Component } from './student-dashboard2.component';

describe('StudentDashboard2Component', () => {
  let component: StudentDashboard2Component;
  let fixture: ComponentFixture<StudentDashboard2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentDashboard2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentDashboard2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
