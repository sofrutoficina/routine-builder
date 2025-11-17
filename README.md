# 🌟 Routine Builder - Constructor de Rutinas de Bienestar

Una aplicación web offline para crear rutinas diarias balanceadas que priorizan el **autocuidado y bienestar** por encima de la eficiencia laboral.

## ✨ Características Principales

### 📅 Creación de Rutinas
- **Bloques de tiempo categorizados** en 7 dimensiones del bienestar:
  - 💼 Trabajo/Productividad
  - 🏃 Movimiento físico
  - 🎨 Descanso activo (hobbies, lectura)
  - 🛋️ Descanso pasivo (siestas, relajación)
  - 👥 Conexión social
  - 🧘 Autocuidado
  - 📚 Crecimiento personal

- **Drag & Drop intuitivo** para crear tu rutina
- **Vista de balance visual** para identificar desbalances
- **Seguimiento de completados** (doble click en bloques)

### 📋 Plantillas Predefinidas

- **Día Laboral**: Rutina balanceada para días de trabajo
- **Fin de Semana**: Énfasis en descanso y conexión
- **Día de Recuperación**: Para cuando necesitas descansar
- **Día Intenso**: Mucho trabajo con pausas obligatorias
- **ADHD Simplificado**: Máximo 3 bloques, enfoque en consistencia

### ✨ Momentos de Dopamina

Biblioteca de 30+ micro-pausas placenteras:
- ☕ 5 minutos: Café consciente, estiramientos, respiración
- 🚶 10 minutos: Caminar, bailar, llamar a un amigo
- 🧘 15 minutos: Yoga, lectura, meditación guiada

## 🚀 Cómo Usar

### Abrir la Aplicación

1. **Opción 1: Directamente desde el archivo**
   ```bash
   # Desde el explorador de archivos
   # Haz doble click en index.html
   ```

2. **Opción 2: Servidor local simple**
   ```bash
   # Con Python 3
   python3 -m http.server 8000
   # Abre http://localhost:8000 en tu navegador
   ```

3. **Opción 3: Con Node.js**
   ```bash
   npx http-server
   # Abre la URL que muestra en consola
   ```

### Crear Tu Primera Rutina

#### Método 1: Desde Cero

1. Ve a la pestaña **"Hoy"**
2. En el panel lateral, encuentra los bloques de actividades
3. **Arrastra** un bloque al calendario central
4. **Haz click** en el bloque para editarlo:
   - Cambiar título
   - Ajustar hora de inicio
   - Modificar duración
   - Añadir notas
5. Repite hasta completar tu rutina
6. Click en **"Guardar Rutina"** para guardar como plantilla

#### Método 2: Cargar Plantilla

1. Click en **"Cargar Plantilla"**
2. Selecciona una plantilla predefinida
3. Se carga automáticamente en tu día
4. Puedes editarla según necesites

### Marcar Bloques Como Completados

- **Doble click** en cualquier bloque del timeline
- Se marcará con ✓ y aparecerá en gris
- Vuelve a hacer doble click para desmarcar

### Explorar Momentos de Dopamina

1. Ve a la pestaña **"Momentos"**
2. Filtra por duración: 5min, 10min, 15min
3. Click en una tarjeta para marcarla como favorita (⭐)
4. Usa estas ideas cuando necesites una pausa

## 💾 Gestión de Datos

### Almacenamiento

- **100% offline**: Todo se guarda en localStorage del navegador
- **Sin conexión a internet necesaria**
- Los datos permanecen mientras no borres el caché del navegador

### Exportar/Importar

#### Exportar (Backup)

1. Ve a **"Ajustes"**
2. Click en **"📥 Exportar Rutinas"**
3. Se descarga un archivo JSON con todos tus datos
4. **Guárdalo en lugar seguro** (Drive, Dropbox, USB)

#### Importar (Restaurar)

1. Ve a **"Ajustes"**
2. Click en **"📤 Importar Rutinas"**
3. Selecciona tu archivo JSON de backup
4. Se restauran todos tus datos

### Restablecer Todo

**⚠️ ADVERTENCIA**: Esta acción elimina TODO y no se puede deshacer

1. Ve a **"Ajustes"**
2. Click en **"🗑️ Restablecer Todo"**
3. Confirma dos veces
4. La app vuelve al estado inicial

## 🎨 Interfaz

### Códigos de Colores

