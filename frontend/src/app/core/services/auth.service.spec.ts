import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [AuthService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.clear();
  });

  it('guarda la sesión cuando el backend autentica al usuario', () => {
    service.login({ email: 'solicitante@lab.edu.pe', password: 'Clave123!' }).subscribe();

    const request = http.expectOne('http://localhost:8080/api/v1/auth/login');
    expect(request.request.method).toBe('POST');
    request.flush({
      accessToken: 'jwt-prueba',
      tokenType: 'Bearer',
      expiresAt: '2099-12-31T23:59:59Z',
      usuarioId: 1,
      nombres: 'Ana Solicitante',
      email: 'solicitante@lab.edu.pe',
      rol: 'SOLICITANTE',
    });

    expect(service.authenticated()).toBe(true);
    expect(service.accessToken()).toBe('jwt-prueba');
    expect(sessionStorage.getItem('labuniversitario.session')).toContain('Ana Solicitante');
  });

  it('elimina token y datos personales al cerrar sesión', () => {
    sessionStorage.setItem('labuniversitario.session', '{"accessToken":"token"}');
    service.logout();
    expect(service.authenticated()).toBe(false);
    expect(sessionStorage.getItem('labuniversitario.session')).toBeNull();
  });
});
