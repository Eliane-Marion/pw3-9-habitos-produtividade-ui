import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { HabitoService } from './habito-service';

describe('HabitoService', () => {
  let service: HabitoService;

  beforeEach(() => {
    TestBed.configureTestingModule({providers: [provideHttpClient(), provideHttpClientTesting()],});
    service = TestBed.inject(HabitoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
