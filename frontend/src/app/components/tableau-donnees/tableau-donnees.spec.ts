import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableauDonnees } from './tableau-donnees';

describe('TableauDonnees', () => {
  let component: TableauDonnees;
  let fixture: ComponentFixture<TableauDonnees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableauDonnees],
    }).compileComponents();

    fixture = TestBed.createComponent(TableauDonnees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
