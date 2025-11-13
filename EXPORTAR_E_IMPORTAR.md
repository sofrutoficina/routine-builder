# 📦 Exportar e Importar Proyecto a Otro PC

## 🎯 Ubicación del Proyecto Comprimido

El proyecto completo está comprimido en:

**Archivo:** `/home/sofrutoficina/routine-builder-completo.tar.gz`
**Tamaño:** ~38 KB (muy ligero!)

---

## 📤 EXPORTAR desde Este PC

### Opción 1: Copiar Archivo Comprimido (Recomendado)

#### Desde WSL a Windows:

```bash
# El archivo está en:
/home/sofrutoficina/routine-builder-completo.tar.gz

# Copiarlo a tu Escritorio de Windows:
cp /home/sofrutoficina/routine-builder-completo.tar.gz /mnt/c/Users/usuari/Desktop/
```

Ahora tienes el archivo en:
`C:\Users\usuari\Desktop\routine-builder-completo.tar.gz`

#### Desde Windows:

1. Abre el Explorador de Archivos
2. Escribe en la barra: `\\wsl$\Ubuntu\home\sofrutoficina\`
3. Copia el archivo `routine-builder-completo.tar.gz` a USB, OneDrive, Google Drive, etc.

---

### Opción 2: Copiar Carpeta Completa (Sin Comprimir)

```bash
# Copiar toda la carpeta a Windows:
cp -r /home/sofrutoficina/routine-builder /mnt/c/Users/usuari/Desktop/
```

Ahora puedes copiar la carpeta desde:
`C:\Users\usuari\Desktop\routine-builder\`

---

### Opción 3: Subir a GitHub (Si tienes cuenta)

```bash
cd /home/sofrutoficina/routine-builder

# Inicializar Git
git init
git add .
git commit -m "Routine Builder - Proyecto completo con PWA"

# Crear repo en GitHub y subir
git branch -M main
git remote add origin https://github.com/TU-USUARIO/routine-builder.git
git push -u origin main
```

Luego en el otro PC:
```bash
git clone https://github.com/TU-USUARIO/routine-builder.git
```

---

### Opción 4: Usar Servicios en la Nube

#### Google Drive:
1. Sube `routine-builder-completo.tar.gz` a Drive
2. Descárgalo en el otro PC

#### Dropbox / OneDrive / WeTransfer:
Similar a Google Drive

#### Email:
- El archivo pesa solo 38 KB
- Puedes enviártelo por email

---

## 📥 IMPORTAR en el Nuevo PC

### Si el Nuevo PC tiene Linux/WSL/Mac:

```bash
# 1. Copiar el archivo a tu home
cd ~

# 2. Descomprimir
tar -xzf routine-builder-completo.tar.gz

# 3. Verificar que se descomprimió
ls -la routine-builder/

# 4. Entrar al proyecto
cd routine-builder

# 5. Abrir la app
python3 -m http.server 8000

# 6. Abrir en navegador: http://localhost:8000
```

---

### Si el Nuevo PC tiene Windows (Sin WSL):

#### Opción A: Usar Descompresor (7-Zip)

1. Descarga e instala **7-Zip**: https://www.7-zip.org/
2. Click derecho en `routine-builder-completo.tar.gz`
3. **7-Zip → Extraer aquí**
4. Se creará la carpeta `routine-builder/`

#### Opción B: Usar Python en Windows

```cmd
# Asegúrate de tener Python instalado
python --version

# Navega a la carpeta
cd routine-builder

# Inicia servidor
python -m http.server 8000

# Abre: http://localhost:8000
```

#### Opción C: Usar Node.js

```cmd
# Si tienes Node.js instalado
npx http-server

# O instalar http-server globalmente
npm install -g http-server
http-server
```

#### Opción D: Abrir Directamente

1. Descomprime la carpeta
2. Haz doble click en `index.html`
3. Se abre en tu navegador
4. ✅ **Funciona**, pero algunas funcionalidades PWA requieren servidor

---

## 🔄 Transferencia Rápida entre PCs

### Método 1: USB

```
1. Copia routine-builder-completo.tar.gz a USB
2. Conecta USB en el otro PC
3. Copia archivo
4. Descomprime
5. ¡Listo!
```

### Método 2: Red Local (Si están en la misma WiFi)

#### PC Origen (este PC):

```bash
# Iniciar servidor HTTP en carpeta padre
cd /home/sofrutoficina
python3 -m http.server 8080

