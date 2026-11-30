# Integración Angular y pruebas funcionales

La interfaz quedó conectada a la API REST real: las pantallas consultan y modifican datos del backend, conservan el estado necesario durante la navegación y muestran respuestas comprensibles tanto en el camino feliz como ante fallos.

## 1. Flujo de integración

```text
Usuario
  │
  ▼
Componentes Angular + formularios reactivos
  │
  ▼
AppStateService (Signals) ── Servicios HttpClient
                              │
                              ▼
                    Interceptor Bearer JWT
                              │ JSON / HTTPS-HTTP local
                              ▼
                 API Spring Boot /api/v1
                              │
                              ▼
                        JPA + H2 local
```

Los componentes no conocen detalles de transporte. Cada servicio encapsula sus rutas HTTP y devuelve observables tipados. El interceptor agrega `Authorization: Bearer <token>` excepto en el login.

## 2. Consumo de la API desde Angular

| Acción de usuario | Método y ruta | Uso de la respuesta |
|---|---|---|
| Iniciar sesión | `POST /api/v1/auth/login` | Guarda la sesión y habilita rutas protegidas. |
| Abrir el panel | `GET /laboratorios`, `/reservas/mias`, `/incidencias/mias` | Alimenta indicadores, tabla y próximas reservas. |
| Verificar horario | `GET /laboratorios/{id}/disponibilidad` | Habilita o impide el envío de la reserva. |
| Enviar reserva | `POST /reservas` | Muestra el código creado y actualiza el estado local. |
| Abrir incidencias | `GET /incidencias/mias` | Presenta los reportes reales del usuario. |
| Reportar incidencia | `POST /incidencias` | Agrega la incidencia confirmada por el servidor. |

Todos los contratos están definidos en `src/app/core/models/api.models.ts`. La URL base se centraliza en `src/environments/environment.ts`.

## 3. Manejo de datos y estados

| Estado | Mecanismo | Motivo |
|---|---|---|
| Sesión y JWT | Signal privado + `sessionStorage` | Conserva la sesión al recargar la pestaña sin persistirla indefinidamente. |
| Laboratorios, reservas e incidencias | Signals privados expuestos como solo lectura | Evita que los componentes muten colecciones compartidas. |
| Carga y error | Signals `loading` y `error` | Deshabilita acciones y presenta retroalimentación visible. |
| Formularios | Reactive Forms | Centraliza validación y evita enviar datos incompletos. |
| Datos derivados | `computed()` | Calcula reservas activas e incidencias abiertas sin duplicar información. |

`AppStateService.loadDashboard()` ejecuta las tres consultas mediante `forkJoin`. Solo actualiza el estado cuando el conjunto termina correctamente; en caso de error conserva una respuesta consistente y permite reintentar.

## 4. Pruebas funcionales ejecutadas

### 4.1 Pruebas unitarias

Comando: `pnpm test:ci`.

Resultado final: **3 archivos aprobados, 5 pruebas aprobadas**. Se verificó persistencia/limpieza de sesión, agregado del JWT por el interceptor y traducción de errores HTTP o de red.

### 4.2 Flujo frontend-backend

El script `e2e/flujo-integrado.cjs` controló Chrome y observó llamadas reales, sin interceptar ni simular la API.

| Caso | Resultado visible | Respuesta comprobada |
|---|---|---|
| Contraseña incorrecta | Mensaje de credenciales inválidas | `POST /auth/login` → 401 |
| Login correcto | Redirección al panel | `POST /auth/login` → 200 |
| Carga del panel | Tres laboratorios del backend | Tres consultas GET → 200 |
| Consulta de disponibilidad | Horario disponible | GET disponibilidad → 200 |
| Registro de reserva | Confirmación con código | `POST /reservas` → 201 |
| Registro de incidencia | Confirmación y nuevo elemento | `POST /incidencias` → 201 |

El detalle verificable está en `evidencias/resultado-flujo-integrado.json` y no contiene secretos.

### 4.3 Backend no disponible

Con el frontend activo y el backend detenido se ejecutó `e2e/backend-no-disponible.cjs`. La prueba aprobó al encontrar:

- indicador rojo **Backend sin respuesta**;
- mensaje en español, sin exponer `Failed to fetch`;
- enlace **Reintentar**;
- estructura de la interfaz conservada.

El resultado está en `evidencias/resultado-backend-no-disponible.json`.

## 5. Evidencias

| Archivo | Evidencia |
|---|---|
| `01-login-error.png` | Respuesta comprensible ante credenciales incorrectas. |
| `02-panel-integrado.png` | Panel alimentado por laboratorios reales. |
| `03-reserva-registrada.png` | Reserva creada desde Angular. |
| `04-incidencia-registrada.png` | Incidencia creada y listada. |
| `05-backend-no-disponible-final.png` | Tratamiento funcional de caída del backend. |

## 6. Criterios cumplidos

- [x] Cada pantalla usa datos del backend.
- [x] Los componentes consumen servicios Angular tipados.
- [x] El estado se gestiona con Signals, formularios reactivos y `sessionStorage`.
- [x] El flujo completo fue probado con respuestas HTTP reales.
- [x] Se probó el caso de backend no disponible.
- [x] Las incidencias técnicas y sus correcciones fueron registradas.
- [x] Se generaron capturas del sistema integrado.
