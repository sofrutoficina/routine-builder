# 📱 Cómo Instalar Routine Builder en Android

## 🎯 Qué es una PWA (Progressive Web App)

Routine Builder es una **PWA**, lo que significa que puedes instalarla en tu Android como si fuera una app nativa:

✅ **Icono en tu pantalla de inicio**
✅ **Funciona offline (sin internet)**
✅ **No ocupa espacio como una app normal**
✅ **Sin Google Play Store**
✅ **Actualizaciones automáticas**

---

## 🚀 Método 1: Instalar desde Chrome (Recomendado)

### Paso 1: Abrir la App en Chrome

1. Abre **Google Chrome** en tu Android
2. Navega a la URL donde está alojada la app

   **Opciones:**
   - Si está en un servidor local: `http://[IP-de-tu-PC]:8000`
   - Si la subiste a GitHub Pages: `https://tu-usuario.github.io/routine-builder`
   - Si está en Netlify/Vercel: Tu URL personalizada

### Paso 2: Instalar

1. Una vez cargada la app, verás un **banner** en la parte inferior que dice:
   ```
   "Añadir Routine Builder a la pantalla de inicio"
   ```

2. Click en **"Añadir"** o **"Instalar"**

3. Confirma en el popup

4. ¡Listo! Verás el icono en tu pantalla de inicio

### Paso 3: Alternativa si no aparece el banner

Si no ves el banner automático:

1. Abre el **menú de Chrome** (3 puntos arriba a la derecha)
2. Busca la opción: **"Añadir a pantalla de inicio"** o **"Instalar app"**
3. Click y confirma
4. El icono aparecerá en tu escritorio

---

## 🌐 Método 2: Desde Firefox (Alternativo)

1. Abre **Firefox** en Android
2. Ve a la URL de la app
3. Menu (3 puntos) → **"Instalar"** o **"Añadir a inicio"**
4. Confirma

---

## 📶 Método 3: Crear Acceso Directo Manual

Si tu navegador no soporta PWA:

### Desde Chrome:

1. Abre la app en Chrome
2. Menu (⋮) → **"Añadir a la pantalla de inicio"**
3. Edita el nombre si quieres
4. Click "Añadir"

**Nota:** Este método crea un acceso directo, no una instalación completa PWA.

---

## ⚙️ Configurar para Uso Óptimo

### Permitir Funcionamiento Offline

1. Abre la app al menos **UNA VEZ con internet**
2. El Service Worker se descargará automáticamente
3. Después puedes usarla **sin conexión**

### Permisos Recomendados

Cuando Chrome te pregunte, acepta:

- ✅ **Almacenamiento**: Para guardar tus rutinas localmente
- ✅ **Pantalla de inicio**: Para crear el icono
- ❌ **Notificaciones**: Opcional (puedes activar después)

---

## 🎨 Personalizar el Icono

La app usa el icono predeterminado. Para personalizarlo:

1. Ve a la carpeta `icons/` del proyecto
2. Sigue las instrucciones en `CREAR_ICONOS.txt`
3. Reemplaza los archivos icon-*.png
4. Vuelve a instalar la app

---

## 🔧 Solución de Problemas

### ❌ "No aparece la opción de instalar"

**Posibles causas:**

1. **No estás usando HTTPS**
   - La PWA requiere HTTPS (excepto en localhost)
   - Usa GitHub Pages, Netlify o Vercel para alojar
   - O usa un servidor con certificado SSL

2. **Falta el manifest.json**
   - Verifica que existe: `/manifest.json`
   - Abre DevTools → Application → Manifest para ver errores

3. **Service Worker no registrado**
   - Abre DevTools → Console
   - Busca mensaje: "✅ Service Worker registrado"
   - Si no aparece, revisa service-worker.js

### ❌ "La app se abre en el navegador, no standalone"

- Asegúrate de abrir desde el **icono en pantalla de inicio**
- No desde el navegador
- Si persiste: desinstala y vuelve a instalar

### ❌ "No funciona offline"

1. Verifica que el Service Worker está activo:
   - Chrome: `chrome://serviceworker-internals/`
   - Busca tu URL y verifica estado "activated"

2. Abre la app con internet al menos UNA VEZ
3. El caché se creará automáticamente

### ❌ "Los cambios no se reflejan después de actualizar"

El Service Worker cachea archivos. Para forzar actualización:

1. Chrome → Menú → **"Información de la app"**
2. **"Almacenamiento"** → **"Borrar datos"**
3. Vuelve a abrir la app
4. O en DevTools → Application → Service Workers → **"Update"**

---

## 🌐 Alojar la App para Acceso Remoto

Para acceder desde tu Android, necesitas que la app esté accesible en una URL:

### Opción 1: Servidor Local en Red

```bash
# En tu PC (WSL/Ubuntu):
cd /home/sofrutoficina/routine-builder
python3 -m http.server 8000 --bind 0.0.0.0

# Encuentra tu IP local:
ip addr show | grep inet

# Desde Android:
# Abre Chrome y ve a: http://[IP-de-tu-PC]:8000
```

