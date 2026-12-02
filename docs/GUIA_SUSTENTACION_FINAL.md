# Guía de sustentación final — LabUniversitario

Duración objetivo: **14 minutos**. La exposición separa primero el negocio y luego el sistema. Cada integrante participa al menos una vez.

## Distribución sugerida

| Tiempo | Responsable | Evidencia y mensaje principal |
|---|---|---|
| 0:00–0:30 | Roger Steven Brayan Terrazas Tello | Presentar al equipo, el caso universitario y el nombre LabUniversitario. |
| 0:30–1:30 | Diego Antonio Huamani Mizare | Explicar el problema: reservas e incidencias dispersas entre mensajes, correos y hojas de cálculo; consecuencia: cruces, demoras y falta de trazabilidad. |
| 1:30–2:30 | Diego Antonio Huamani Mizare | Explicar la solución, los usuarios y el alcance real del MVP. |
| 2:30–3:30 | Diego Antonio Huamani Mizare | Resumir tres requisitos clave: autenticación, reserva sin superposición y registro de incidencias. |
| 3:30–5:00 | Roger Steven Brayan Terrazas Tello | Mostrar la arquitectura Angular → API REST Spring Boot → JPA → PostgreSQL y recorrer una solicitud completa. |
| 5:00–8:30 | Franklin Christiam Mechan | Recorrer en GitHub una entidad, repositorio, servicio y controlador; explicar un endpoint completo, validación y manejo de errores; ejecutar un caso correcto y uno inválido en Postman. |
| 8:30–11:00 | Roger Steven Brayan Terrazas Tello | Mostrar componentes, rutas, modelos, servicio HttpClient, validaciones de formulario y presentación de errores del backend. |
| 11:00–12:30 | Diego Antonio Huamani Mizare | Realizar la demostración en vivo: iniciar sesión, consultar datos reales, registrar una acción y provocar un error controlado. |
| 12:30–14:00 | Franklin Christiam Mechan | Contrastar resultados con el objetivo, explicar limitaciones y proponer mejoras. |

## Diagrama para explicar en pantalla

```text
Usuario
  │ acción en la interfaz
  ▼
Componente Angular → servicio HttpClient → /api/v1
  ▼
Controller → Service (reglas y transacción) → Repository JPA
  ▼
PostgreSQL de Render
  │ JSON o error uniforme
  └──────────────────────────────► Angular actualiza la vista
```

## Demostración mínima obligatoria

1. Abrir [la aplicación publicada](https://labuniversitario-steven-upn.onrender.com).
2. Iniciar sesión con `solicitante@lab.edu.pe` y `Clave123!`.
3. Mostrar que laboratorios, reservas e incidencias provienen de la API.
4. Registrar una reserva o incidencia y confirmar el resultado devuelto por el backend.
5. Provocar un error controlado, por ejemplo credenciales inválidas o una reserva con datos no válidos, y explicar el mensaje mostrado al usuario.
6. Abrir [el repositorio](https://github.com/steventerrazastello-ops/labuniversitario-backend) y enseñar el código real, no capturas.

## Máximo de cuatro diapositivas para la parte de negocio

1. Portada y equipo.
2. Problema, contexto y consecuencia.
3. Solución, usuarios y alcance.
4. Requisitos clave y valor obtenido.

La arquitectura, el código, Postman y la demostración deben mostrarse directamente desde el repositorio y el sistema en ejecución.

## Cierre recomendado

- **Resultado:** existe un MVP integrado y publicado que permite autenticación, consulta de laboratorios, reservas e incidencias con datos persistentes.
- **Valor:** centraliza información y hace trazable el flujo principal del solicitante.
- **Limitaciones:** no se ha medido disponibilidad mensual ni carga concurrente; faltan completar flujos administrativos, migraciones versionadas, respaldo probado y monitoreo.
- **Mejoras:** ampliar pruebas por rol, incorporar Flyway o Liquibase, automatizar CI/CD y establecer métricas de uso.

## Verificación antes de entregar

- [ ] El video dura entre 10 y 15 minutos.
- [ ] Los tres integrantes hablan al menos una vez.
- [ ] El texto y el código se leen con claridad.
- [ ] El repositorio se abre sin solicitar permisos.
- [ ] El video se abre en una ventana de incógnito.
- [ ] Se entregan el informe PDF, la URL del repositorio y la URL del video.
- [ ] Cada integrante realizó al menos un aporte real y verificable en Git.
