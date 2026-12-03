import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaHabitos } from './lista-habitos';

describe('ListaHabitos', () => {
  let component: ListaHabitos;
  let fixture: ComponentFixture<ListaHabitos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()],
      imports: [ListaHabitos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaHabitos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