Los bloques están coloreados por categoría:

- 🔵 **Azul**: Trabajo
- 🟢 **Verde**: Movimiento
- 🟠 **Naranja**: Descanso activo
- 🟣 **Morado**: Descanso pasivo
- 🌸 **Rosa**: Conexión social
- 🔵 **Cyan**: Autocuidado
- 🔴 **Rojo**: Crecimiento

### Gráfico de Balance

En la parte inferior de "Hoy" verás:
- **Barra de porcentajes** mostrando distribución de categorías
- **Leyenda** con desglose exacto
- Te ayuda a identificar si tu día está desbalanceado

Ejemplo:
- 90% Trabajo + 2% Conexión Social = ⚠️ Probablemente insostenible
- 40% Trabajo + 20% Descanso + 15% Social = ✅ Más balanceado

## 📱 Uso en Móvil y Tablets

La aplicación es **responsive** y funciona perfectamente en dispositivos móviles:

### Drag & Drop vs Botones

- **Escritorio:** Arrastra bloques con el ratón
- **Móvil/Tablet:** Usa los botones **"+"** que aparecen en cada bloque
- También puedes usar "Cargar Plantilla" en cualquier dispositivo

### Instalar como PWA en Android

La app es una **Progressive Web App (PWA)** que puedes instalar en tu Android:

✅ **Icono en pantalla de inicio**
✅ **Funciona 100% offline**
✅ **Sin Play Store**
✅ **Actualizaciones automáticas**

**Ver:** `INSTALAR_EN_ANDROID.md` para instrucciones completas

#### Instalación Rápida en Android:

1. Abre la app en **Chrome**
2. Verás un banner: "Añadir a pantalla de inicio"
3. Click **"Añadir"**
4. ¡Listo! Ahora tienes la app instalada

### Instalar en iOS/iPhone

La app también funciona en iPhone/iPad:

1. Abre en **Safari**
2. Menú compartir (📤)
3. **"Añadir a pantalla de inicio"**
4. Confirma

## 🧠 Filosofía de Uso

### NO es una app de productividad tradicional

- **No hay penalizaciones** por no completar
- **No hay rachas** que te hagan sentir culpable
- **No hay comparaciones** con otros usuarios
- **No hay notificaciones** agresivas

### SÍ es una herramienta de autocuidado

- ✅ Estructura sin presión
- ✅ Celebra lo que SÍ hiciste
- ✅ Actividades opcionales vs prioritarias
- ✅ Flexible, no rígido
- ✅ Enfoque en bienestar holístico

### Principios Clave

1. **Productividad sostenible requiere descanso**
2. **El balance es más importante que la eficiencia máxima**
3. **Micro-pausas previenen burnout**
4. **No pasa nada si no cumples todo**
5. **Tu rutina es para servirte, no para ser esclavo de ella**

## 🛠️ Personalización Avanzada

### Crear Plantillas Personalizadas

1. Crea una rutina que te funcione bien
2. Click en "Guardar Rutina"
3. Ponle un nombre descriptivo
4. Aparecerá en "Plantillas"
5. Reutilízala cuando quieras

### Adaptar para ADHD

Si tienes ADHD, considera:

- Usar la plantilla **"ADHD Simplificado"** (máximo 3 bloques)
- Bloques más cortos (15-30min vs 2 horas)
- Menos opcionales, más estructura simple
- Gamificación: marcar completados es satisfactorio
- Body doubling virtual: programa bloques a horas fijas

### Modo Recuperación/Burnout

Si estás agotado:

1. Usa plantilla **"Día de Recuperación"**
2. Solo bloques de:
   - Descanso pasivo
   - Autocuidado mínimo
   - Movimiento muy suave
3. **Valida que está OK hacer solo lo básico**

## 📊 Estadísticas

En el futuro (post-MVP) se añadirán:
- Correlación con mood tracker
- Insights sobre qué rutinas mejoran tu bienestar
- Análisis de patrones a lo largo del tiempo
- Sugerencias personalizadas

## ⚠️ Limitaciones Conocidas

- **No sincroniza** entre dispositivos (cada navegador es independiente)
- **No tiene notificaciones** (es offline puro)
- **No integra con Google Calendar** (feature futura)
- Si borras caché del navegador, **pierdes datos** (haz backups)

## 🔒 Privacidad

