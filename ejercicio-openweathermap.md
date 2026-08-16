# 🌤️ Ejercicio: Buscador de Clima con OpenWeatherMap API

## 🎯 Objetivo
Desarrollar una aplicación web frontend que consuma una API REST externa, gestione respuestas asíncronas y actualice el DOM dinámicamente basándose en la entrada del usuario.

## 📋 Requisitos Previos
- Conocimientos básicos de HTML5, CSS3 y JavaScript (ES6+).
- Navegador web moderno.
- Editor de código (VS Code recomendado).
- Cuenta gratuita en [OpenWeatherMap](https://openweathermap.org/).

---

## 🚀 Instrucciones Paso a Paso

### 1. Obtención de la API Key
1. Ingresa a [https://openweathermap.org/api](https://openweathermap.org/api).
2. Regístrate para obtener una cuenta gratuita.
3. Ve a la sección **"API Keys"** en tu perfil y copia tu clave.
   > ⚠️ **Nota Importante:** Las nuevas API keys pueden tardar entre **10 minutos y 2 horas** en activarse. Si recibes un error `401 Unauthorized`, espera unos minutos y vuelve a intentar.

### 2. Estructura del Proyecto
Crea un archivo `index.html` que contenga:
- Un campo de texto (`<input>`) para ingresar el nombre de la ciudad.
- Un botón de búsqueda.
- Un contenedor (`<div>`) para mostrar los resultados.
- Un área para mensajes de error.

### 3. Consumo de la API
Utiliza el endpoint **Current Weather Data**: