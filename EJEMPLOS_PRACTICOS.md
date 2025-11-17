# 💡 Ejemplos Prácticos de Cambios Comunes

Esta guía muestra ejemplos reales de cómo pedir cambios a Claude Code para mejorar tu aplicación.

---

## 📋 Índice

1. [Cambios de Colores](#1-cambios-de-colores)
2. [Cambios de Tamaño](#2-cambios-de-tamaño)
3. [Añadir Funcionalidades](#3-añadir-funcionalidades)
4. [Corregir Errores](#4-corregir-errores)
5. [Mejorar Interfaz](#5-mejorar-interfaz)
6. [Cambios en Móvil](#6-cambios-en-móvil)

---

## 1. Cambios de Colores

### Ejemplo 1.1: Cambiar Color de un Botón

**Petición:**
```
Claude, quiero cambiar el color del botón "Guardar Rutina":
- Ubicación: Pestaña "Hoy", parte superior derecha
- Cambio: De azul a verde (#22c55e)
- También el color al pasar el mouse (hover) debe ser verde más oscuro (#16a34a)

Después de hacerlo, por favor prueba que el botón funciona correctamente.
```

**Claude hará:**
1. Buscará el botón en el código
2. Cambiará los colores CSS
3. Probará que el botón funciona
4. Te mostrará los cambios

---

### Ejemplo 1.2: Cambiar Colores de Categorías

**Petición:**
```
Claude, los bloques de "Descanso Pasivo" son morados pero quiero que sean azul claro (#93c5fd):
- Actualiza el color de fondo
- Actualiza el color del borde
- Asegúrate de que el texto se lea bien con el nuevo color
- Prueba que los bloques se ven bien en el calendario
```

---

## 2. Cambios de Tamaño

### Ejemplo 2.1: Aumentar Tamaño de Texto

**Petición:**
```
Claude, el título "Routine Builder" en la parte superior es muy pequeño en móvil:
- Tamaño actual: 24px
- Tamaño deseado: 32px en escritorio, 28px en móvil
- También aumenta el peso de la fuente a "bold"

Prueba que se ve bien en diferentes tamaños de pantalla.
```

---

### Ejemplo 2.2: Ajustar Tamaño de Bloques

**Petición:**
```
Claude, los bloques del calendario son muy pequeños:
- Altura mínima actual: 60px
- Nueva altura mínima: 80px
- El texto dentro debe centrarse verticalmente
- Verifica que no se solapen con otros bloques
```

---

## 3. Añadir Funcionalidades

### Ejemplo 3.1: Añadir un Botón Nuevo

**Petición:**
```
Claude, quiero añadir un botón "Duplicar" junto a cada rutina guardada:
- Ubicación: Al lado del botón "Eliminar" en las plantillas
- Función: Crear una copia de la rutina con " (copia)" al final del nombre
- Icono: 📋
- Color: Azul (#3b82f6)

Después de crear el botón:
1. Prueba que duplica correctamente
2. Verifica que la nueva rutina aparece en la lista
3. Asegúrate de que se puede editar independientemente
```

---

### Ejemplo 3.2: Añadir Confirmación Antes de Eliminar

**Petición:**
```
Claude, cuando elimino una rutina guardada, se borra inmediatamente sin confirmar.
Quiero añadir una confirmación:

- Antes de eliminar, mostrar un diálogo: "¿Estás seguro de eliminar [NOMBRE]?"
- Dos botones: "Cancelar" (gris) y "Eliminar" (rojo)
- Solo eliminar si el usuario hace click en "Eliminar"

Prueba que:
- El diálogo aparece al intentar eliminar
- "Cancelar" no elimina nada
- "Eliminar" elimina correctamente
```

---

### Ejemplo 3.3: Añadir Contador de Bloques

**Petición:**
```
Claude, quiero ver cuántos bloques tengo en mi rutina actual:

- Ubicación: Debajo del gráfico de balance
- Formato: "📊 Total de bloques: X"
- Actualizar automáticamente al añadir/eliminar bloques
- Mostrar también bloques completados: "✅ Completados: Y de X"

Prueba que:
- El contador inicia en 0
- Se actualiza al añadir bloques
- Se actualiza al eliminar bloques
- Cuenta correctamente los completados
```

---

## 4. Corregir Errores

### Ejemplo 4.1: Botón No Responde

**Petición:**
```
Claude, el botón "Cargar Plantilla" no hace nada cuando lo presiono:

- Ubicación: Pestaña "Hoy", parte superior
- Problema: Click no abre el selector de plantillas
- He probado en Chrome y Firefox
- No aparecen errores en la consola

¿Puedes revisar:
1. Si el event listener está correctamente configurado
2. Si hay algún error de JavaScript
3. Si hay conflictos con otros botones
4. Y arreglarlo para que funcione correctamente

Después prueba que se puede cargar una plantilla sin problemas.
```

---

### Ejemplo 4.2: Datos No Se Guardan

**Petición:**
```
Claude, mis rutinas no se están guardando en localStorage:

Síntomas:
- Creo una rutina y la guardo
- Cierro el navegador
- Vuelvo a abrir y la rutina no está

¿Puedes:
1. Revisar las funciones de guardado en storage.js
2. Verificar que localStorage está disponible
3. Añadir console.log para debuggear
4. Arreglar el problema
5. Confirmar que ahora las rutinas persisten

Prueba cerrando y abriendo el navegador varias veces.
```

---

### Ejemplo 4.3: Error en Consola

**Petición:**
```
Claude, tengo este error en la consola:

"Uncaught TypeError: Cannot read property 'map' of undefined
    at renderBlocks (app.js:245)"

Contexto:
- Aparece cuando intento cargar la página
- Solo pasa a veces, no siempre
- Parece estar relacionado con cargar las rutinas

¿Puedes:
1. Ir a app.js línea 245
2. Identificar qué está causando el error
3. Añadir validaciones para prevenir el error
4. Probar que la página carga correctamente siempre
```

---

## 5. Mejorar Interfaz

### Ejemplo 5.1: Añadir Iconos

**Petición:**
```
Claude, quiero añadir iconos a las categorías para hacerlas más visuales:

Categorías y sus iconos:
- Trabajo: 💼
- Movimiento: 🏃
- Descanso activo: 🎨
- Descanso pasivo: 🛋️
- Conexión social: 👥
- Autocuidado: 🧘
- Crecimiento: 📚

Ubicaciones:
- En los bloques del timeline
- En el selector de categorías
- En la leyenda del gráfico de balance

Asegúrate de que:
- Los iconos se ven en todos los navegadores
- No rompen el diseño
- Tienen el tamaño correcto (no muy grandes)
```

---

### Ejemplo 5.2: Mejorar Feedback Visual

**Petición:**
```
Claude, cuando marco un bloque como completado, el cambio es muy sutil.
Quiero mejorar el feedback visual:

Cambios deseados:
- Añadir una animación de "check" (✓) que aparezca brevemente
- El bloque debe tener un borde verde (#22c55e) cuando está completado
- Añadir una pequeña vibración (shake) al marcar/desmarcar
- El color de fondo debe cambiar gradualmente (transición suave)

Prueba que:
- La animación se ve bien
- No ralentiza la aplicación
- Funciona en móvil también
```

---

### Ejemplo 5.3: Mejorar Diseño de Tarjetas

**Petición:**
```
Claude, las tarjetas de "Momentos de Dopamina" se ven muy simples:

Mejoras deseadas:
- Añadir sombra sutil (shadow) al pasar el mouse
- Bordes redondeados más suaves (border-radius: 12px)
- Animación suave al hacer hover (scale 1.05)
- El icono de estrella (favorito) debe ser más visible

Mantén:
- La estructura actual (no cambies el HTML)
- Los colores existentes
- La funcionalidad de favoritos

Prueba que las tarjetas se ven mejor y la interacción es suave.
```

---

## 6. Cambios en Móvil

### Ejemplo 6.1: Mejorar Botones en Móvil

**Petición:**
```
Claude, los botones son muy pequeños en móvil y es difícil presionarlos:

Cambios para pantallas móviles (< 768px):
- Altura mínima de botones: 48px (tamaño recomendado para touch)
- Espacio entre botones: 8px mínimo
- Texto de botones: 16px (actualmente 14px)
- Padding interno: 12px vertical, 20px horizontal

Botones afectados:
- "Guardar Rutina"
- "Cargar Plantilla"
- "Exportar" / "Importar"
- Botones dentro de diálogos

Prueba en móvil o reduciendo la ventana del navegador a menos de 768px.
```

---

### Ejemplo 6.2: Ajustar Timeline para Móvil

**Petición:**
```
Claude, el timeline del día se ve apretado en móvil:

Problemas actuales:
- Las horas (8:00, 9:00) se solapan con los bloques
- Los bloques son muy estrechos
- Es difícil hacer click para editar

Solución propuesta:
- En móvil (< 768px): hacer las horas más pequeñas
- Aumentar el ancho del área de bloques
- Bloques con padding mínimo de 10px
- Texto dentro de bloques: 14px (actualmente 12px)

Prueba que:
- Se ve bien en pantalla de 375px (iPhone común)
- Los bloques son fáciles de tocar
- Las horas no se solapan
```

---

### Ejemplo 6.3: Menú de Navegación Móvil

**Petición:**
```
Claude, las pestañas "Hoy" / "Momentos" / "Ajustes" son difíciles de usar en móvil:

Cambios deseados:
- Pestañas ocupan todo el ancho en móvil (display: flex con flex: 1)
- Altura de pestañas: 56px (más fácil de tocar)
- Texto centrado vertical y horizontalmente
- Añadir efecto visual al tocar (active state)

Asegúrate de que:
- Se ve bien en horizontal y vertical
- La pestaña activa está claramente marcada
- La transición entre pestañas es suave
```

---

## 🎯 Plantilla General para Pedir Cambios

Usa esta plantilla para cualquier cambio:

```
Claude, quiero hacer el siguiente cambio:

📍 UBICACIÓN:
[Describe dónde está el elemento]

🔧 QUÉ CAMBIAR:
[Describe el elemento actual]

✨ CAMBIO DESEADO:
[Describe cómo lo quieres]

❓ RAZÓN (opcional):
[Por qué quieres este cambio]

✅ PRUEBAS:
[Qué funcionalidades debes probar después]

¿Puedes ayudarme? Después de hacerlo, por favor:
1. Prueba que todo funciona correctamente
2. Revisa que no hay errores en la consola
3. Verifica que no rompió otras funcionalidades
```

---

## 💭 Consejos para Comunicarte con Claude

### ✅ HACER:

1. **Ser específico:**
   - ❌ "Mejora el botón"
   - ✅ "Aumenta el botón 'Guardar' de 40px a 60px de alto"

2. **Mencionar ubicación:**
   - ❌ "El título"
   - ✅ "El título 'Routine Builder' en el header superior"

3. **Describir el resultado deseado:**
   - ❌ "Haz que se vea mejor"
   - ✅ "Añade sombra sutil y bordes redondeados"

4. **Pedir verificación:**
   - Siempre termina con: "Prueba que todo funciona correctamente"

---

### ❌ EVITAR:

1. **Peticiones ambiguas:**
   - "Haz algo con los colores"

2. **Múltiples cambios no relacionados:**
   - "Cambia el color del botón Y añade una nueva funcionalidad Y arregla el bug"
   - Mejor: Haz cada cambio por separado

3. **Asumir que Claude sabe el contexto:**
   - "Cambia eso que hablamos antes"
   - Mejor: Siempre especifica QUÉ, incluso si lo mencionaste antes

---

## 🚀 Flujo de Trabajo Recomendado

```
1. Identifica QUÉ quieres cambiar
   ↓
2. Usa la plantilla para describir el cambio a Claude
   ↓
3. Claude hace el cambio
   ↓
4. Prueba localmente (http://localhost:8000)
   ↓
5. Si funciona: guarda los cambios (git commit)
   ↓
6. Si no funciona: pide a Claude que lo arregle
   ↓
7. Repite hasta que funcione perfectamente
   ↓
8. Sube a GitHub (git push)
   ↓
9. Verifica la versión pública
```

---

## 📞 Ejemplos de Pedir Ayuda

### Si algo no funciona:

```
Claude, hice el cambio que sugeriste pero ahora tengo este problema:

PROBLEMA:
[Describe qué no funciona]

ERROR (si hay):
[Copia el error de la consola]

PASOS PARA REPRODUCIR:
1. [Paso 1]
2. [Paso 2]
3. [Error aparece aquí]

¿Puedes ayudarme a arreglarlo?
```

### Si no sabes cómo hacer algo:

```
Claude, quiero [DESCRIBE LA FUNCIONALIDAD] pero no sé cómo pedirlo.

CONTEXTO:
- Lo que quiero lograr: [...]
- Dónde debería estar: [...]
- Inspiración (si hay): [ejemplo de otra app]

¿Puedes sugerirme cómo implementarlo paso a paso?
```

---

## 🎓 Aprende de Cada Cambio

Después de cada cambio exitoso, pregunta:

```
Claude, gracias por hacer este cambio. ¿Puedes explicarme:
1. Qué archivos modificaste
2. Qué hizo exactamente el cambio
3. Por qué funcionó

Así aprendo para la próxima vez.
```

---

✨ **¡Con estos ejemplos puedes hacer cualquier cambio en tu aplicación!** ✨

Recuerda: Claude está aquí para ayudarte paso a paso, sin importar tu nivel de conocimiento técnico.
