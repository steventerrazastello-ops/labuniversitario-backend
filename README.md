# LabUniversitario

Sistema web distribuido para gestionar laboratorios, reservas e incidencias. El backend implementa autenticación JWT, autorización por roles, persistencia JPA, validaciones y errores uniformes; la carpeta `frontend/` contiene la aplicación Angular que consume la API REST.

## Aplicación publicada

- Sistema integrado: [https://labuniversitario-steven-upn.onrender.com](https://labuniversitario-steven-upn.onrender.com)
- Repositorio: [https://github.com/steventerrazastello-ops/labuniversitario-backend](https://github.com/steventerrazastello-ops/labuniversitario-backend)
- Usuario de demostración: `solicitante@lab.edu.pe`
- Contraseña de demostración: `Clave123!`

El plan gratuito de Render puede tardar alrededor de un minuto en iniciar después de un periodo de inactividad. Las credenciales publicadas corresponden únicamente a datos académicos ficticios.

## Estructura del repositorio

| Ruta | Contenido |
|---|---|
| `src/`, `pom.xml` | Backend Java 21 y Spring Boot ubicado en la raíz. |
| `frontend/` | Frontend Angular, pruebas funcionales y capturas. |
| `docs/` | Documentación y evidencias del backend. |
| `postman/` | Colección y entorno para probar la API. |
| `Dockerfile`, `render.yaml` | Compilación y despliegue integrado en Render. |

El backend y el frontend están separados por responsabilidad: la raíz contiene el backend y `frontend/` contiene la aplicación Angular. En producción, el proceso Docker compila ambos y sirve Angular desde Spring Boot bajo un mismo origen HTTPS.

## Inicio rápido

1. Instalar **Java 21** y **Maven 3.9+**.
2. Ejecutar `mvn spring-boot:run` desde la raíz del repositorio.
3. Importar en Postman los archivos de `postman/`.
4. Consultar `http://localhost:8080/api/v1/laboratorios` con un token JWT.

El perfil predeterminado es `local`: usa H2 en memoria y carga datos de demostración.

Para ejecutar la interfaz en otra terminal:

```powershell
cd frontend
pnpm install
pnpm start
```

Luego, abrir `http://localhost:4200`.

## Usuarios locales

| Rol | Correo | Contraseña |
|---|---|---|
| Solicitante | `solicitante@lab.edu.pe` | `Clave123!` |
| Coordinador | `coordinador@lab.edu.pe` | `Clave123!` |
| Técnico | `tecnico@lab.edu.pe` | `Clave123!` |
| Administrador | `admin@lab.edu.pe` | `Clave123!` |

Estas credenciales son exclusivamente académicas y no deben usarse en producción.

## Arquitectura implementada

| Capa | Responsabilidad | Paquetes principales |
|---|---|---|
| Controller | Recibe HTTP, valida DTO y devuelve códigos REST | `controller` |
| DTO | Define contratos de entrada y salida | `dto` |
| Service | Aplica reglas de negocio y transacciones | `service` |
| Repository | Ejecuta consultas JPA/JPQL parametrizadas | `repository` |
| Entity | Modela tablas y relaciones persistentes | `domain` |
| Security | JWT, BCrypt, CORS y autorización por rol | `config`, `exception` |

Los controladores no exponen entidades JPA: toda comunicación se realiza mediante DTO.

## Arquitectura de producción

```text
Navegador
   │ HTTPS / JSON
   ▼
Angular 22 servido por Spring Boot
   │ /api/v1
   ▼
Controller → Service → Repository JPA → PostgreSQL de Render
```

La publicación usa un único servicio Docker para reducir configuración de CORS y mantener sincronizadas la interfaz y la API. Render inyecta la conexión PostgreSQL y el secreto JWT mediante variables de entorno; las credenciales no se almacenan en Git.

## Persistencia

### Perfil local

```properties
spring.profiles.active=local
spring.datasource.url=jdbc:h2:mem:labuniversitario;MODE=MSSQLServer
```

JPA/Hibernate crea el esquema en memoria al iniciar. La consola H2 está disponible en `/h2-console` durante el desarrollo local.

### Perfil SQL Server

El perfil `sqlserver` está preparado, pero requiere una instancia accesible y credenciales reales:

```powershell
$env:SPRING_PROFILES_ACTIVE = "sqlserver"
$env:DB_URL = "jdbc:sqlserver://localhost:1433;databaseName=LabUniversitario;encrypt=true;trustServerCertificate=true"
$env:DB_USERNAME = "usuario"
$env:DB_PASSWORD = "secreto"
$env:JWT_SECRET = "secreto-base64-de-32-bytes-o-mas"
mvn spring-boot:run
```

En este entorno académico la evidencia se ejecutó con H2. No se afirma una conexión SQL Server que no haya sido verificada.

### Perfil de producción

El perfil `production` utiliza PostgreSQL administrado por Render. `ProductionDataSourceConfig` transforma `DATABASE_URL` en una configuración JDBC válida y JPA/Hibernate conserva la misma capa Repository usada en los perfiles local y SQL Server.

Variables principales de producción:

- `SPRING_PROFILES_ACTIVE=production`
- `DATABASE_URL` — provista por Render PostgreSQL.
- `JWT_SECRET` — generado y almacenado por Render.
- `JWT_EXPIRATION_MINUTES` — duración del token.

## Pruebas

### Integración automatizada

```powershell
mvn test
```

Resultado verificado: **5 pruebas, 0 fallos, 0 errores y 0 omitidas**.

### Postman/Newman

```powershell
npx --yes newman@6.2.1 run postman/LabUniversitario.postman_collection.json `
  -e postman/LabUniversitario.local.postman_environment.json
```

Resultado verificado: **22 solicitudes y 22 aserciones, sin fallos**. El reporte sanitizado está en `docs/evidencias/newman-report.json` y el resumen legible en `docs/evidencias/newman-resumen.md`. Los JWT generados durante la ejecución fueron reemplazados antes de publicar la evidencia.

## Documentación

- `docs/ENDPOINTS.md` — métodos, rutas, permisos, entradas y respuestas.
- `docs/GUIA_SUSTENTACION_FINAL.md` — guion de 14 minutos alineado con la rúbrica final.
- `postman/LabUniversitario.postman_collection.json` — colección ejecutable.
- `docs/evidencias/` — resultados de pruebas.

## Repositorio remoto

[https://github.com/steventerrazastello-ops/labuniversitario-backend](https://github.com/steventerrazastello-ops/labuniversitario-backend)

Ruta local del proyecto: `LabUniversitario/backend`.