# Encontrar tu IP
hostname -I
# Ejemplo: 192.168.1.100
```

#### PC Destino:

```
1. Abre navegador
2. Ve a: http://192.168.1.100:8080
3. Descarga: routine-builder-completo.tar.gz
4. Descomprime
```

### Método 3: Compartir por Red Windows

Si estás en Windows, puedes compartir la carpeta y acceder desde otro PC en red.

---

## ✅ Verificar que TODO se Transfirió

Después de importar, verifica que tienes todos estos archivos:

```bash
cd routine-builder
ls -la
```

**Debes ver:**
```
├── index.html
├── manifest.json
├── service-worker.js
├── css/
│   ├── main.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── templates.js
│   └── dopamine.js
├── icons/
│   ├── icon.svg
│   └── CREAR_ICONOS.txt
├── README.md
├── INSTRUCCIONES_RAPIDAS.txt
├── COMO_ABRIR_EN_WINDOWS.txt
├── INSTALAR_EN_ANDROID.md
└── EXPORTAR_E_IMPORTAR.md (este archivo)
```

**Total archivos esperados:** 15+

---

## 🚀 Primer Uso en el Nuevo PC

### Linux/Mac/WSL:

```bash
cd routine-builder
python3 -m http.server 8000
# Abre: http://localhost:8000
```

### Windows (sin WSL):

```cmd
cd routine-builder
python -m http.server 8000
REM Abre: http://localhost:8000
```

### O simplemente:

```
Doble click en index.html
```

---

## 📱 Si Quieres Usarlo en Android/Móvil

Después de transferir al nuevo PC:

### Opción 1: Desde Red Local

```bash
# En el nuevo PC
cd routine-builder
python3 -m http.server 8000 --bind 0.0.0.0

# Encuentra IP del PC
hostname -I  # En Linux
ipconfig     # En Windows

# En tu móvil Android
# Chrome → http://[IP-DEL-PC]:8000
# Ejemplo: http://192.168.1.105:8000
```

### Opción 2: Subir a Internet

Ver sección "Subir a GitHub" arriba, o usar Netlify/Vercel.

---

## 🔒 Qué Incluye el Archivo

El archivo `routine-builder-completo.tar.gz` incluye:

✅ **Todo el código fuente:**
- HTML, CSS, JavaScript
- Manifest.json
- Service Worker

✅ **Toda la documentación:**
- README completo
- Instrucciones de uso
- Guías de instalación

✅ **Configuración PWA:**
- Iconos
- Manifest
- Service Worker

✅ **Sin dependencias externas:**
- No requiere npm install
- No requiere instalaciones adicionales
- Solo necesitas un navegador web

❌ **NO incluye:**
- Datos de usuario (se guardan en localStorage del navegador)
- Git history
- Archivos temporales

---

## 💾 Transferir DATOS de Usuario

Si quieres llevar también TUS rutinas y plantillas personalizadas:

### En el PC Original:

1. Abre la app: http://localhost:8000
2. Ve a **Ajustes**
3. Click **"📥 Exportar Rutinas"**
4. Se descarga: `routine-builder-backup-FECHA.json`
5. Guarda este archivo

### En el PC Nuevo:

1. Abre la app
2. Ve a **Ajustes**
3. Click **"📤 Importar Rutinas"**
4. Selecciona el archivo JSON
5. ✅ Tus datos se restauran

---

## 🛠️ Solución de Problemas

### Error: "Python no encontrado"

**Windows:**
```
1. Descarga Python: https://www.python.org/downloads/
2. Instala marcando "Add to PATH"
3. Reinicia terminal
4. Intenta de nuevo
```

**Linux:**
```bash
sudo apt-get install python3
```

### Error: "tar no encontrado" (Windows)

Usa **7-Zip** o **WinRAR** para descomprimir `.tar.gz`

### Error al descomprimir

```bash
# Intenta con:
tar -xzf routine-builder-completo.tar.gz

# O si no funciona:
gunzip routine-builder-completo.tar.gz
tar -xf routine-builder-completo.tar
```

### La app no abre

1. Verifica que todos los archivos estén presentes
2. Intenta abrir `index.html` directamente
3. O usa un servidor HTTP (recomendado)

---

## 📋 Checklist de Transferencia

- [ ] Archivo `routine-builder-completo.tar.gz` copiado
- [ ] Transferido a USB / nube / email
- [ ] Archivo en el nuevo PC
- [ ] Descomprimido correctamente
- [ ] Verificados todos los archivos (15+)
- [ ] Probado abrir `index.html`
- [ ] O probado con servidor HTTP
- [ ] App funciona correctamente
- [ ] (Opcional) Datos de usuario importados

---

## 🎯 Resumen Rápido

**Para llevar el proyecto a otro PC:**

1. **Copia el archivo:** `routine-builder-completo.tar.gz` (38 KB)
2. **Llévalo por:** USB / Email / Drive / GitHub
3. **En el nuevo PC:** Descomprime
4. **Abre:** `python3 -m http.server 8000`
5. **Navega a:** http://localhost:8000
6. ✅ **¡Listo!**

---

## 💡 Recomendación

**La forma MÁS FÁCIL:**

1. Sube el proyecto a **GitHub** (gratis, público o privado)
2. En cualquier PC: `git clone https://github.com/tu-usuario/routine-builder.git`
3. Siempre tendrás la última versión
4. Puedes trabajar desde cualquier dispositivo

**Bonus:** Si subes a GitHub Pages, también tienes URL pública para móvil!

---

## 📞 ¿Necesitas el Archivo?

El archivo comprimido está aquí:

**Linux/WSL:**
`/home/sofrutoficina/routine-builder-completo.tar.gz`

**Windows:**
`\\wsl$\Ubuntu\home\sofrutoficina\routine-builder-completo.tar.gz`

O copia a tu escritorio:
```bash
cp /home/sofrutoficina/routine-builder-completo.tar.gz /mnt/c/Users/usuari/Desktop/
```

---

✨ **¡El proyecto es 100% portable y funciona en cualquier PC!** ✨

No importa si es Windows, Mac o Linux - funciona en todos.
