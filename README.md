# Habit Tracker (React Native)

Aplicación mobile para el seguimiento diario de hábitos.
Permite crear hábitos, marcarlos como completados por día, archivarlos, eliminarlos y consultar su historial.

El foco del proyecto está puesto en **arquitectura, claridad de responsabilidades y experiencia de usuario**, más que en la cantidad de funcionalidades.

---

## ✨ Funcionalidades

* Crear nuevos hábitos
* Validación de duplicados al crear hábitos
* Listado de hábitos activos
* Marcar hábitos como completados por día
* Archivo y restauración de hábitos
* Eliminación de hábitos con confirmación
* Listado de hábitos archivados
* Visualización del historial de un hábito
* Estados vacíos claros en todas las vistas

---

## 🧠 Decisiones de arquitectura

### Context + useReducer

La aplicación utiliza **Context + `useReducer`** como mecanismo central de manejo de estado.

Esta decisión **no fue estrictamente necesaria** para el tamaño actual de la aplicación, sino que fue **adoptada intencionalmente como ejercicio de aprendizaje y práctica de arquitectura**.

El objetivo fue:

* Practicar un flujo de datos predecible
* Separar responsabilidades de forma explícita
* Simular una base escalable similar a aplicaciones más grandes
* Tomar decisiones conscientes de diseño, incluso en un proyecto pequeño

En un escenario real de producción, una aplicación de este tamaño podría resolverse con `useState` u otra solución más simple.
Aquí se priorizó **claridad conceptual, aprendizaje y extensibilidad futura**.

---

### Separación de responsabilidades

* **Reducer**

  * Es completamente puro
  * Solo transforma estado
  * No contiene lógica de negocio, validaciones ni efectos secundarios

* **Actions**

  * Contienen toda la lógica de dominio
  * Validan reglas (duplicados, archivado, eliminación, toggle de registros)
  * Son el único punto autorizado para modificar el estado

* **Context**

  * Expone `state` y `actions`
  * No expone `dispatch` directamente a la UI
  * Evita mutaciones accidentales del estado

* **UI**

  * Es completamente declarativa
  * Renderiza estado
  * Dispara acciones
  * No toma decisiones de negocio

---

## 🎨 Decisiones de UX / UI

* Diseño simple y reconocible
* Navegación clara entre hábitos activos, archivados y creación
* Estados vacíos explícitos en todas las vistas:

  * Sin hábitos
  * Sin hábitos archivados
  * Sin historial
* Confirmación antes de acciones destructivas (eliminar hábito)
* Feedback inmediato al crear hábitos (success / error)
* Componentes reutilizables y consistentes

Se priorizó que **la aplicación sea entendible sin explicación previa**.

---

## 🧩 Estructura general

* `context/`
  Estado global, reducer y actions

* `models/`
  Tipos y modelos de dominio

* `components/`
  Componentes UI reutilizables

* `utils/`
  Funciones auxiliares puras (ej: manejo de registros)

---

## 🚧 Alcance y decisiones conscientes

Algunas funcionalidades **no fueron implementadas deliberadamente**:

* Persistencia de datos (AsyncStorage, base de datos)
* Backend / sincronización
* Estadísticas avanzadas
* Autenticación

La decisión fue **priorizar arquitectura, UX y claridad del código**, dejando estos puntos como pasos claros de evolución futura.

---

## 🚀 Posibles mejoras futuras

* Persistencia local
* Sincronización remota
* Métricas y estadísticas de hábitos
* Tests unitarios para reducers y actions
* Animaciones y micro–interacciones

---

## 🛠 Tecnologías utilizadas

* React Native
* Expo
* TypeScript
* Context API
* useReducer
* NativeWind / Tailwind (para estilos)

---

## ▶️ Cómo ejecutar el proyecto

```bash
npm install
npm run start
```

Luego escanear el QR con Expo Go o ejecutar en un emulador.

---

## 📌 Nota final

Este proyecto fue desarrollado con un enfoque **educativo y estructural**, priorizando decisiones conscientes de diseño por sobre la simplicidad extrema.
Cada elección técnica puede ser justificada y ajustada según el contexto de uso real.