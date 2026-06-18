import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgrxTest } from './ngrx-test';

describe('NgrxTest', () => {
  let component: NgrxTest;
  let fixture: ComponentFixture<NgrxTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgrxTest],
    }).compileComponents();

    fixture = TestBed.createComponent(NgrxTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