**Ejemplo:** Si tu IP es `192.168.1.100`:
```
http://192.168.1.100:8000
```

### Opción 2: GitHub Pages (Gratis, HTTPS)

1. Crea repositorio en GitHub
2. Sube todos los archivos
3. Ve a: Settings → Pages → Source: main branch
4. Espera 2-3 minutos
5. Tu URL será: `https://tu-usuario.github.io/routine-builder/`

### Opción 3: Netlify (Gratis, muy fácil)

1. Ve a: https://www.netlify.com/
2. Arrastra la carpeta `routine-builder/` a la página
3. Obtienes URL automática: `https://tu-app.netlify.app`
4. ¡Listo!

### Opción 4: Vercel (Gratis, rápido)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desde la carpeta del proyecto:
cd routine-builder
vercel

# Sigue los pasos
# Te dará una URL: https://routine-builder.vercel.app
```

---

## ✨ Ventajas de la PWA en Android

### vs App Nativa (Play Store)

| **PWA** | **App Nativa** |
|---------|----------------|
| ✅ No ocupa mucho espacio | ❌ 50-100MB+ |
| ✅ Actualizaciones automáticas | ❌ Debes actualizar manual |
| ✅ Sin intermediarios (Play Store) | ❌ Sujeto a políticas de Google |
| ✅ Funciona offline | ✅ También puede |
| ✅ Un solo código (web + móvil) | ❌ Código separado |

### vs Sitio Web Normal

| **PWA Instalada** | **Web en Navegador** |
|-------------------|----------------------|
| ✅ Icono en inicio | ❌ Debes buscar URL |
| ✅ Fullscreen | ❌ Con barra navegador |
| ✅ Notificaciones | ❌ Limitadas |
| ✅ Funciona offline | ❌ Necesita internet |
| ✅ Más rápida (caché) | ❌ Carga desde red |

---

## 📸 Screenshots: Proceso de Instalación

### Pantalla 1: Banner de Instalación
```
┌─────────────────────────────────┐
│  Routine Builder                │
│                                 │
│  ¿Añadir a pantalla de inicio?  │
│                                 │
│  [Cancelar]  [Añadir]          │
└─────────────────────────────────┘
```

### Pantalla 2: Confirmación
```
┌─────────────────────────────────┐
│  ✨ Routine Builder             │
│                                 │
│  Se añadirá a tu pantalla       │
│  de inicio                      │
│                                 │
│  [Cancelar]  [Añadir]          │
└─────────────────────────────────┘
```

### Pantalla 3: Icono en Escritorio
```
┌─────────────────────────────────┐
│                                 │
│  [Chrome] [Maps] [✨ Routine]  │
│                                 │
│  [WhatsApp] [Gmail] [Fotos]    │
│                                 │
└─────────────────────────────────┘
```

---

## 🎯 Checklist de Instalación

Antes de instalar, verifica:

- [ ] La app está accesible en una URL (local o remota)
- [ ] Usas Chrome o Firefox en Android
- [ ] Existe el archivo `manifest.json`
- [ ] Existe el archivo `service-worker.js`
- [ ] La app se carga correctamente en el navegador
- [ ] (Opcional) Tienes iconos en la carpeta `icons/`

---

## 🆘 ¿Necesitas Ayuda?

### Comprobar que la PWA está lista:

1. Abre la app en Chrome Desktop
2. Abre DevTools (F12)
3. Ve a "**Application**" o "**Aplicación**"
4. Revisa:
   - **Manifest**: Debe aparecer sin errores
   - **Service Workers**: Debe estar "activated"

### Test de Lighthouse

1. DevTools → **Lighthouse**
2. Selecciona: "**Progressive Web App**"
3. Click "**Generate report**"
4. Debe pasar todas las checks de PWA

---

## 📱 Uso Después de Instalar

### Abrir la App

- Click en el icono de la pantalla de inicio
- Se abre en **modo standalone** (sin barra del navegador)
- Funciona exactamente igual que web

### Actualizar la App

- Las actualizaciones son **automáticas**
- La próxima vez que abras, se descargará la versión nueva
- No necesitas reinstalar

### Desinstalar

**Método 1:**
1. Mantén presionado el icono
2. "**Información de la app**" o "**Desinstalar**"

**Método 2:**
1. Ajustes de Android
2. Aplicaciones
3. Busca "Routine Builder"
4. Desinstalar

---

## ✨ ¡Listo!

Ahora tienes Routine Builder instalada en tu Android como una app nativa.

**Funciona:**
- ✅ Sin internet (después de primera carga)
- ✅ Con todos tus datos guardados localmente
- ✅ Rápida y fluida
- ✅ Con icono personalizado en tu pantalla

¡Disfruta creando rutinas balanceadas desde tu móvil! 🎉
