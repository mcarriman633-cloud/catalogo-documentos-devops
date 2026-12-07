# Catálogo de documentos administrativos

El proyecto consiste en una página web para consultar documentos administrativos y filtrarlos por categoría. Se utiliza Nginx para servir la página y Flask para entregar los datos mediante una API. Los documentos son ejemplos y no corresponden a información real.

## Instalación y ejecución

Para ejecutar el proyecto se necesita Git y Docker Desktop. Una vez clonado el repositorio, abrir una terminal en la carpeta principal. Si se necesita cambiar la configuración, copiar `.env.example` a `.env`. Este paso es opcional porque Compose tiene valores por defecto.

```sh
docker compose config
docker compose up -d --build
docker compose ps
```

El primer comando permite revisar la configuración, el segundo construye las imágenes e inicia los contenedores y el tercero muestra el estado de los servicios.

Ingresar a http://localhost:8080 desde el navegador. Nginx se comunica con la API mediante `api:5000` en la red `catalogo`. El puerto de la API no se publica directamente en el equipo anfitrión.

## Pruebas y monitoreo

Con los servicios en ejecución, se pueden realizar las siguientes comprobaciones:

```sh
docker compose run --rm --no-deps api python -m pytest -v
curl http://localhost:8080/health
curl http://localhost:8080/api/documentos
docker compose logs frontend api
docker stats --no-stream
```

Las pruebas permiten comprobar las respuestas de la API. Los logs y las estadísticas de Docker sirven para revisar la actividad y el consumo de recursos de los contenedores.

Para detener y eliminar los contenedores del proyecto:

```sh
docker compose down
```

## Integración continua

El workflow de GitHub Actions está configurado para ejecutarse al realizar un push a `main` o un pull request hacia esa rama. Primero valida la configuración de Compose, luego construye las imágenes y ejecuta las pruebas unitarias y de integración. Si estas etapas finalizan correctamente, se ejecuta una simulación del despliegue. Esta última etapa no publica la aplicación en Internet.

## Seguridad

Para este proyecto se utilizan datos de ejemplo y no se incluyen credenciales reales. El archivo `.env.example` sirve como referencia de configuración, mientras que `.gitignore` evita incorporar archivos locales como `.env` y archivos de claves que no estén ya registrados en Git. Antes de subir cambios o compartir capturas, se debe revisar que no contengan información sensible.

No se utilizan volúmenes porque los datos del catálogo están definidos en el código y no requieren almacenamiento persistente. El servidor de desarrollo de Flask se utiliza únicamente para las pruebas de este proyecto.
