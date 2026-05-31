# TaskSync - Aplicación de Gestión de Tareas

## Descripción

TaskSync es una aplicación web desarrollada con Angular que permite a los usuarios registrarse, iniciar sesión, administrar su perfil y gestionar tareas personales. La aplicación fue desarrollada como parte de una actividad académica enfocada en el uso de componentes, servicios, formularios reactivos, data binding y enrutamiento.

## Características

### Autenticación

* Registro de usuarios.
* Inicio de sesión.
* Gestión básica de perfil.
* Almacenamiento local mediante LocalStorage.

### Gestión de Tareas

* Crear nuevas tareas.
* Marcar tareas como completadas.
* Eliminar tareas.
* Diferenciación visual entre tareas pendientes y completadas.

### Interfaz

* Diseño responsivo utilizando Bootstrap.
* Navegación entre pantallas mediante Angular Router.
* Formularios reactivos para el registro de usuarios.
* Componentes reutilizables.

## Tecnologías Utilizadas

* Angular
* TypeScript
* HTML5
* CSS3
* Bootstrap
* LocalStorage

## Estructura del Proyecto

```text
src/
└── app/
    ├── components/
    │   ├── login/
    │   ├── register/
    │   ├── profile/
    │   ├── task-list/
    │   ├── active-tasks/
    │   └── completed-tasks/
    │
    ├── services/
    │   ├── auth.ts
    │   └── task.ts
    │
    ├── app.routes.ts
    ├── app.config.ts
    ├── app.ts
    └── app.html
```

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar al proyecto:

```bash
cd tasksync
```

Instalar dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
ng serve
```

Abrir en el navegador:

```text
http://localhost:4200
```

## Flujo de Uso

1. Registrar un usuario.
2. Iniciar sesión con las credenciales registradas.
3. Acceder a la lista de tareas.
4. Agregar nuevas tareas.
5. Marcar tareas como completadas.
6. Eliminar tareas cuando sea necesario.
7. Consultar la información del perfil.

## Funcionalidades Implementadas

### Componentes

* Login
* Register
* Profile
* Task List
* Active Tasks
* Completed Tasks

### Servicios

* AuthService
* TaskService

### Angular

* Data Binding
* Directivas estructurales (*ngFor, *ngIf)
* Formularios Reactivos
* Servicios
* Enrutamiento
* Componentes Standalone

## Capturas de Pantalla

Se incluyen evidencias de:

* Pantalla de inicio de sesión.
* Pantalla de registro.
* Lista de tareas.
* Tareas completadas.
* Perfil del usuario.

## Autor

Wendolyn A. Moran
