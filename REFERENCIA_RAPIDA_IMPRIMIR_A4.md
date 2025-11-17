# REFERENCIA RÁPIDA - DESARROLLO CON CLAUDE CODE
**Routine Builder Project | github.com/sofrutoficina/routine-builder**

---

## INICIO RÁPIDO DIARIO

```bash
cd ~/routine-builder              # Ir al proyecto
git pull origin main              # Actualizar código
git checkout -b mejora-nombre     # Crear branch de trabajo
claude                            # Abrir Claude Code
```

---

## HABLAR CON CLAUDE

### ✅ Peticiones Efectivas:

**Estructura recomendada:**
```
"Cambia el [ELEMENTO] de [ACTUAL] a [NUEVO]"
"Añade un botón [NOMBRE] que haga [ACCIÓN]"
"El [ELEMENTO] está muy [PROBLEMA], ajústalo a [SOLUCIÓN]"
```

**Ejemplos buenos:**
- "Cambia el color del botón 'Guardar' de azul a verde"
- "Aumenta el tamaño del título a 32px"
- "Añade un botón 'Duplicar' al lado de cada rutina"

### ⚠️ Siempre pide verificación:

```
"Claude, antes de guardar:
1. ¿Funciona todo correctamente?
2. ¿Hay errores en el código?
3. ¿Esto puede romper algo más?"
```

---

## VERIFICAR LOCALMENTE

```bash
python3 -m http.server 8000       # Iniciar servidor
# Abrir en navegador: http://localhost:8000
```

### Checklist de Pruebas:

- [ ] Página carga correctamente
- [ ] Pestañas funcionan (Hoy / Momentos / Ajustes)
- [ ] Crear y editar bloques
- [ ] Guardar/Cargar plantillas
- [ ] Exportar/Importar datos
- [ ] Sin errores en consola (F12)
- [ ] Responsive (reducir ventana < 768px)

---

## GUARDAR CAMBIOS

```bash
git status                        # Ver qué cambió
git diff                          # Ver cambios específicos

git add .                         # Agregar todos los cambios
# O agregar archivos específicos:
git add index.html css/main.css

git commit -m "Descripción del cambio

- Detalle 1
- Detalle 2
- Probado: ✅ todo funciona"

git checkout main                 # Cambiar a main
git pull origin main              # Actualizar main
git merge mejora-nombre           # Fusionar cambios

git push origin main              # Subir a GitHub
```

---

## VERIFICAR VERSIÓN PÚBLICA

```
1. Esperar 2-3 minutos
2. Abrir: https://sofrutoficina.github.io/routine-builder/
3. Forzar recarga sin caché: Ctrl + Shift + R
4. Probar TODAS las funcionalidades de nuevo
```

---

## SI ALGO SALE MAL

### Revertir cambios:

```bash
git log --oneline                 # Ver historial de commits
git reset --hard [CODIGO-COMMIT] # Volver al commit anterior
git push -f origin main           # Forzar actualización en GitHub
```

### Pedir ayuda a Claude:

```
"Claude, tengo este error:
[pega el error aquí]

Estaba haciendo: [describe qué]
¿Puedes ayudarme paso a paso?"
```

---

## COMANDOS ESENCIALES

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
| `git branch` | Ver branches |
| `git branch -d nombre` | Eliminar branch |

---

## REGLA DE ORO

### ⛔ NO SUBAS SI:
- ❌ No funciona localmente
- ❌ Hay errores en consola (F12)
- ❌ No probaste todas las funciones principales

### ✅ SÍ SUBE SI:
- ✅ Todo funciona localmente
- ✅ Sin errores en consola del navegador
- ✅ Todas las funciones principales probadas
- ✅ Hiciste backup (opcional pero recomendado)

---

## FLUJO COMPLETO (5 MINUTOS)

```
1. Actualizar (10 seg)
   git pull origin main

2. Branch (5 seg)
   git checkout -b mejora-X

3. Trabajar con Claude (variable)
   claude

4. Probar localmente (1 min)
   python3 -m http.server 8000
   # Probar en http://localhost:8000

5. Guardar (30 seg)
   git add .
   git commit -m "Descripción clara"

6. Fusionar (20 seg)
   git checkout main
   git merge mejora-X

7. Subir (10 seg)
   git push origin main

8. Verificar versión pública (2 min)
   # https://sofrutoficina.github.io/routine-builder/
   # Ctrl + Shift + R para recargar

9. Limpiar (5 seg)
   git branch -d mejora-X
```

---

## URLS IMPORTANTES

| Recurso | URL |
|---------|-----|
| **App Pública** | https://sofrutoficina.github.io/routine-builder/ |
| **Repositorio** | https://github.com/sofrutoficina/routine-builder |
| **Local** | http://localhost:8000 |
| **GitHub Tokens** | https://github.com/settings/tokens |
| **GitHub Actions** | https://github.com/sofrutoficina/routine-builder/actions |

---

## TIPS RÁPIDOS

**Commits frecuentes:** Mejor 5 commits pequeños que 1 gigante

**Mensajes claros:** Describe QUÉ y POR QUÉ cambiaste algo

**Backups regulares:**
```bash
tar -czf backup-$(date +%Y%m%d).tar.gz routine-builder/
```

**Prueba en móvil:** Reduce la ventana del navegador a menos de 768px

**Consola abierta:** Presiona F12 para ver errores en tiempo real

---

## SEGURIDAD

### ✅ HACER:
- Usar branches para cambios importantes
- Probar antes de subir a GitHub
- Hacer backups antes de cambios grandes
- Guardar token de GitHub de forma segura

