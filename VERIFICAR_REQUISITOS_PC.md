# ✅ Verificar Requisitos en PC Nuevo
## Checklist Antes de Empezar

Esta guía te ayuda a verificar QUÉ necesitas instalar en un PC nuevo para trabajar en el proyecto.

---

## 🎯 Objetivo

**Determinar si necesitas hacer la instalación completa o ya tienes todo listo.**

---

## 📋 Checklist Rápido (5 minutos)

Sigue estos pasos EN ORDEN. Si algo falla, sabrás qué necesitas instalar.

---

## PASO 1: ¿Qué Sistema Operativo Tienes?

### Windows:

```powershell
# Abre PowerShell (no necesita ser como Admin todavía)
# Presiona: Win + X → "Windows PowerShell"

# Verifica la versión de Windows
winver
```

**¿Qué versión tienes?**
- ✅ **Windows 10 (versión 2004 o superior)** → Continúa al Paso 2
- ✅ **Windows 11** → Continúa al Paso 2
- ❌ **Windows 10 (anterior a 2004)** → Actualiza Windows primero
- ❌ **Windows 7/8** → No soporta WSL2, considera alternativas

---

### Linux o Mac:

Si ya tienes Linux o Mac, **SALTA** directamente a **PASO 3** (no necesitas WSL).

---

## PASO 2: ¿Tienes WSL Instalado? (Solo Windows)

```powershell
# En PowerShell, ejecuta:
wsl --version
```

### Resultado A: Muestra la versión de WSL
```
Versión de WSL: 2.x.x
Versión de kernel: 5.x.x
WSLg versión: 1.x.x
```

✅ **WSL YA ESTÁ INSTALADO** → Continúa al Paso 3

---

### Resultado B: Error "wsl no se reconoce como comando"

❌ **WSL NO ESTÁ INSTALADO**

**Acción necesaria:**
```powershell
# 1. Abre PowerShell COMO ADMINISTRADOR:
#    Win + X → "Windows PowerShell (Admin)" o "Terminal (Admin)"

# 2. Instala WSL:
wsl --install

# 3. REINICIA tu PC cuando te lo pida

# 4. Después del reinicio, abre "Ubuntu" desde el menú de inicio
#    Te pedirá crear usuario y contraseña
#    IMPORTANTE: Anota este usuario y contraseña

# 5. Una vez dentro de Ubuntu, continúa al Paso 3
```

---

## PASO 3: ¿Tienes Git Instalado?

```bash
# En la terminal (Ubuntu/Linux/Mac), ejecuta:
git --version
```

### Resultado A: Muestra la versión
```
git version 2.x.x
```

✅ **Git YA ESTÁ INSTALADO** → Continúa al Paso 4

---

### Resultado B: Error "command not found"

❌ **Git NO ESTÁ INSTALADO**

**Acción necesaria:**

**En Ubuntu/Debian/WSL:**
```bash
sudo apt-get update
sudo apt-get install git
```

**En Mac:**
```bash
# Si tienes Homebrew:
brew install git

# Si no tienes Homebrew, instálalo primero:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Después de instalar, verifica:
```bash
git --version
# Debe mostrar: git version 2.x.x
```

---

## PASO 4: ¿Git Está Configurado?

```bash
# Verifica tu identidad en Git:
git config --global user.name
git config --global user.email
```

### Resultado A: Muestra tu nombre y email

✅ **Git YA ESTÁ CONFIGURADO** → Continúa al Paso 5

---

### Resultado B: No muestra nada o está vacío

❌ **Git NO ESTÁ CONFIGURADO**

**Acción necesaria:**
```bash
# Configura tu nombre (reemplaza con tu nombre real):
git config --global user.name "Tu Nombre"

# Configura tu email (usa el mismo email de tu cuenta de GitHub):
git config --global user.email "tu-email@ejemplo.com"

