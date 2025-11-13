#!/usr/bin/env python3
"""
Generar iconos placeholder para la PWA
Requiere: pip3 install pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Colores
BG_COLOR = "#6366f1"  # Primary color
TEXT_COLOR = "#ffffff"

# Tamaños de iconos necesarios
SIZES = [72, 96, 128, 144, 152, 192, 384, 512]

# Crear carpeta de iconos si no existe
os.makedirs("icons", exist_ok=True)

def create_icon(size):
    """Crear un icono con el tamaño especificado"""
    # Crear imagen
    img = Image.new('RGB', (size, size), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Calcular tamaño del emoji/texto
    emoji_size = int(size * 0.6)

    # Dibujar círculo de fondo
    circle_margin = size // 10
    draw.ellipse(
        [circle_margin, circle_margin, size - circle_margin, size - circle_margin],
        fill="#8b5cf6"  # Secondary color
    )

    # Añadir texto (emoji o iniciales)
    try:
        # Intentar usar una fuente del sistema
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", emoji_size)
    except:
        # Si no hay fuente disponible, usar la predeterminada
        font = ImageFont.load_default()

    text = "✨"

    # Obtener bounding box del texto
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    # Centrar texto
    x = (size - text_width) // 2
    y = (size - text_height) // 2 - emoji_size // 8  # Ajuste vertical

    # Dibujar texto
    draw.text((x, y), text, fill=TEXT_COLOR, font=font)

    # Guardar
    filename = f"icons/icon-{size}x{size}.png"
    img.save(filename, "PNG", quality=95)
    print(f"✅ Creado: {filename}")

def main():
    print("🎨 Generando iconos para PWA...")

    for size in SIZES:
        create_icon(size)

    print(f"\n✨ {len(SIZES)} iconos creados exitosamente!")
    print("\n📝 Nota: Estos son iconos placeholder.")
    print("   Puedes reemplazarlos con tu diseño personalizado.")

if __name__ == "__main__":
    main()
