# 🚀 Guía Completa de Desarrollo con Claude Code
## Para Personas Sin Conocimientos de Programación

Esta guía te enseña paso a paso cómo trabajar en tu proyecto desde cualquier PC usando Claude Code, GitHub y manteniendo tu aplicación funcionando sin errores.

---

## 📋 Índice

1. [Configuración Inicial (Primera Vez en un PC Nuevo)](#1-configuración-inicial)
2. [Flujo de Trabajo Diario](#2-flujo-de-trabajo-diario)
3. [Cómo Pedir Mejoras a Claude Code](#3-cómo-pedir-mejoras-a-claude-code)
4. [Verificación y Seguridad](#4-verificación-y-seguridad)
5. [Subir Cambios a GitHub](#5-subir-cambios-a-github)
6. [Solución de Problemas](#6-solución-de-problemas)
7. [Mejores Prácticas](#7-mejores-prácticas)

---

# 1. Configuración Inicial
## (Primera vez en un PC nuevo)

### 📦 Paso 1.1: Instalar Software Necesario

#### En Windows:

**A. Instalar WSL (Windows Subsystem for Linux):**

```powershell
# 1. Abre PowerShell como Administrador:
#    - Click derecho en botón de Windows
#    - Selecciona "Windows PowerShell (Admin)" o "Terminal (Admin)"

# 2. Ejecuta este comando:
wsl --install

# 3. Reinicia tu PC cuando te lo pida

# 4. Después del reinicio, abre "Ubuntu" desde el menú de inicio
#    Te pedirá crear usuario y contraseña (IMPORTANTE: anótalos)
```

**B. Instalar Git en WSL:**

```bash
# En la terminal de Ubuntu, ejecuta:
sudo apt-get update
sudo apt-get install git
```

**C. Instalar Claude Code:**

```bash
# Sigue las instrucciones en: https://claude.com/claude-code
# O usa el instalador oficial de Anthropic
```

---

### 🔑 Paso 1.2: Configurar Git y GitHub

**A. Configurar tu identidad en Git:**

```bash
# Reemplaza con tu información:
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

**B. Configurar credenciales de GitHub:**

Tienes dos opciones:

**Opción 1: Token de Acceso Personal (Recomendado)**

1. Ve a GitHub: https://github.com/settings/tokens
2. Click en "Generate new token" → "Generate new token (classic)"
3. Dale un nombre: "Claude Code - Routine Builder"
4. Marca estos permisos:
   - ✅ `repo` (todos los sub-items)
   - ✅ `workflow`
5. Click en "Generate token"
6. **⚠️ COPIA EL TOKEN INMEDIATAMENTE** (no podrás verlo de nuevo)
7. Guárdalo en un lugar seguro (como un gestor de contraseñas)

**Opción 2: GitHub CLI (Más fácil)**

```bash
# Instalar GitHub CLI
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update
sudo apt install gh

# Autenticarte
gh auth login
# Sigue las instrucciones en pantalla
```

---

### 📥 Paso 1.3: Clonar el Proyecto

```bash
# 1. Ve a tu directorio home
cd ~

# 2. Clona el repositorio
git clone https://github.com/sofrutoficina/routine-builder.git

# 3. Entra al proyecto
cd routine-builder

# 4. Verifica que todo está correcto
ls -la
# Deberías ver: index.html, css/, js/, etc.
```

---

### ✅ Paso 1.4: Verificar que Todo Funciona

```bash
# 1. Inicia el servidor local
python3 -m http.server 8000

# 2. Abre tu navegador y ve a:
#    http://localhost:8000

# 3. Verifica que la aplicación carga correctamente

# 4. Para detener el servidor: Ctrl + C en la terminal
```

---

# 2. Flujo de Trabajo Diario
## Cada vez que quieras trabajar en el proyecto

### 🎯 Pasos Cada Día:

#### **Paso 2.1: Abrir Terminal y Navegar al Proyecto**

```bash
# En Windows:
# 1. Abre "Ubuntu" desde el menú de inicio
# 2. Navega al proyecto:
cd ~/routine-builder

# 3. Verifica que estás en el lugar correcto:
pwd
# Debe mostrar: /home/TU-USUARIO/routine-builder
```

---

#### **Paso 2.2: Actualizar con Última Versión de GitHub**

**⚠️ MUY IMPORTANTE: Siempre haz esto ANTES de empezar a trabajar**

```bash
# 1. Asegúrate de estar en el branch main
git checkout main

# 2. Descarga los últimos cambios de GitHub
git pull origin main

# Deberías ver:
# - "Already up to date" (ya estás actualizado), o
# - Lista de archivos actualizados
```

**Si aparece un error de conflicto:**

```bash
# No te preocupes, este comando descarta tus cambios locales y usa la versión de GitHub
git reset --hard origin/main
git pull origin main
```

---

#### **Paso 2.3: Crear un Branch de Trabajo**

**¿Por qué crear un branch?**
- Mantiene el código principal (`main`) siempre funcional
- Puedes experimentar sin romper nada
- Si algo sale mal, simplemente eliminas el branch

```bash
# Crear un branch nuevo con un nombre descriptivo
# Usa nombres como: mejora-interfaz, nuevo-boton, fix-error-guardado

git checkout -b nombre-de-tu-mejora

# Ejemplo:
git checkout -b mejora-colores-boton

# Verifica que estás en el branch correcto:
git branch
# Debe aparecer un * al lado de tu nuevo branch
```

---

#### **Paso 2.4: Iniciar Claude Code**

```bash
# En la terminal, dentro del proyecto, ejecuta:
claude

# O si usas otro comando para abrir Claude Code, úsalo aquí
```

---

# 3. Cómo Pedir Mejoras a Claude Code
## Comunicación efectiva con Claude

### 🎨 Ejemplos de Peticiones Efectivas:

#### ✅ **BIEN** - Peticiones claras y específicas:

```
"Quiero cambiar el color del botón 'Guardar Rutina' de azul a verde"

"Añade un botón 'Duplicar' al lado de cada rutina guardada"

"El texto 'Bienvenido' está muy pequeño, aumenta el tamaño"

"Cuando hago click en 'Cargar Plantilla', no pasa nada. ¿Puedes revisar por qué?"

"Quiero que los bloques de 'Descanso' tengan un icono de luna 🌙"
```

#### ❌ **MAL** - Peticiones ambiguas:

```
"Mejora la app" (¿qué quieres mejorar exactamente?)

"Haz que se vea mejor" (¿qué aspecto específicamente?)

"Algo no funciona" (¿qué cosa no funciona?)
```

---

### 📝 Estructura Recomendada para Pedir Cambios:

```
1. QUÉ quieres cambiar:
   "El botón de 'Guardar'"

2. DÓNDE está:
   "En la pestaña 'Hoy', parte superior derecha"

3. QUÉ quieres que haga:
   "Quiero que sea más grande y de color verde"

4. (Opcional) POR QUÉ:
   "Porque no lo veo bien en móvil"
```

**Ejemplo completo:**

```
Hola Claude, quiero hacer un cambio en la aplicación:

- QUÉ: El botón "Guardar Rutina"
- DÓNDE: En la pestaña "Hoy", arriba a la derecha
- CAMBIO: Hacerlo más grande (el doble de tamaño) y cambiar el color a verde
- RAZÓN: Es difícil verlo en mi móvil

¿Puedes ayudarme?
```

---

### 🛡️ Siempre Pide Verificación:

Después de cada cambio, pide esto:

```
"Claude, antes de guardar los cambios:
1. ¿Puedes probar que la app sigue funcionando?
2. ¿Hay algún error en el código?
3. ¿Este cambio puede romper algo más?"
```

---

# 4. Verificación y Seguridad
## Asegúrate de que TODO funciona antes de subir cambios

### ✅ Checklist de Verificación OBLIGATORIO:

Después de cada cambio que haga Claude, sigue estos pasos:

#### **Paso 4.1: Probar Localmente**

```bash
# 1. Inicia el servidor local
python3 -m http.server 8000

# 2. Abre en navegador: http://localhost:8000

# 3. Prueba TODAS estas funcionalidades:
```

**📋 Lista de Pruebas:**

- [ ] **Página carga correctamente** (no hay pantalla blanca)
- [ ] **Pestañas funcionan:** "Hoy", "Momentos", "Ajustes"
- [ ] **Crear bloques:** Arrastra un bloque al calendario
- [ ] **Editar bloques:** Click en un bloque y edita título/hora
- [ ] **Eliminar bloques:** Click en ❌ de un bloque
- [ ] **Cargar plantilla:** Click en "Cargar Plantilla" y selecciona una
- [ ] **Guardar rutina:** Click en "Guardar Rutina"
- [ ] **Marcar completado:** Doble click en un bloque
- [ ] **Gráfico de balance:** Aparece en la parte inferior
- [ ] **Exportar datos:** Ve a Ajustes → "Exportar Rutinas"
- [ ] **Importar datos:** Ve a Ajustes → "Importar Rutinas"
- [ ] **Momentos de Dopamina:** Filtros funcionan (5min, 10min, 15min)
- [ ] **Responsive:** Abre en móvil o reduce tamaño de ventana

**⚠️ Si ALGO no funciona, NO subas los cambios**

---

#### **Paso 4.2: Revisar la Consola del Navegador**

```
1. Abre la consola del navegador:
   - Chrome/Edge: F12 o Ctrl+Shift+I
   - Firefox: F12

2. Ve a la pestaña "Console"

3. Busca errores en ROJO

4. Si hay errores:
   - Copia el error
   - Dile a Claude: "Tengo este error: [pega el error]"
   - Claude te ayudará a arreglarlo
```

---

#### **Paso 4.3: Pedir a Claude que Revise**

```
"Claude, antes de guardar estos cambios en GitHub:
1. ¿Puedes revisar que no haya errores en el código?
2. ¿Puedes probar todas las funcionalidades principales?
3. ¿Este cambio puede afectar algo más que no hemos probado?"
```

---

#### **Paso 4.4: Hacer Backup Antes de Subir**

**Siempre crea un backup local antes de subir cambios importantes:**

```bash
# Crea un backup de la versión actual
cd ~
tar -czf routine-builder-backup-$(date +%Y%m%d).tar.gz routine-builder/

# Verifica que se creó
ls -lh routine-builder-backup-*.tar.gz
```

---

# 5. Subir Cambios a GitHub
## Proceso seguro para guardar tu trabajo

### 🔄 Paso 5.1: Verificar Qué Cambió

```bash
# Ver qué archivos cambiaron
git status

# Ver los cambios específicos
git diff

# Si hay muchos cambios, verlos uno por uno:
git diff ruta/del/archivo.js
```

---

### 📝 Paso 5.2: Preparar los Cambios (Staging)

```bash
# Opción 1: Agregar todos los cambios
git add .

# Opción 2: Agregar archivos específicos (más seguro)
git add index.html
git add css/main.css
git add js/app.js

# Verificar qué se agregó
git status
# Los archivos en verde están listos para commit
```

---

### 💾 Paso 5.3: Crear un Commit Descriptivo

**¿Qué es un commit?**
Un "punto de guardado" con una descripción de qué cambiaste.

**Estructura del mensaje de commit:**

```
Título corto (máximo 50 caracteres)

Descripción detallada:
- Qué cambiaste
- Por qué lo cambiaste
- Qué funcionalidades probaste
```

**Ejemplo:**

```bash
git commit -m "Mejora: Aumentar tamaño del botón Guardar Rutina

- Aumentado el tamaño del botón de 40px a 80px de alto
- Cambiado color de azul a verde (#4ade80)
- Añadido efecto hover más visible
- Probado en: escritorio, móvil y tablet
- Todas las funcionalidades principales funcionan correctamente

Funcionalidades probadas:
✅ Crear bloques
✅ Editar bloques
✅ Guardar rutinas
✅ Cargar plantillas
✅ Exportar/Importar
✅ Responsive en móvil"
```

**Comando corto (para cambios pequeños):**

```bash
git commit -m "Fix: Corregir color del botón Guardar en modo oscuro"
```

---

### 🧪 Paso 5.4: Probar en el Branch Antes de Fusionar

**IMPORTANTE: Antes de fusionar con `main`, prueba que todo funcione**

```bash
# 1. Asegúrate de estar en tu branch de trabajo
git branch
# Debe mostrar un * al lado de tu branch (ej: * mejora-colores-boton)

# 2. Inicia el servidor y prueba TODO de nuevo
python3 -m http.server 8000

# 3. Ve a http://localhost:8000 y prueba TODAS las funcionalidades

# 4. Si todo funciona, continúa al siguiente paso
# 5. Si algo no funciona, arréglalo y haz otro commit
```

---

### 🔀 Paso 5.5: Fusionar con Main (Solo si TODO funciona)

```bash
# 1. Cambia al branch main
git checkout main

# 2. Actualiza main con la última versión de GitHub
git pull origin main

# 3. Fusiona tu branch de trabajo
git merge nombre-de-tu-mejora

# Ejemplo:
git merge mejora-colores-boton

# 4. Si hay conflictos (archivos que no se pueden fusionar automáticamente):
#    Claude Code te ayudará a resolverlos. Dile:
#    "Claude, tengo conflictos de merge. ¿Puedes ayudarme?"
```

---

### ⬆️ Paso 5.6: Subir a GitHub

```bash
# Subir los cambios al repositorio remoto
git push origin main

# Deberías ver algo como:
# Enumerating objects: 5, done.
# Counting objects: 100% (5/5), done.
# ...
# To https://github.com/sofrutoficina/routine-builder.git
#    abc1234..def5678  main -> main
```

**⚠️ Si aparece un error de autenticación:**

Usa tu token de acceso personal:

```bash
# Formato:
git push https://TU-USUARIO:TU-TOKEN@github.com/sofrutoficina/routine-builder.git main

# Ejemplo (reemplaza con tus datos):
git push https://sofrutoficina:ghp_TuTokenAqui123456@github.com/sofrutoficina/routine-builder.git main
```

---

### ✅ Paso 5.7: Verificar en GitHub Pages (CRÍTICO)

**Espera 2-3 minutos para que GitHub Pages se actualice**

```bash
# 1. Abre tu navegador

# 2. Ve a la URL pública:
https://sofrutoficina.github.io/routine-builder/

# 3. Forzar recarga (limpia caché):
#    - Chrome/Edge: Ctrl + Shift + R
#    - Firefox: Ctrl + F5
#    - Mac: Cmd + Shift + R

# 4. Prueba TODAS las funcionalidades de nuevo en la versión pública

# 5. Si algo no funciona:
#    - Revierte los cambios (ver sección "Solución de Problemas")
#    - Arregla el error localmente
#    - Vuelve a subir
```

---

### 🗑️ Paso 5.8: Limpiar el Branch de Trabajo

```bash
# Una vez que todo funciona correctamente, puedes eliminar el branch:

# 1. Asegúrate de estar en main
git checkout main

# 2. Elimina el branch local
git branch -d nombre-de-tu-mejora

# Ejemplo:
git branch -d mejora-colores-boton
```

---

# 6. Solución de Problemas
## Qué hacer cuando algo sale mal

### 🆘 Problema 1: "Subí cambios y la app no funciona en GitHub Pages"

**Solución: Revertir al commit anterior**

```bash
# 1. Ver el historial de commits
git log --oneline
# Copia el código del commit anterior (ej: abc1234)

# 2. Volver al commit anterior
git reset --hard abc1234

# 3. Forzar la actualización en GitHub
git push -f origin main

# 4. Espera 2 minutos y verifica que la versión pública funciona

# 5. Ahora arregla el error localmente y vuelve a subir
```

---

### 🆘 Problema 2: "Git dice que hay conflictos"

**Solución: Pedir ayuda a Claude**

```bash
# 1. No hagas nada más

# 2. Copia el mensaje de error completo

# 3. Dile a Claude:
"Claude, tengo este error de Git:
[pega el error aquí]

¿Puedes ayudarme a resolverlo?"

# Claude te guiará paso a paso
```

---

### 🆘 Problema 3: "Perdí mis cambios"

**Solución: Recuperar desde el backup**

```bash
# 1. Ve a tu directorio home
cd ~

# 2. Lista los backups disponibles
ls -lh routine-builder-backup-*.tar.gz

# 3. Restaura el backup más reciente
tar -xzf routine-builder-backup-20250117.tar.gz

# 4. Reemplaza el proyecto actual
rm -rf routine-builder
mv routine-builder routine-builder
```

---

### 🆘 Problema 4: "La app funciona localmente pero no en GitHub Pages"

**Posibles causas y soluciones:**

```bash
# Causa 1: Rutas incorrectas
# Verifica que las rutas en tu código sean relativas, no absolutas
# ❌ MAL: /css/main.css
# ✅ BIEN: css/main.css o ./css/main.css

# Causa 2: Caché del navegador
# Limpia la caché: Ctrl + Shift + R

# Causa 3: GitHub Pages no se actualizó
# Espera 2-5 minutos más

# Causa 4: Error en el Service Worker
# Ve a: https://github.com/sofrutoficina/routine-builder/actions
# Verifica que el "workflow" se ejecutó correctamente
```

---

### 🆘 Problema 5: "No puedo hacer git push, dice authentication failed"

**Solución: Actualizar credenciales**

```bash
# Opción 1: Usar token en la URL
git remote set-url origin https://TU-USUARIO:TU-TOKEN@github.com/sofrutoficina/routine-builder.git

# Opción 2: Configurar credenciales con gh CLI
gh auth login

# Opción 3: Usar SSH (más seguro a largo plazo)
# Sigue la guía: https://docs.github.com/es/authentication/connecting-to-github-with-ssh
```

---

# 7. Mejores Prácticas
## Consejos para trabajar de forma segura

### ✅ SIEMPRE:

1. **Actualiza antes de empezar:**
   ```bash
   git pull origin main
   ```

2. **Trabaja en un branch separado:**
   ```bash
   git checkout -b nombre-descriptivo
   ```

3. **Prueba TODO localmente antes de subir:**
   - Carga la página
   - Prueba cada funcionalidad
   - Revisa la consola de errores

4. **Haz commits frecuentes con mensajes claros:**
   ```bash
   git commit -m "Descripción clara de qué cambiaste y por qué"
   ```

5. **Verifica la versión pública después de subir:**
   ```
   https://sofrutoficina.github.io/routine-builder/
   ```

6. **Haz backups regulares:**
   ```bash
   tar -czf routine-builder-backup-$(date +%Y%m%d).tar.gz routine-builder/
   ```

---

### ❌ NUNCA:

1. **No hagas `git push -f` en main** (a menos que sea para revertir un error crítico)

2. **No subas cambios sin probar** localmente primero

3. **No trabajes directamente en el branch main** (siempre usa un branch de trabajo)

4. **No ignores errores en la consola** del navegador

5. **No hagas múltiples cambios grandes de una vez** (hazlos uno por uno)

6. **No compartas tu token de GitHub** con nadie

---

### 🎯 Flujo de Trabajo Ideal:

```
1. Abrir terminal
   ↓
2. cd ~/routine-builder
   ↓
3. git pull origin main
   ↓
4. git checkout -b mejora-especifica
   ↓
5. Abrir Claude Code
   ↓
6. Pedir el cambio a Claude
   ↓
7. Probar localmente (python3 -m http.server 8000)
   ↓
8. ¿Todo funciona?
   → NO: Volver al paso 6
   → SÍ: Continuar
   ↓
9. git add .
   ↓
10. git commit -m "Mensaje descriptivo"
   ↓
11. git checkout main
   ↓
12. git pull origin main
   ↓
13. git merge mejora-especifica
   ↓
14. git push origin main
   ↓
15. Esperar 2 minutos
   ↓
16. Verificar en: https://sofrutoficina.github.io/routine-builder/
   ↓
17. ¿Todo funciona en la versión pública?
   → NO: Revertir (git reset --hard COMMIT-ANTERIOR)
   → SÍ: ¡Éxito! 🎉
   ↓
18. git branch -d mejora-especifica (limpiar)
```

---

### 📊 Tabla de Comandos Esenciales:

| Acción | Comando | Cuándo Usarlo |
|--------|---------|---------------|
| Ver estado | `git status` | Siempre antes de commit |
| Ver cambios | `git diff` | Antes de hacer commit |
| Actualizar | `git pull origin main` | Al empezar a trabajar |
| Crear branch | `git checkout -b nombre` | Antes de hacer cambios |
| Cambiar branch | `git checkout nombre` | Para moverte entre branches |
| Agregar cambios | `git add .` | Antes de commit |
| Guardar cambios | `git commit -m "mensaje"` | Después de probar localmente |
| Subir a GitHub | `git push origin main` | Después de fusionar |
| Ver historial | `git log --oneline` | Para ver commits anteriores |
| Revertir | `git reset --hard COMMIT` | Si algo sale mal |

---

### 🔒 Seguridad de Tu Token de GitHub:

**Tu token es como una contraseña. Protégelo:**

1. **No lo compartas** con nadie
2. **No lo subas a GitHub** (Git lo ocultará automáticamente en las URLs)
3. **Guárdalo en un gestor de contraseñas** (LastPass, 1Password, Bitwarden)
4. **Si se filtra**, revócalo inmediatamente:
   - Ve a: https://github.com/settings/tokens
   - Click en "Delete" al lado del token comprometido
   - Genera uno nuevo

---

### 📞 ¿Necesitas Ayuda?

**Qué hacer si estás atascado:**

1. **Copia el error completo** que ves en la terminal o consola
2. **Dile a Claude:**
   ```
   "Claude, tengo este error y no sé qué hacer:
   [pega el error aquí]

   Estaba intentando: [describe qué estabas haciendo]

   ¿Puedes ayudarme paso a paso?"
   ```
3. Claude te guiará para resolverlo

**Recursos útiles:**

- Documentación de Git: https://git-scm.com/doc
- GitHub Docs: https://docs.github.com/es
- Claude Code Docs: https://code.claude.com/docs

---

## 🎉 ¡Resumen Final!

### Para trabajar desde cualquier PC:

1. **Configura el PC** (solo primera vez)
2. **Clona el repositorio** (solo primera vez)
3. **Cada día:**
   - Actualiza: `git pull origin main`
   - Crea branch: `git checkout -b mejora-X`
   - Trabaja con Claude
   - Prueba localmente
   - Sube cambios: `git add .` → `git commit` → `git push`
   - Verifica la versión pública

### ⚠️ Regla de Oro:

**"Si no funciona localmente, NO lo subas a GitHub"**

---

## 📋 Checklist Rápido Antes de Subir:

- [ ] Probado localmente en http://localhost:8000
- [ ] Todas las funcionalidades principales funcionan
- [ ] Sin errores en consola del navegador
- [ ] Commit con mensaje descriptivo
- [ ] Fusionado con main actualizado
- [ ] Hecho backup local
- [ ] Listo para `git push origin main`

---

✨ **¡Con esta guía puedes trabajar de forma segura en tu proyecto desde cualquier lugar!** ✨

Recuerda: Claude Code está aquí para ayudarte en cada paso. No dudes en pedir ayuda detallada cuando la necesites.
