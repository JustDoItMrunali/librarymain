import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewIssued } from './view-issued';

describe('ViewIssued', () => {
  let component: ViewIssued;
  let fixture: ComponentFixture<ViewIssued>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewIssued],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewIssued);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
