# Frontend integrado de LabUniversitario

Aplicación Angular que consume la API REST real de LabUniversitario. Incluye autenticación JWT, panel de laboratorios, registro de reservas, reporte de incidencias, estado compartido y tratamiento visible de errores.

## Inicio rápido

1. Desde la raíz del repositorio, inicia el backend con `mvn spring-boot:run`.
2. En otra terminal, ingresa a `frontend` e instala las dependencias con `pnpm install`.
3. Dentro de `frontend`, inicia Angular con `pnpm start`.
4. Abre `http://localhost:4200` e ingresa con `solicitante@lab.edu.pe` / `Clave123!`.

La URL de desarrollo de la API está definida en `src/environments/environment.ts` como `http://localhost:8080/api/v1`.

## Qué está integrado

| Pantalla | Servicio Angular | API consumida |
|---|---|---|
| Inicio de sesión | `AuthService` | `POST /auth/login` |
| Panel principal | `LaboratorioService`, `ReservaService`, `IncidenciaService` | `GET /laboratorios`, `GET /reservas/mias`, `GET /incidencias/mias` |
| Nueva reserva | `LaboratorioService`, `ReservaService` | `GET /laboratorios/{id}/disponibilidad`, `POST /reservas` |
| Incidencias | `IncidenciaService` | `GET /incidencias/mias`, `POST /incidencias` |

No se usan arreglos quemados en los componentes. Los datos de negocio llegan por `HttpClient` y el estado compartido se mantiene mediante Angular Signals en `AppStateService`.

## Verificación

```powershell
pnpm test:ci
```

Resultado verificado: **3 archivos de prueba y 5 pruebas aprobadas**.

Con backend y frontend activos:

```powershell
pnpm e2e:integrated
```

Con Angular activo y el backend detenido:

```powershell
pnpm e2e:backend-down
```

Las pruebas funcionales usan Google Chrome instalado en Windows. Los resultados y capturas están en `evidencias/`.

## Documentación

- `docs/INTEGRACION_SEMANA_6.md` — arquitectura de integración, estado y pruebas.
- `docs/INCIDENCIAS_SEMANA_6.md` — problemas encontrados y correcciones.
- `evidencias/resultado-flujo-integrado.json` — respuestas HTTP observadas.
- `evidencias/resultado-backend-no-disponible.json` — validación del caso de caída.

## Alcance

Este frontend cubre el flujo académico de la Semana 6. No incluye despliegue productivo, renovación automática del JWT ni administración avanzada por rol.
