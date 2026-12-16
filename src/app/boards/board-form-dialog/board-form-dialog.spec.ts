import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardFormDialog } from './board-form-dialog';

describe('BoardFormDialog', () => {
  let component: BoardFormDialog;
  let fixture: ComponentFixture<BoardFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardFormDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardFormDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
