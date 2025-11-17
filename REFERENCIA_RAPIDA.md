# ⚡ Referencia Rápida - Desarrollo con Claude Code

## 🚀 Inicio Rápido Diario

```bash
# 1. Abrir terminal (Ubuntu en Windows)
cd ~/routine-builder

# 2. Actualizar
git pull origin main

# 3. Crear branch de trabajo
git checkout -b mejora-descripcion

# 4. Abrir Claude Code
claude
```

---

## 💬 Hablar con Claude

### ✅ Peticiones Efectivas:

```
"Cambia el color del botón [NOMBRE] de [COLOR ACTUAL] a [COLOR NUEVO]"

"Añade un botón [NOMBRE] al lado de [DÓNDE] que haga [QUÉ]"

"El texto [CUÁL] está muy [PEQUEÑO/GRANDE], ajústalo a [TAMAÑO]"

"Hay un error: [DESCRIBE EL ERROR]. ¿Puedes ayudarme?"
```

### ⚠️ Siempre Pide:

```
"Claude, antes de guardar:
1. ¿Funciona todo correctamente?
2. ¿Hay errores en el código?
3. ¿Esto puede romper algo más?"
```

---

## ✅ Verificar Localmente

```bash
# Iniciar servidor
python3 -m http.server 8000

# Abrir en navegador
http://localhost:8000

# Probar TODO:
☐ Página carga
☐ Pestañas funcionan
☐ Crear bloques
☐ Editar bloques
☐ Guardar/Cargar plantillas
☐ Exportar/Importar
☐ Sin errores en consola (F12)
```

---

## 💾 Guardar Cambios

```bash
# Ver qué cambió
git status
git diff

# Agregar cambios
git add .

# Commit con mensaje descriptivo
git commit -m "Cambio: [descripción]

- Detalle 1
- Detalle 2
- Probado: ✅ todo funciona"

# Fusionar con main
git checkout main
git pull origin main
git merge mejora-descripcion

# Subir a GitHub
git push origin main
```

---

## 🌐 Verificar Versión Pública

```
1. Esperar 2-3 minutos
2. Abrir: https://sofrutoficina.github.io/routine-builder/
3. Forzar recarga: Ctrl + Shift + R
4. Probar TODO de nuevo
```

---

## 🆘 Si Algo Sale Mal

### Revertir cambios:

```bash
# Ver commits
git log --oneline

# Volver al anterior
git reset --hard [CÓDIGO-COMMIT]
git push -f origin main
```

### Pedir ayuda a Claude:

```
"Claude, tengo este error:
[pega el error]

Estaba haciendo: [describe qué]
¿Puedes ayudarme paso a paso?"
```

---

## 📊 Comandos Esenciales

| Comando | Para Qué |
|---------|----------|
| `git status` | Ver estado actual |
| `git pull origin main` | Actualizar código |
| `git checkout -b nombre` | Crear branch |
| `git add .` | Preparar cambios |
| `git commit -m "msg"` | Guardar cambios |
| `git push origin main` | Subir a GitHub |
| `git log --oneline` | Ver historial |
| `git reset --hard COMMIT` | Revertir |

---

## 🎯 Regla de Oro

### ⛔ NO SUBAS SI:
- ❌ No funciona localmente
- ❌ Hay errores en consola
- ❌ No probaste todas las funciones

### ✅ SÍ SUBE SI:
- ✅ Todo funciona localmente
- ✅ Sin errores en consola
- ✅ Todas las funciones probadas
- ✅ Hiciste backup

---

## 🔄 Flujo Completo (5 minutos)

```bash
# 1. Actualizar (10 seg)
git pull origin main

# 2. Branch (5 seg)
git checkout -b mejora-X

# 3. Trabajar con Claude (variable)
claude

# 4. Probar (1 min)
python3 -m http.server 8000
# Probar en http://localhost:8000

# 5. Guardar (30 seg)
git add .
git commit -m "Descripción"

# 6. Fusionar (20 seg)
git checkout main
git merge mejora-X

# 7. Subir (10 seg)
git push origin main

# 8. Verificar (2 min)
# https://sofrutoficina.github.io/routine-builder/

# 9. Limpiar (5 seg)
git branch -d mejora-X
```

---

## 📱 URLs Importantes

| Qué | URL |
|-----|-----|
| **App Pública** | https://sofrutoficina.github.io/routine-builder/ |
| **Repositorio** | https://github.com/sofrutoficina/routine-builder |
| **Local** | http://localhost:8000 |
| **GitHub Tokens** | https://github.com/settings/tokens |
| **GitHub Actions** | https://github.com/sofrutoficina/routine-builder/actions |

---

## 💡 Tips Rápidos

- **Commits frecuentes**: Mejor 5 commits pequeños que 1 gigante
- **Mensajes claros**: Siempre describe QUÉ y POR QUÉ
- **Backups**: `tar -czf backup-$(date +%Y%m%d).tar.gz routine-builder/`
- **Prueba en móvil**: Reduce ventana del navegador
- **Consola siempre abierta**: F12 para ver errores

---

## 🔒 Seguridad

### ✅ HACER:
- Usar branches para cambios
- Probar antes de subir
- Hacer backups regulares
- Guardar token de forma segura

### ❌ NO HACER:
- No trabajar en `main` directamente
- No hacer `git push -f` sin motivo
- No compartir tu token
- No subir sin probar

---

## 🎓 Recursos

- **Guía Completa**: `GUIA_DESARROLLO_COMPLETA.md`
- **README**: `README.md`
- **Docs de Git**: https://git-scm.com/doc
- **GitHub Docs**: https://docs.github.com/es

---

✨ **¡Imprime esta página y tenla a mano mientras trabajas!** ✨
