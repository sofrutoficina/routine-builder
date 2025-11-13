/**
 * DOPAMINE.JS
 * Biblioteca de "Momentos de Dopamina"
 * Micro-pausas placenteras de 5-15 minutos
 */

const DopamineMoments = {
    /**
     * Biblioteca de momentos organizados por duración
     */
    moments: [
        // 5 minutos
        {
            id: 'coffee-mindful',
            title: 'Café Consciente',
            duration: 5,
            icon: '☕',
            category: 'sensorial',
            description: 'Prepara tu café favorito y disfrútalo sin hacer nada más. Solo el café, sus sabores, su aroma.'
        },
        {
            id: 'stretch',
            title: 'Estiramientos',
            duration: 5,
            icon: '🤸',
            category: 'movimiento',
            description: 'Estiramiento suave de cuello, hombros, espalda. Respira profundo mientras te estiras.'
        },
        {
            id: 'window-gaze',
            title: 'Mirar por la Ventana',
            duration: 5,
            icon: '🪟',
            category: 'descanso',
            description: 'Literalmente solo mirar por la ventana. Observar el cielo, los árboles, la gente. Desconectar la mente.'
        },
        {
            id: 'music-favorite',
            title: 'Canción Favorita',
            duration: 5,
            icon: '🎵',
            category: 'sensorial',
            description: 'Pon tu canción favorita del momento. Escúchala de verdad, sin hacer multitasking.'
        },
        {
            id: 'breathe',
            title: 'Respiración Profunda',
            duration: 5,
            icon: '🫁',
            category: 'mindfulness',
            description: 'Respiración 4-7-8: Inhala 4seg, sostén 7seg, exhala 8seg. Repite 5 veces.'
        },
        {
            id: 'pet-cuddle',
            title: 'Acariciar Mascota',
            duration: 5,
            icon: '🐱',
            category: 'conexion',
            description: 'Si tienes mascota, dedica 5min solo a ella. Acariciarla, jugar, estar presente.'
        },
        {
            id: 'plant-care',
            title: 'Cuidar Plantas',
            duration: 5,
            icon: '🌱',
            category: 'cuidado',
            description: 'Regar plantas, quitar hojas secas, observar cómo crecen. Acto simple y satisfactorio.'
        },
        {
            id: 'cold-water',
            title: 'Agua Fría en Cara',
            duration: 5,
            icon: '💧',
            category: 'energizante',
            description: 'Lavar cara con agua fría, mojarte cuello y muñecas. Reseteo instantáneo.'
        },
        {
            id: 'doodle',
            title: 'Garabatear',
            duration: 5,
            icon: '✏️',
            category: 'creativo',
            description: 'Dibujar garabatos sin sentido en papel. Sin juzgar, solo mover el lápiz.'
        },
        {
            id: 'gratitude',
            title: '3 Cosas Buenas',
            duration: 5,
            icon: '🙏',
            category: 'mindfulness',
            description: 'Pensar en 3 cosas buenas del día (por pequeñas que sean). Mejor si las escribes.'
        },

        // 10 minutos
        {
            id: 'walk-outside',
            title: 'Caminar Afuera',
            duration: 10,
            icon: '🚶',
            category: 'movimiento',
            description: 'Salir a caminar 10min sin audífonos ni teléfono. Solo observar el entorno.'
        },
        {
            id: 'dance',
            title: 'Bailar',
            duration: 10,
            icon: '💃',
            category: 'movimiento',
            description: 'Pon 2-3 canciones que te gusten y baila en tu casa sin vergüenza. Nadie te ve.'
        },
        {
            id: 'video-funny',
            title: 'Video Gracioso',
            duration: 10,
            icon: '😂',
            category: 'diversión',
            description: 'Ver un video/clip que te haga reír de verdad. Comedia, animales, lo que funcione para ti.'
        },
        {
            id: 'call-friend',
            title: 'Llamar a Alguien',
            duration: 10,
            icon: '📞',
            category: 'conexion',
            description: 'Llamada rápida a un amigo/familiar solo para saludar. No tiene que ser conversación profunda.'
        },
        {
            id: 'tea-ceremony',
            title: 'Ceremonia del Té',
            duration: 10,
            icon: '🍵',
            category: 'sensorial',
            description: 'Preparar té lentamente, como ritual. Cada paso con atención: calentar agua, oler té, observar color.'
        },
        {
            id: 'journal-stream',
            title: 'Escritura Libre',
            duration: 10,
            icon: '📝',
            category: 'expresion',
            description: 'Escribir sin parar 10min. Lo que venga a la mente, sin filtro ni corrección.'
        },
        {
            id: 'sun-face',
            title: 'Tomar Sol',
            duration: 10,
            icon: '☀️',
            category: 'bienestar',
            description: 'Salir afuera (o a ventana) y recibir sol en la cara. Cerrar ojos, respirar, sentir el calor.'
        },
        {
            id: 'puzzle',
            title: 'Mini Puzzle',
            duration: 10,
            icon: '🧩',
            category: 'diversión',
            description: 'Juego mental rápido: sudoku, wordle, crucigramas, juego en teléfono que disfrutes.'
        },
        {
            id: 'organize-space',
            title: 'Organizar 1 Espacio',
            duration: 10,
            icon: '🧹',
            category: 'cuidado',
            description: 'Ordenar UN espacio pequeño: escritorio, cajón, mesita de noche. Satisfacción inmediata.'
        },
        {
            id: 'photo-memories',
            title: 'Fotos Favoritas',
            duration: 10,
            icon: '📸',
            category: 'recuerdos',
            description: 'Mirar fotos de momentos felices. Viajes, personas queridas, logros. Reconectar con lo bueno.'
        },

        // 15 minutos
        {
            id: 'yoga-quick',
            title: 'Yoga Express',
            duration: 15,
            icon: '🧘',
            category: 'movimiento',
            description: 'Secuencia corta de yoga. Busca "15min yoga" en YouTube si necesitas guía.'
        },
        {
            id: 'read-pleasure',
            title: 'Lectura por Placer',
            duration: 15,
            icon: '📚',
            category: 'descanso',
            description: 'Leer algo que QUIERAS leer. Ficción, cómic, revista. No por obligación.'
        },
        {
            id: 'bath-relaxing',
            title: 'Baño Relajante',
            duration: 15,
            icon: '🛁',
            category: 'autocuidado',
            description: 'Ducha o baño caliente con calma. Disfrutar el agua, el jabón aromático, el momento.'
        },
        {
            id: 'cook-simple',
            title: 'Cocinar Algo Simple',
            duration: 15,
            icon: '🍳',
            category: 'creativo',
            description: 'Preparar snack o comida simple que disfrutes. El proceso puede ser meditativo.'
        },
        {
            id: 'art-express',
            title: 'Arte Express',
            duration: 15,
            icon: '🎨',
            category: 'creativo',
            description: 'Dibujar, colorear, pintar 15min. Sin buscar resultado perfecto, solo proceso.'
        },
        {
            id: 'meditation-guided',
            title: 'Meditación Guiada',
            duration: 15,
            icon: '🧘‍♀️',
            category: 'mindfulness',
            description: 'Meditación con app o YouTube. Body scan, mindfulness, o la que prefieras.'
        },
        {
            id: 'power-nap',
            title: 'Power Nap',
            duration: 15,
            icon: '😴',
            category: 'descanso',
            description: 'Siesta de 15min. Poner alarma. Acostarse aunque no duermas, descansar con ojos cerrados.'
        },
        {
            id: 'garden-time',
            title: 'Jardinería Mini',
            duration: 15,
            icon: '🌻',
            category: 'cuidado',
            description: 'Si tienes jardín o plantas: plantar, podar, reorganizar. Conectar con naturaleza.'
        },
        {
            id: 'instrument',
            title: 'Tocar Instrumento',
            duration: 15,
            icon: '🎸',
            category: 'creativo',
            description: 'Si tocas algo: guitarra, piano, ukelele. Tocar por diversión, no por practicar.'
        },
        {
            id: 'podcast-fun',
            title: 'Podcast Entretenido',
            duration: 15,
            icon: '🎙️',
            category: 'diversión',
            description: 'Escuchar episodio de podcast que te guste. Comedia, true crime, lo que sea.'
        },
        {
            id: 'massage-self',
            title: 'Auto-masaje',
            duration: 15,
            icon: '💆',
            category: 'autocuidado',
            description: 'Masajear cuello, hombros, pies, manos. Con aceite o crema. Cuidarte físicamente.'
        },
        {
            id: 'game-quick',
            title: 'Juego Rápido',
            duration: 15,
            icon: '🎮',
            category: 'diversión',
            description: 'Juego casual que disfrutes. Mobile game, puzzle, lo que te relaje o entretenga.'
        }
    ],

    /**
     * Obtener momentos filtrados
     * @param {string} filter - 'all', '5min', '10min', '15min', o categoría
     * @returns {Array}
     */
    getFiltered(filter = 'all') {
        if (filter === 'all') {
            return this.moments;
        }

        // Filtrar por duración
        if (filter.includes('min')) {
            const duration = parseInt(filter);
            return this.moments.filter(m => m.duration === duration);
        }

        // Filtrar por categoría
        return this.moments.filter(m => m.category === filter);
    },

    /**
     * Obtener momento aleatorio
     * @param {number} maxDuration - Duración máxima en minutos
     * @returns {Object}
     */
    getRandom(maxDuration = 15) {
        const filtered = this.moments.filter(m => m.duration <= maxDuration);
        return filtered[Math.floor(Math.random() * filtered.length)];
    },

    /**
     * Obtener momento por ID
     * @param {string} id - ID del momento
     * @returns {Object|null}
     */
    getById(id) {
        return this.moments.find(m => m.id === id) || null;
    },

    /**
     * Obtener categorías únicas
     * @returns {Array}
     */
    getCategories() {
        const categories = [...new Set(this.moments.map(m => m.category))];
        return categories.sort();
    },

    /**
     * Obtener momentos favoritos del usuario
     * @returns {Array}
     */
    getFavorites() {
        const favoriteIds = Storage.get(Storage.KEYS.DOPAMINE_FAVORITES) || [];
        return this.moments.filter(m => favoriteIds.includes(m.id));
    },

    /**
     * Sugerir momentos para tiempo disponible
     * @param {number} availableMinutes - Minutos disponibles
     * @returns {Array} 3 sugerencias
     */
    getSuggestions(availableMinutes) {
        const suitable = this.moments.filter(m => m.duration <= availableMinutes);

        // Mezclar y tomar 3 aleatorias
        const shuffled = suitable.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 3);
    },

    /**
     * Buscar momentos por texto
     * @param {string} query - Texto a buscar
     * @returns {Array}
     */
    search(query) {
        const lowerQuery = query.toLowerCase();
        return this.moments.filter(m =>
            m.title.toLowerCase().includes(lowerQuery) ||
            m.description.toLowerCase().includes(lowerQuery) ||
            m.category.toLowerCase().includes(lowerQuery)
        );
    }
};
