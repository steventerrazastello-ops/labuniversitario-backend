import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let client: HttpClient;
  let http: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    client = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
  });

  afterEach(() => {
    http.verify();
    sessionStorage.clear();
  });

  it('agrega el JWT a las solicitudes protegidas', () => {
    auth.login({ email: 'solicitante@lab.edu.pe', password: 'Clave123!' }).subscribe();
    http.expectOne('http://localhost:8080/api/v1/auth/login').flush({
      accessToken: 'jwt-real',
      tokenType: 'Bearer',
      expiresAt: '2099-12-31T23:59:59Z',
      usuarioId: 1,
      nombres: 'Ana Solicitante',
      email: 'solicitante@lab.edu.pe',
      rol: 'SOLICITANTE',
    });

    client.get('/recurso-protegido').subscribe();
    const protectedRequest = http.expectOne('/recurso-protegido');
    expect(protectedRequest.request.headers.get('Authorization')).toBe('Bearer jwt-real');
    protectedRequest.flush({ ok: true });
  });
});
