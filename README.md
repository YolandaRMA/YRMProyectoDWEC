
# Desarrollo Web en Entorno Cliente - YRMProyectoDWEC

## Descripción

Repositorio que recoge los ejercicios, prácticas y proyectos realizados durante el curso en el módulo de Desarrollo Web en Entorno Cliente del segundo curso del CFGS de Desarrollo de Aplicaciones Web.

## Estructura del proyecto

```text
YRMProyectoDWEC/
├── Entrega1-MineCraft/
│   ├── index.html
│   └── JS/
│       └── script.js
├── Entrega2-MineCraft/
│   ├── CSS/
│   │   └── style.css
│   ├── JS/
│   │   └── script.js
│   ├── index.html
│   ├── app.js
│   ├── inventario.json
│   └── package.json
├── Examen1_YolandaRodriguezMoreno/
├── UT01/
├── UT03/
├── UT03-4-JSON/
├── UT04/
└── README.md
```

### Organización de los directorios

| Directorio | Descripción |
|---|---|
| Entrega1-MineCraft | Primera práctica del inventario de Minecraft mediante JavaScript. |
| Entrega2-MineCraft | Segunda práctica del inventario de Minecraft con DOM, Node.js y persistencia de datos en JSON. |
| Examen1_YolandaRodriguezMoreno | Ejercicios correspondientes al primer examen del módulo. |
| UT01 | Ejercicios de la unidad de trabajo 1. |
| UT03 | Ejercicios de la unidad de trabajo 3. |
| UT03-4-JSON | Ejercicios relacionados con el tratamiento de datos en formato JSON. |
| UT04 | Ejercicios de la unidad de trabajo 4. |

---

## Entrega 1 - Inventario de Minecraft

### Descripción

Práctica realizada en JavaScript para simular el inventario de un jugador de Minecraft.

El inventario está formado por una matriz de 4 filas y 9 columnas. Cada posición puede contener un objeto o estar vacía (`null`). La primera fila corresponde a la barra de accesos rápidos.

### Archivos

- **index.html:** página HTML que enlaza con el archivo JavaScript.
- **JS/script.js:** contiene la clase Item, la inicialización de la matriz y las funciones necesarias para gestionar el inventario.

### Funcionalidades

- Mostrar el inventario completo.
- Mostrar la barra de accesos rápidos.
- Buscar objetos.
- Añadir objetos al inventario.
- Mover y combinar objetos.
- Eliminar objetos con confirmación.
- Contar los huecos libres.
- Mostrar el objeto más abundante.

La interacción con el usuario se realiza mediante un menú de opciones utilizando `prompt()`, `alert()`, `confirm()` y `console.log()`.

---

## Entrega 2 - Inventario de Minecraft con DOM

### Descripción

En esta segunda entrega se reutiliza la lógica desarrollada en la primera práctica para crear una interfaz web mediante el DOM.

Se sustituye el menú de opciones por una interfaz gráfica en la que se muestran las 36 casillas del inventario. Se utilizan formularios flotantes y eventos para añadir objetos y eliminar unidades.

Se incorpora un servidor local desarrollado con Node.js que permite cargar y guardar los datos en un archivo JSON, de forma que los cambios realizados se conservan al cerrar y volver a abrir la aplicación.

### Estructura de la práctica

```text
Entrega2-MineCraft/
├── CSS/
│   └── style.css
├── JS/
│   └── script.js
├── index.html
├── app.js
├── inventario.json
└── package.json
```

### Descripción de los archivos

- **index.html:** contiene la estructura de la página, los contenedores en los que se generan las casillas del inventario, los botones y los formularios flotantes para añadir y eliminar unidades.

- **CSS/style.css:** contiene los estilos de la aplicación, la distribución de las casillas mediante CSS Grid y la diferenciación visual de las casillas ocupadas, vacías y seleccionadas.

- **JS/script.js:** contiene la clase Item y las funciones que gestionan el inventario. Se encarga de manipular el DOM, controlar los eventos y formularios, validar los datos introducidos y realizar las peticiones al servidor mediante fetch().

