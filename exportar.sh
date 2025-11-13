#!/bin/bash
#
# Script de Exportación Automática del Proyecto Routine Builder
# Crea un archivo comprimido listo para transferir a otro PC
#

echo "═══════════════════════════════════════════════════════"
echo "  📦 EXPORTAR PROYECTO ROUTINE BUILDER"
echo "═══════════════════════════════════════════════════════"
echo ""

# Fecha actual para el nombre del archivo
FECHA=$(date +%Y-%m-%d_%H-%M-%S)
NOMBRE_ARCHIVO="routine-builder-backup-${FECHA}.tar.gz"

# Directorio del proyecto (asume que el script está en la carpeta del proyecto)
DIR_PROYECTO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIR_PADRE="$(dirname "$DIR_PROYECTO")"
NOMBRE_CARPETA="$(basename "$DIR_PROYECTO")"

echo "📁 Proyecto: $DIR_PROYECTO"
echo "💾 Archivo de salida: $NOMBRE_ARCHIVO"
echo ""

# Moverse al directorio padre para comprimir la carpeta completa
cd "$DIR_PADRE"

echo "🔄 Comprimiendo proyecto..."
echo ""

# Crear archivo tar.gz excluyendo archivos innecesarios
tar -czf "$NOMBRE_ARCHIVO" \
    --exclude="*.pyc" \
    --exclude="__pycache__" \
    --exclude=".git" \
    --exclude=".gitignore" \
    --exclude="node_modules" \
    --exclude=".DS_Store" \
    --exclude="*.log" \
    "$NOMBRE_CARPETA/"

# Verificar que se creó correctamente
if [ -f "$NOMBRE_ARCHIVO" ]; then
    TAMANIO=$(du -h "$NOMBRE_ARCHIVO" | cut -f1)
    echo "✅ Archivo creado correctamente!"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  📊 INFORMACIÓN DEL ARCHIVO"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "  📦 Archivo: $NOMBRE_ARCHIVO"
    echo "  📏 Tamaño: $TAMANIO"
    echo "  📂 Ubicación: $DIR_PADRE/$NOMBRE_ARCHIVO"
    echo ""

    # Intentar copiar a escritorio de Windows si existe
    DESKTOP_WINDOWS="/mnt/c/Users/usuari/Desktop"
    if [ -d "$DESKTOP_WINDOWS" ]; then
        echo "🪟 Copiando a escritorio de Windows..."
        cp "$NOMBRE_ARCHIVO" "$DESKTOP_WINDOWS/"

        if [ $? -eq 0 ]; then
            echo "✅ Archivo copiado a: C:\\Users\\usuari\\Desktop\\$NOMBRE_ARCHIVO"
            echo ""
        fi
    fi

    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  📤 CÓMO TRANSFERIR"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1️⃣  USB: Copia el archivo a tu USB"
    echo "2️⃣  Email: Envíate el archivo por email (es muy ligero)"
    echo "3️⃣  Drive: Sube a Google Drive / Dropbox / OneDrive"
    echo "4️⃣  GitHub: Sube el proyecto a un repo"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "  📥 CÓMO IMPORTAR EN OTRO PC"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "# Linux / Mac / WSL:"
    echo "tar -xzf $NOMBRE_ARCHIVO"
    echo "cd routine-builder"
    echo "python3 -m http.server 8000"
    echo ""
    echo "# Windows (con 7-Zip):"
    echo "1. Click derecho → 7-Zip → Extraer aquí"
    echo "2. cd routine-builder"
    echo "3. python -m http.server 8000"
    echo ""
    echo "Abre: http://localhost:8000"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "✨ ¡Exportación completada!"
    echo ""

else
    echo "❌ Error: No se pudo crear el archivo"
    exit 1
fi
