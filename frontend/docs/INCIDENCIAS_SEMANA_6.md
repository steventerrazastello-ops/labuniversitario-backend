# Incidencias y acciones correctivas — Semana 6

Las incidencias se registraron durante la integración, no después. Cada corrección se volvió a verificar con pruebas automatizadas o con el flujo funcional correspondiente.

| Incidencia | Causa raíz | Acción correctiva | Verificación |
|---|---|---|---|
| El navegador bloqueaba solicitudes desde `127.0.0.1:4200`. | La política CORS del backend autorizaba `http://localhost:4200`; un origen distinto también es distinto para CORS. | Se unificó la ejecución y las pruebas en `http://localhost:4200`. | Login y consultas reales respondieron 200/201. |
| El formulario de reserva podía iniciar sin laboratorio seleccionado. | El catálogo ya estaba en el estado antes de que el componente se inicializara, por lo que no se ejecutaba la selección prevista para la carga remota. | En `ngOnInit` se selecciona el primer laboratorio disponible cuando el estado ya tiene datos. | Se consultó disponibilidad y se creó una reserva de extremo a extremo. |
| Una caída del backend mostraba `Failed to fetch`. | Angular representa los fallos de red con `HttpErrorResponse.status === 0`; el detalle técnico del navegador se evaluaba antes que el caso de red. | `apiErrorMessage` prioriza `status === 0` y devuelve un mensaje comprensible en español. | Prueba unitaria y escenario `backend-no-disponible` aprobados. |
| La cabecera indicaba conexión aun cuando la carga había fallado. | La insignia era visualmente fija y no dependía del estado HTTP. | `AppShellComponent` consume `AppStateService.error` para mostrar **Backend sin respuesta**. | Captura `05-backend-no-disponible-final.png`. |
| La tarjeta de conexión del panel seguía verde ante un fallo. | El contenido de la tarjeta estaba codificado como estado exitoso. | La tarjeta deriva icono, título y ayuda de `state.error()`. | Captura final revisada visualmente. |
| Playwright no encontraba el navegador esperado. | El entorno no disponía del ejecutable descargado por Playwright. | Los scripts usan el Google Chrome instalado y Playwright quedó declarado como dependencia de desarrollo. | Ambos scripts funcionales se ejecutaron correctamente. |
| Un selector de navegación coincidía con más de un elemento. | El texto parcial identificaba enlaces distintos en modo estricto. | Se cambiaron los selectores a nombre y coincidencia exactos. | Flujo integrado completo aprobado. |

## Resultado

No quedan fallos funcionales conocidos dentro del alcance académico. La limitación consciente es que la detección de conexión se basa en el resultado de las consultas del panel; no se implementó un servicio de monitoreo independiente porque excede la actividad.
