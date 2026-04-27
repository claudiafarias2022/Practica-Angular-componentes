import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePrincipal } from './home-principal';

describe('HomePrincipal', () => {
  let component: HomePrincipal;
  let fixture: ComponentFixture<HomePrincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePrincipal],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePrincipal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
