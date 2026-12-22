import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskSignalFormDialog } from './task-signal-form-dialog';

describe('TaskSignalFormDialog', () => {
  let component: TaskSignalFormDialog;
  let fixture: ComponentFixture<TaskSignalFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskSignalFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskSignalFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
