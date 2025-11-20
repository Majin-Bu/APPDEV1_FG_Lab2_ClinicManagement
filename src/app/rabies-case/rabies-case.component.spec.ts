import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RabiesCaseComponent } from './rabies-case.component';

describe('RabiesCaseComponent', () => {
  let component: RabiesCaseComponent;
  let fixture: ComponentFixture<RabiesCaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RabiesCaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RabiesCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