# Verifica que se guardó:
git config --global user.name
git config --global user.email
```

---

## PASO 5: ¿Tienes Python 3?

```bash
# Verifica Python:
python3 --version
```

### Resultado A: Muestra la versión
```
Python 3.x.x
```

✅ **Python 3 YA ESTÁ INSTALADO** → Continúa al Paso 6

---

### Resultado B: Error "command not found"

❌ **Python 3 NO ESTÁ INSTALADO**

**Acción necesaria:**

**En Ubuntu/Debian/WSL:**
```bash
sudo apt-get update
sudo apt-get install python3
```

**En Mac:**
```bash
brew install python3
```

Después de instalar, verifica:
```bash
python3 --version
# Debe mostrar: Python 3.x.x
```

---

## PASO 6: ¿Puedes Conectarte a GitHub?

```bash
# Intenta acceder a GitHub vía HTTPS:
curl -I https://github.com 2>&1 | grep "HTTP"
```

### Resultado A: Muestra "HTTP/2 200" o similar

✅ **Conexión a GitHub OK** → Continúa al Paso 7

---

### Resultado B: Error de conexión

❌ **Problema de red o firewall**

**Posibles causas:**
- No tienes conexión a internet
- Firewall corporativo bloquea GitHub
- Proxy de red mal configurado

**Acciones:**
1. Verifica tu conexión a internet
2. Intenta desde otra red (WiFi personal, datos móviles)
3. Si estás en una red corporativa, consulta con IT

---

## PASO 7: ¿Tienes Acceso al Repositorio?

```bash
# Intenta clonar el repositorio (solo para probar):
cd ~
git clone https://github.com/sofrutoficina/routine-builder.git test-clone

# Si funciona, elimina la copia de prueba:
rm -rf test-clone
```

### Resultado A: Se clona sin errores

✅ **Acceso al Repositorio OK** → Continúa al Paso 8

---

### Resultado B: Error de autenticación

❌ **Necesitas Configurar Credenciales de GitHub**

**Opciones:**

**Opción 1: Token de Acceso Personal (Recomendado)**

1. Ve a: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Nombre: "Claude Code - Routine Builder"
4. Permisos necesarios:
   - ✅ `repo` (todos los sub-items)
   - ✅ `workflow`
5. Duración: 90 días o sin expiración
6. Click "Generate token"
7. **⚠️ COPIA EL TOKEN INMEDIATAMENTE** (ghp_xxxxx...)
8. Guárdalo en un lugar seguro

**Usar el token:**
```bash
# Cuando hagas git clone o git push, usa:
git clone https://TU-USUARIO:TU-TOKEN@github.com/sofrutoficina/routine-builder.git

# O configura las credenciales:
git config --global credential.helper store
# Luego en el próximo git push te pedirá user/password
# Usuario: tu-usuario-github
# Password: tu-token (ghp_xxxxx...)
```

**Opción 2: GitHub CLI (Más fácil)**

```bash
# Instalar gh CLI
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update
sudo apt install gh

