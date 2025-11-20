import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyServiceRecordComponent } from './daily-service-record.component';

describe('DailyServiceRecordComponent', () => {
  let component: DailyServiceRecordComponent;
  let fixture: ComponentFixture<DailyServiceRecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyServiceRecordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyServiceRecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