### ❌ NO HACER:
- No trabajar directamente en branch `main`
- No hacer `git push -f` sin motivo válido
- No compartir tu token de GitHub con nadie
- No subir cambios sin probar localmente

---

## ERRORES COMUNES Y SOLUCIONES

**"Address already in use" (puerto 8000 ocupado):**
```bash
# Encuentra el proceso:
lsof -i :8000
# Mátalo:
kill -9 [PID]
# O usa otro puerto:
python3 -m http.server 8080
```

**"Authentication failed" al hacer git push:**
```bash
# Opción 1: Usar token en la URL
git push https://USUARIO:TOKEN@github.com/sofrutoficina/routine-builder.git main

# Opción 2: Configurar credenciales
git config --global credential.helper store
# Próximo push pedirá credenciales (guárdalas)
```

**"Merge conflict" al fusionar:**
```
No hagas nada más. Pide ayuda a Claude:
"Claude, tengo un merge conflict. ¿Puedes ayudarme?"
```

**La app funciona localmente pero no en GitHub Pages:**
```
1. Espera 3-5 minutos (GitHub Pages tarda en actualizar)
2. Limpia caché del navegador: Ctrl + Shift + R
3. Verifica que el push se completó: git log --oneline
4. Revisa GitHub Actions: [URL arriba] para ver si hay errores
```

---

## CHECKLIST ANTES DE SUBIR

```
☐ Probado en http://localhost:8000
☐ Todas las funcionalidades principales funcionan
☐ Sin errores en consola del navegador (F12)
☐ Commit con mensaje descriptivo
☐ Branch fusionado con main actualizado
☐ (Opcional) Backup local creado
☐ Listo para: git push origin main
```

---

## ATAJOS DE TECLADO ÚTILES

| Acción | Windows/Linux | Mac |
|--------|---------------|-----|
| Abrir consola navegador | F12 | Cmd + Option + I |
| Recargar sin caché | Ctrl + Shift + R | Cmd + Shift + R |
| Buscar en página | Ctrl + F | Cmd + F |
| Imprimir | Ctrl + P | Cmd + P |
| Terminal nueva pestaña | Ctrl + Shift + T | Cmd + T |
| Cerrar terminal | Ctrl + D | Cmd + D |

---

## PLANTILLA DE COMMIT

```bash
git commit -m "Tipo: Descripción corta (máx 50 caracteres)

Descripción detallada de qué cambiaste:
- Cambio específico 1
- Cambio específico 2
- Cambio específico 3

Razón del cambio:
- Por qué era necesario este cambio

Funcionalidades probadas:
✅ Crear bloques
✅ Editar bloques
✅ Guardar/Cargar plantillas
✅ Exportar/Importar
✅ Responsive en móvil

Fixes: #[número-issue] (si aplica)
"
```

**Tipos de commit comunes:**
- `feat:` Nueva funcionalidad
- `fix:` Corrección de bug
- `docs:` Cambios en documentación
- `style:` Cambios de estilo/formato (no funcionalidad)
- `refactor:` Refactorización de código
- `test:` Añadir o modificar tests
- `chore:` Tareas de mantenimiento

---

## RECURSOS ADICIONALES

**Dentro del proyecto:**
- `GUIA_DESARROLLO_COMPLETA.md` - Guía paso a paso detallada
- `EJEMPLOS_PRACTICOS.md` - Casos de uso reales con ejemplos
- `VERIFICAR_REQUISITOS_PC.md` - Qué instalar en PC nuevo
- `README.md` - Documentación principal de la app

**Externos:**
- Git Docs: https://git-scm.com/doc
- GitHub Docs: https://docs.github.com/es
- Claude Code Docs: https://code.claude.com/docs

---

## MATRIZ DE DECISIÓN RÁPIDA

| Si Necesitas | Entonces |
|--------------|----------|
| **Ver qué cambió** | `git status` y `git diff` |
| **Deshacer cambios locales** | `git restore [archivo]` |
| **Volver a un commit anterior** | `git reset --hard [COMMIT]` |
| **Ver historial** | `git log --oneline --graph` |
| **Cambiar de branch** | `git checkout [nombre]` |
| **Eliminar branch** | `git branch -d [nombre]` |
| **Actualizar desde GitHub** | `git pull origin main` |
| **Subir a GitHub** | `git push origin main` |
| **Resolver conflictos** | Pedir ayuda a Claude |

---

## NOTAS IMPORTANTES

**1. Tiempo de actualización de GitHub Pages:** 2-3 minutos después de `git push`

**2. Caché del navegador:** Siempre usa Ctrl+Shift+R para ver cambios nuevos

**3. Branches de trabajo:** SIEMPRE trabaja en un branch, nunca directamente en `main`

**4. Main debe estar siempre funcional:** Si rompes main, revertir inmediatamente

**5. Token de GitHub:** Es como tu contraseña, nunca lo compartas públicamente

**6. Backups:** Haz backup antes de cambios grandes o complejos

**7. Consola del navegador:** Siempre revísala (F12) antes de subir cambios

**8. Pruebas en móvil:** Reduce ventana a <768px o usa DevTools mobile view

---

**ÚLTIMA ACTUALIZACIÓN:** 2025-11-17
**VERSIÓN:** 1.0
**PROYECTO:** Routine Builder
**REPO:** github.com/sofrutoficina/routine-builder

---

✨ **Imprime esta página y tenla a mano mientras trabajas** ✨

**Formato optimizado para:** Impresión A4 | 2 páginas | Blanco y negro compatible