- **app.js:** contiene el servidor HTTP desarrollado con Node.js. Se encarga de servir los recursos de la aplicación, recibir las peticiones del cliente, validar los datos recibidos y leer y escribir el archivo JSON.

- **inventario.json:** almacena la matriz de 4 filas y 9 columnas. Cada objeto contiene su nombre, descripción, cantidad y máximo de unidades por stack. Las posiciones vacías se representan mediante null.

- **package.json:** contiene la información y configuración del proyecto Node.js. Permite trabajar con módulos ES e iniciar el servidor mediante npm start.

### Separación de la lógica

Se separan las distintas responsabilidades de la aplicación para facilitar la organización, comprensión y mantenimiento del código.

| Parte | Archivo | Responsabilidad |
|---|---|---|
| Estructura | index.html | Organización de los elementos de la interfaz. |
| Presentación | CSS/style.css | Diseño y aspecto visual. |
| Lógica del cliente | JS/script.js | Gestión del inventario, DOM, eventos y formularios. |
| Lógica del servidor | app.js | Gestión de peticiones HTTP, validación y persistencia de datos. |
| Almacenamiento | inventario.json | Conservación de los datos del inventario. |
| Configuración | package.json | Configuración y arranque del proyecto Node.js. |

La comunicación entre el cliente y el servidor se realiza mediante peticiones HTTP utilizando fetch():

- **GET:** se recuperan los datos del inventario al iniciar la aplicación.
- **POST:** se envía el inventario actualizado al servidor para guardar los cambios.

### Esquema de funcionamiento

```text
USUARIO
   │
   ▼
index.html + CSS/style.css
   │
   ▼
JS/script.js
   │
   │ fetch() - GET / POST
   ▼
app.js (Servidor Node.js)
   │
   │ Lectura / Escritura
   ▼
inventario.json
```

Al iniciar la aplicación se recuperan los datos almacenados en el archivo JSON y se convierten en instancias de la clase Item.

Cuando se añade un objeto o se eliminan unidades, se modifica la matriz del inventario y se envían los datos actualizados al servidor. Una vez confirmado el guardado, se actualizan las casillas mediante el DOM.

### Funcionalidades

- Cargar automáticamente el inventario desde el servidor local.
- Generar las 36 casillas mediante el DOM.
- Diferenciar la barra de accesos rápidos del inventario principal.
- Añadir objetos mediante formularios flotantes.
- Buscar objetos sin distinguir entre mayúsculas y minúsculas.
- Reutilizar la información de los objetos existentes.
- Repartir las unidades entre stacks respetando su capacidad máxima.
- Informar de las unidades añadidas y sobrantes.
- Seleccionar y resaltar una casilla ocupada.
- Eliminar una cantidad determinada de unidades de una casilla.
- Liberar una casilla cuando su cantidad llega a cero.
- Actualizar la cuadrícula después de cada modificación.
- Guardar los cambios de forma persistente en el archivo JSON.

Se incluye la ampliación opcional correspondiente a la eliminación de unidades de una casilla seleccionada.

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES6+
- Programación orientada a objetos
- DOM
- JSON
- Node.js
- Fetch API

## Puesta en funcionamiento

### Entrega 1

Se accede al directorio Entrega1-MineCraft y se abre el archivo index.html desde el navegador.

### Entrega 2

Para ejecutar la aplicación es necesario tener Node.js instalado.

Desde la terminal se accede al directorio de la práctica:

```bash
cd Entrega2-MineCraft
```

Se inicia el servidor mediante:

```bash
npm start
```

También se puede iniciar directamente mediante:

```bash
node app.js
```

Una vez iniciado el servidor, se accede desde el navegador a:

http://127.0.0.1:3000/

Los cambios realizados en el inventario se guardan automáticamente en inventario.json.

Para detener el servidor se utiliza Ctrl + C desde la terminal.

---


**Yolanda Rodríguez Moreno**

- CFGS Desarrollo de Aplicaciones Web.
- Desarrollo Web en Entorno Cliente.
