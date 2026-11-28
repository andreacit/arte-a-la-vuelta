# Arte a la Vuelta

Aplicación web académica para descubrir talleres de artes plásticas, artesanías y oficios en Guadalajara y San Pedro Tlaquepaque. La oferta se anuncia en distintas redes sociales, portales y medios locales. El proyecto centraliza una selección de convocatorias en un catálogo para que las personas puedan comparar actividades, sedes, horarios y requisitos.

**Autora:** Andrea Citlalli Andrade Rico. Planeación, desarrollo frontend y backend, pruebas y documentación.
**Materia:** Desarrollo de aplicaciones web en la nube y móviles · Mtro. Zeus Cobián · 2026B.

## Funcionalidades

| Pantalla | Qué permite hacer |
| --- | --- |
| Inicio | Conocer el proyecto y abrir el catálogo. |
| Catálogo | Ver talleres y filtrar por municipio, disciplina y tipo de organizador. |
| Detalle del taller | Consultar sede, materiales, costo publicado y sesiones disponibles. |
| Preinscripción | Elegir una sesión y enviar nombre y correo sin crear una cuenta. |
| Comprobante | Consultar el folio, el estado y las indicaciones para acudir a la sede. |
| Panel del organizador | Acceder con una clave, buscar un folio y confirmar la inscripción presencial. |

Los talleres se basan en carteles publicados. Las fechas y los cupos de las sesiones son de demostración. El folio acredita que la solicitud fue recibida. La app simula la validación presencial y actualiza el cupo al confirmar la inscripción. Si el taller tiene costo, el pago corresponde al trámite en la sede.

## Tecnologías

- **Frontend:** React, React Router, Vite, JavaScript y CSS.
- **Backend:** Node.js y Express.
- **Persistencia:** PostgreSQL con el cliente `pg`.
- **Correo:** Nodemailer con SMTP. Gmail se utilizó para comprobar la entrega a una bandeja de prueba.
- **Control de versiones:** Git y GitHub, con ramas secundarias por avance y pull requests.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `frontend/src/pages/` | Pantallas del catálogo y del flujo de inscripción. |
| `frontend/src/components/` | Componentes reutilizables de React. |
| `frontend/src/services/` | Consultas a la API desde el navegador. |
| `frontend/src/assets/` y `frontend/public/talleres/` | Ilustraciones de la aplicación y fotos del catálogo. |
| `backend/src/app.js` y `backend/src/routes/` | API y rutas de preinscripción y confirmación. |
| `backend/src/data/talleres.js` | Datos de talleres y sesiones de ejemplo. |
| `backend/src/services/` | Consulta de cupos y envío del comprobante. |
| `backend/db/schema.sql` | Esquema e índice de PostgreSQL. |

## Instalación y ejecución local

Necesitas Git, Node.js 20.19 o posterior, npm y una base PostgreSQL para probar la preinscripción y el panel.

```bash
git clone https://github.com/andreacit/arte-a-la-vuelta.git
cd arte-a-la-vuelta
npm ci
cp backend/.env.example backend/.env
```

1. En `backend/.env`, asigna a `DATABASE_URL` la cadena de conexión de tu base y define `ORGANIZADOR_CLAVE` para habilitar el panel.
2. Ejecuta `backend/db/schema.sql` en esa base. Puedes usar el editor SQL de tu proveedor o `psql --dbname="TU_CADENA_DE_CONEXIÓN" --file=backend/db/schema.sql`.
3. Desde la raíz, inicia la API con `npm run dev:api`. En otra terminal, inicia React con `npm run dev:web`.
4. Abre la dirección que imprime Vite. En desarrollo, las peticiones a `/api` se redirigen a Express en el puerto 3001.

Usa `npm run build` para compilar React. Ese comando genera `frontend/dist`. En Vercel, el frontend y la API se publican bajo el mismo dominio.

## Cómo probar el correo y el cupo

- Configura `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` y `SMTP_FROM` en el entorno del backend. Para Gmail, la prueba usó `smtp.gmail.com`, el puerto `465` y una contraseña de aplicación.
- Define `SMTP_TEST_RECIPIENT` con una bandeja que controles. Es la única dirección a la que el backend intentará enviar. Después de editar `backend/.env`, reinicia la API.
- Realiza una preinscripción con un nombre ficticio y el correo autorizado. Busca el asunto **Arte a la Vuelta - Confirmación de tu preinscripción** y compara el folio del mensaje con el comprobante en pantalla.
- Abre el panel desde el pie de página, busca el folio y confirma la inscripción. Al volver a la ficha, el cupo disminuye en uno. Confirmar el mismo folio otra vez conserva el cupo.

Si el envío falla, el folio y la preinscripción se conservan. Las credenciales se guardan en `backend/.env`, que está excluido de Git.

## Uso de inteligencia artificial

Utilicé Codex de ChatGPT para planear el proyecto, definir su alcance y elegir las tecnologías. Con su apoyo organicé las pantallas y el flujo desde la búsqueda de un taller hasta la preinscripción, el envío del folio por correo y la confirmación presencial en el panel del organizador.

También usé Codex como apoyo para implementar los avances por etapas. Dividimos el trabajo en cambios concretos para el catálogo, la preinscripción, el panel y el correo. Antes de cada commit revisé el avance y pedí ajustes cuando fue necesario. Yo subí las ramas a GitHub y revisé e integré los cambios mediante pull requests. Como parte de las pruebas, verifiqué que el comprobante llegara a mi correo.

## Repositorio y despliegue

- **Repositorio:** [andreacit/arte-a-la-vuelta](https://github.com/andreacit/arte-a-la-vuelta).
- **Sitio publicado:** [Arte a la Vuelta en Vercel](https://arte-a-la-vuelta.vercel.app/).

### Despliegue en Vercel

1. Crea una base PostgreSQL persistente e inicializa su esquema con `backend/db/schema.sql` en el editor SQL del proveedor. También puedes ejecutar `npm run db:init` desde un entorno con acceso a esa base.
2. Importa este repositorio en Vercel con la rama `main` y la raíz del repositorio como directorio base. `vercel.json` define la compilación y publica `frontend/dist`. Las solicitudes `/api` se atienden en una función de Node.js que reutiliza Express.
3. En las variables de producción de Vercel, configura `DATABASE_URL`, `ORGANIZADOR_CLAVE` y las variables SMTP que documentamos arriba. Usa una clave del panel distinta de la de la vista previa local.
4. Despliega y comprueba que puedas abrir una ficha por URL directa, registrar una preinscripción, recibir su folio por correo y confirmar el lugar desde el panel.

Para alojar la aplicación en un servidor Node.js convencional, compila con `npm ci --include=dev && npm run build` y arranca con `NODE_ENV=production npm start`. En ese modo Express sirve el frontend compilado y respeta el valor de `PORT`.

## Evidencias de funcionamiento

### Catálogo de talleres

![Catálogo con filtros por municipio, disciplina y tipo de organizador](evidencias/catalogo.png)

### Comprobante de preinscripción

![Comprobante de prueba con folio, taller, sesión y sede de referencia](evidencias/preinscripcion.png)

## Conclusión

El proyecto muestra cómo una aplicación de React puede consultar datos de una API, enviar un formulario y reflejar cambios guardados en PostgreSQL. El folio conecta la experiencia de quien se preinscribe con el trabajo del organizador. Probar el guardado, el correo y la actualización del cupo permitió verificar cada parte del recorrido.
