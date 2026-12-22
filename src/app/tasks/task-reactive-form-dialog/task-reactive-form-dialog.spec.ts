import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskReactiveFormDialog } from './task-reactive-form-dialog';

describe('TaskReactiveFormDialog', () => {
  let component: TaskReactiveFormDialog;
  let fixture: ComponentFixture<TaskReactiveFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskReactiveFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskReactiveFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
