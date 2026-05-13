import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiRatioComponent } from './ui-ratio.component';

describe('UiRatioComponent', () => {
  let component: UiRatioComponent;
  let fixture: ComponentFixture<UiRatioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiRatioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiRatioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
