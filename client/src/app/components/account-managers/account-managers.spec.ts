import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountManagersComponent } from './account-managers';

describe('AccountManagers', () => {
  let component: AccountManagersComponent;
  let fixture: ComponentFixture<AccountManagersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountManagersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountManagersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