- **100% privado**: Todo se guarda localmente en TU dispositivo
- **Cero telemetría**: No enviamos ningún dato a ningún servidor
- **No hay cuentas**: No necesitas registrarte
- **No hay tracking**: No sabemos quién eres ni qué haces

Tu bienestar es privado y tuyo.

## 🚧 Roadmap Futuro

### Fase 2 (Post-MVP)
- [ ] Integración con Google Calendar
- [ ] Mood Tracker integrado
- [ ] Rutinas contextuales automáticas (detectar tipo de día)
- [ ] Modo offline como PWA (instalar en escritorio/móvil)
- [ ] Notificaciones opcionales

### Fase 3
- [ ] Biblioteca de actividades con instrucciones paso a paso
- [ ] Modo colaborativo (compartir plantillas)
- [ ] Estadísticas avanzadas
- [ ] Exportar a PDF/imagen

## 💡 Tips y Trucos

### Para Empezar

1. **No intentes crear la rutina perfecta** el primer día
2. **Carga una plantilla** y modifícala
3. **Empieza con 5-6 bloques**, no 15
4. **Observa durante 1 semana** qué funciona
5. **Itera** y ajusta

### Para Mantenerlo

- **Revisa tu rutina** los domingos para la semana
- **Ten 2-3 plantillas**: laboral, fin de semana, recuperación
- **No te obsesiones** con completar todo
- **Usa momentos de dopamina** cuando sientas agotamiento

### Si No Funciona

- ¿Muy ambicioso? → Reduce bloques
- ¿Muy rígido? → Marca más como "opcionales"
- ¿Te genera ansiedad? → Usa modo ADHD simplificado
- ¿No lo sigues? → Quizá necesitas menos estructura, no más

## 🐛 Problemas Comunes

### "La aplicación no guarda mis datos"

- Verifica que no estés en **modo incógnito/privado**
- El navegador debe permitir localStorage
- Si usas extensiones de privacidad, pueden bloquearlo

### "Perdí mis rutinas"

- Si borraste caché del navegador, se pierden
- **Solución**: Exporta backups regularmente
- Guarda el JSON en Drive/Dropbox

### "El drag & drop no funciona"

- En móvil puede ser impreciso
- Usa botón "Cargar Plantilla" en su lugar
- O añade bloques y edítalos después

### "Quiero cambiar el orden de los bloques"

- Por ahora: elimina y vuelve a crear
- Feature futura: reordenar con drag & drop

## 📞 Soporte

Esta es una aplicación de código abierto y offline.

**No hay soporte técnico oficial**, pero puedes:
- Ver el código fuente (todos los archivos están comentados)
- Modificarla según tus necesidades
- Reportar bugs (si la compartes en GitHub)

---

## 👨‍💻 Guías de Desarrollo

Si quieres mejorar o personalizar la aplicación usando Claude Code:

### 📚 Documentación Disponible:

1. **[GUIA_DESARROLLO_COMPLETA.md](GUIA_DESARROLLO_COMPLETA.md)**
   - Guía paso a paso para trabajar desde cualquier PC
   - Instalación inicial de herramientas
   - Flujo de trabajo diario con Git y GitHub
   - Verificación y seguridad
   - Solución de problemas comunes

2. **[REFERENCIA_RAPIDA.md](REFERENCIA_RAPIDA.md)**
   - Comandos esenciales en una página
   - Checklist de verificación
   - Flujo completo en 5 minutos
   - Para tener impreso mientras trabajas

3. **[EJEMPLOS_PRACTICOS.md](EJEMPLOS_PRACTICOS.md)**
   - Ejemplos reales de cambios comunes
   - Cómo pedir mejoras a Claude Code
   - Plantillas de comunicación
   - Casos de uso específicos

### 🌐 URL Pública del Proyecto:

```
https://sofrutoficina.github.io/routine-builder/
```

### 🔗 Repositorio en GitHub:

```
https://github.com/sofrutoficina/routine-builder
```

---

## 📄 Licencia

Creado para promover bienestar y autocuidado.
Úsala, modifícala, compártela libremente.

---

## 🎉 ¡Disfrútala!

Recuerda: El objetivo no es la rutina perfecta, sino **días más balanceados** que te permitan ser productivo **de forma sostenible** mientras priorizas tu bienestar.

**Tu salud mental es más importante que completar tareas.**

✨ Que tengas excelentes rutinas ✨