# Autenticarte
gh auth login
# Sigue las instrucciones (selecciona HTTPS, login con browser)
```

---

## PASO 8: ¿Tienes Claude Code?

```bash
# Intenta ejecutar Claude:
claude --version
```

### Resultado A: Muestra la versión o se abre Claude

✅ **Claude Code YA ESTÁ INSTALADO** → ¡LISTO PARA TRABAJAR! 🎉

---

### Resultado B: Error "command not found"

❌ **Claude Code NO ESTÁ INSTALADO**

**Acción necesaria:**

Ve a la documentación oficial de Claude Code para instalarlo:
- https://code.claude.com/docs

O sigue las instrucciones de instalación proporcionadas por Anthropic.

---

## 📊 Resumen de Resultados

Después de completar todos los pasos, deberías tener:

```
✅ Windows 10/11 (versión actualizada) o Linux/Mac
✅ WSL2 instalado y funcionando (solo Windows)
✅ Git instalado y configurado
✅ Python 3 instalado
✅ Conexión a GitHub funcionando
✅ Credenciales de GitHub configuradas
✅ Claude Code instalado
```

---

## 🎯 Matriz de Decisión Rápida

### ¿Qué Necesitas Instalar?

| Si Tienes | Entonces Necesitas |
|-----------|-------------------|
| **Windows 10/11 nuevo** | ✅ WSL<br>✅ Git<br>✅ Python 3 (ya viene en WSL Ubuntu)<br>✅ GitHub credentials<br>✅ Claude Code |
| **Windows 10/11 con WSL** | ✅ Git (si no está)<br>✅ Python 3 (probablemente ya está)<br>✅ GitHub credentials<br>✅ Claude Code |
| **Mac** | ✅ Git (probablemente ya está o se instala con Xcode)<br>✅ Python 3<br>✅ GitHub credentials<br>✅ Claude Code |
| **Linux** | ✅ Git (probablemente ya está)<br>✅ Python 3 (probablemente ya está)<br>✅ GitHub credentials<br>✅ Claude Code |

---

## ⏱️ Tiempo Estimado de Instalación

| Componente | Tiempo Estimado |
|------------|----------------|
| Verificar requisitos | 5 minutos |
| Instalar WSL (Windows) | 10-15 minutos + reinicio |
| Instalar Git | 2 minutos |
| Configurar Git | 1 minuto |
| Instalar Python 3 | 2 minutos |
| Configurar GitHub | 5 minutos |
| Instalar Claude Code | 5 minutos |
| Clonar repositorio | 1 minuto |
| **TOTAL (peor caso)** | **30-40 minutos** |

---

## 🚀 Después de Tener Todo Instalado

Una vez completado el checklist, puedes:

1. **Clonar el proyecto:**
   ```bash
   cd ~
   git clone https://github.com/sofrutoficina/routine-builder.git
   cd routine-builder
   ```

2. **Iniciar el servidor local:**
   ```bash
   python3 -m http.server 8000
   # Abre: http://localhost:8000
   ```

3. **Abrir Claude Code:**
   ```bash
   claude
   ```

4. **Empezar a trabajar siguiendo:**
   - `GUIA_DESARROLLO_COMPLETA.md`
   - `REFERENCIA_RAPIDA.md`

---

## 📱 Casos Especiales

### Trabajo desde Tablet Android/iOS

Si quieres trabajar desde una tablet:

**Android:**
- Instala **Termux** (terminal Linux)
- Instala Git dentro de Termux: `pkg install git`
- Instala Python: `pkg install python`
- Clona el repositorio
- Usa un editor como **Acode** o **Spck Editor**

**iOS/iPad:**
- Usa **iSH** (terminal Linux para iOS)
- O usa servicios online como **GitHub Codespaces** o **Replit**

---

### Trabajo desde Chromebook

Si tienes un Chromebook:

1. Activa **Linux (Beta)** en Configuración
2. Abre la terminal de Linux
3. Instala Git: `sudo apt-get install git`
4. Continúa desde el Paso 4 de esta guía

---

## 🆘 Solución Rápida de Problemas Comunes

### "No puedo instalar nada, no tengo permisos de administrador"

**Soluciones:**
- Pide permisos al administrador del PC
- Usa **Git Portable** (no requiere instalación)
- Usa **Python Portable**
- Usa servicios online como **GitHub Codespaces** o **Replit**

### "WSL falla al instalar"

**Posibles causas:**
- Virtualización deshabilitada en BIOS
- Windows no actualizado
- Antivirus bloqueando

**Soluciones:**
1. Actualiza Windows completamente
2. Habilita virtualización en BIOS (busca tu modelo de PC + "enable virtualization")
3. Usa **VirtualBox** con Ubuntu como alternativa

### "Git clone es muy lento"

**Soluciones:**
- Usa otra red (WiFi diferente, datos móviles)
- Clona con shallow: `git clone --depth 1 URL`
- Descarga el ZIP desde GitHub y descomprime

---

## 📞 ¿Necesitas Ayuda?

Si te atascas en algún paso:

1. **Copia el error exacto** que ves
2. **Anota en qué paso estás** (Paso 1, 2, etc.)
3. **Describe tu sistema:** Windows 10/11, Mac, Linux
4. **Pregunta a Claude Code:**
   ```
   Claude, estoy en el Paso X de VERIFICAR_REQUISITOS_PC.md
   y tengo este error: [pega el error]

   Mi sistema es: [Windows 10/11 / Mac / Linux]

   ¿Puedes ayudarme paso a paso?
   ```

---

## ✅ Checklist Final

Antes de empezar a trabajar, verifica que TODOS estos comandos funcionan:

```bash
# 1. WSL funciona (solo Windows)
wsl --version

# 2. Git funciona
git --version

# 3. Git está configurado
git config --global user.name
git config --global user.email

# 4. Python funciona
python3 --version

# 5. GitHub es accesible
curl -I https://github.com

# 6. Puedes clonar el repo
git clone https://github.com/sofrutoficina/routine-builder.git test
rm -rf test

# 7. Claude Code funciona
claude --version
```

Si **TODOS** estos comandos funcionan sin errores:

🎉 **¡ESTÁS LISTO PARA TRABAJAR EN EL PROYECTO!** 🎉

---

## 📖 Próximos Pasos

Una vez todo verificado:

1. Lee: **GUIA_DESARROLLO_COMPLETA.md** (paso a paso completo)
2. Imprime: **REFERENCIA_RAPIDA.md** (comandos rápidos)
3. Consulta: **EJEMPLOS_PRACTICOS.md** (cuando necesites hacer cambios)

---

✨ **¡Buena suerte con tu proyecto!** ✨
