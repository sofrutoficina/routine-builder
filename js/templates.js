/**
 * TEMPLATES.JS
 * Plantillas predefinidas de rutinas
 * Basadas en el análisis del documento: diferentes contextos de vida
 */

const Templates = {
    /**
     * Plantillas predefinidas
     */
    predefined: [
        {
            id: 'workday',
            name: 'Día Laboral',
            icon: '💼',
            type: 'predefined',
            description: 'Rutina balanceada para un día de trabajo típico con descansos estratégicos.',
            blocks: [
                {
                    id: 'morning-routine',
                    category: 'autocuidado',
                    title: 'Rutina Matutina',
                    startTime: '07:00',
                    duration: 30,
                    notes: 'Meditación 5min + Desayuno consciente + Revisar objetivos del día'
                },
                {
                    id: 'morning-exercise',
                    category: 'movimiento',
                    title: 'Ejercicio Matutino',
                    startTime: '07:30',
                    duration: 20,
                    notes: 'Yoga suave, estiramientos, o caminar'
                },
                {
                    id: 'deep-work-1',
                    category: 'trabajo',
                    title: 'Trabajo Enfocado',
                    startTime: '09:00',
                    duration: 120,
                    notes: 'Bloque de trabajo sin interrupciones - tareas prioritarias'
                },
                {
                    id: 'dopamine-1',
                    category: 'descanso-activo',
                    title: 'Pausa Placentera',
                    startTime: '11:00',
                    duration: 10,
                    notes: 'Café sin multitasking, mirar por la ventana, caminar 5min'
                },
                {
                    id: 'work-2',
                    category: 'trabajo',
                    title: 'Trabajo Colaborativo',
                    startTime: '11:15',
                    duration: 90,
                    notes: 'Reuniones, emails, comunicación con equipo'
                },
                {
                    id: 'lunch',
                    category: 'autocuidado',
                    title: 'Comida Consciente',
                    startTime: '13:00',
                    duration: 45,
                    notes: 'Comer sin pantallas, disfrutar la comida'
                },
                {
                    id: 'walk',
                    category: 'movimiento',
                    title: 'Caminar Post-Comida',
                    startTime: '13:45',
                    duration: 15,
                    notes: 'Paseo corto al aire libre si es posible'
                },
                {
                    id: 'work-3',
                    category: 'trabajo',
                    title: 'Trabajo Variado',
                    startTime: '14:15',
                    duration: 90,
                    notes: 'Tareas menos exigentes, organización, planificación'
                },
                {
                    id: 'dopamine-2',
                    category: 'descanso-activo',
                    title: 'Momento de Dopamina',
                    startTime: '15:45',
                    duration: 10,
                    notes: 'Llamar a un amigo, escuchar música, estirarse'
                },
                {
                    id: 'work-4',
                    category: 'trabajo',
                    title: 'Cierre del Día',
                    startTime: '16:00',
                    duration: 60,
                    notes: 'Revisar pendientes, preparar mañana, cerrar tareas'
                },
                {
                    id: 'hobby',
                    category: 'descanso-activo',
                    title: 'Hobby / Tiempo Libre',
                    startTime: '18:00',
                    duration: 60,
                    notes: 'Actividad placentera: leer, arte, cocinar, etc.'
                },
                {
                    id: 'social',
                    category: 'conexion',
                    title: 'Conexión Social',
                    startTime: '19:30',
                    duration: 60,
                    notes: 'Cena con familia/pareja, videollamada con amigos'
                },
                {
                    id: 'night-routine',
                    category: 'autocuidado',
                    title: 'Rutina Nocturna',
                    startTime: '21:30',
                    duration: 30,
                    notes: 'Desconectar pantallas, higiene, preparar día siguiente'
                }
            ]
        },
        {
            id: 'weekend',
            name: 'Fin de Semana',
            icon: '🌟',
            type: 'predefined',
            description: 'Rutina relajada para recargar energías, con énfasis en descanso y conexión.',
            blocks: [
                {
                    id: 'sleep-in',
                    category: 'descanso-pasivo',
                    title: 'Dormir Sin Alarma',
                    startTime: '08:00',
                    duration: 60,
                    notes: 'Despertar natural, sin prisa'
                },
                {
                    id: 'slow-morning',
                    category: 'autocuidado',
                    title: 'Mañana Tranquila',
                    startTime: '09:00',
                    duration: 60,
                    notes: 'Desayuno pausado, café, leer, no hacer nada'
                },
                {
                    id: 'exercise',
                    category: 'movimiento',
                    title: 'Actividad Física',
                    startTime: '10:30',
                    duration: 45,
                    notes: 'Deporte que disfrutes: hiking, bici, natación, yoga'
                },
                {
                    id: 'hobby-morning',
                    category: 'descanso-activo',
                    title: 'Proyecto Personal',
                    startTime: '12:00',
                    duration: 90,
                    notes: 'Hobby, proyecto creativo, aprender algo nuevo'
                },
                {
                    id: 'lunch-social',
                    category: 'conexion',
                    title: 'Comida Social',
                    startTime: '14:00',
                    duration: 90,
                    notes: 'Comida con amigos/familia, conversación sin prisa'
                },
                {
                    id: 'free-time',
                    category: 'descanso-pasivo',
                    title: 'Tiempo Libre',
                    startTime: '16:00',
                    duration: 120,
                    notes: 'Lo que surja: siesta, película, pasear, socializar'
                },
                {
                    id: 'growth',
                    category: 'crecimiento',
                    title: 'Aprendizaje',
                    startTime: '18:30',
                    duration: 60,
                    notes: 'Lectura, curso online, podcast educativo'
                },
                {
                    id: 'evening-social',
                    category: 'conexion',
                    title: 'Plan Nocturno',
                    startTime: '20:00',
                    duration: 120,
                    notes: 'Salir con amigos, cena, juegos de mesa, evento'
                }
            ]
        },
        {
            id: 'recovery',
            name: 'Día de Recuperación',
            icon: '🛋️',
            type: 'predefined',
            description: 'Para cuando necesitas descansar. Mínimo esfuerzo, máxima restauración.',
            blocks: [
                {
                    id: 'rest-morning',
                    category: 'descanso-pasivo',
                    title: 'Despertar Sin Prisa',
                    startTime: '08:30',
                    duration: 90,
                    notes: 'Quedarse en cama, dormir más si el cuerpo lo pide'
                },
                {
                    id: 'gentle-start',
                    category: 'autocuidado',
                    title: 'Inicio Suave',
                    startTime: '10:00',
                    duration: 30,
                    notes: 'Desayuno simple, lo que sea fácil'
                },
                {
                    id: 'gentle-movement',
                    category: 'movimiento',
                    title: 'Movimiento Suave',
                    startTime: '11:00',
                    duration: 15,
                    notes: 'Estiramientos muy ligeros, caminar 5min si te apetece'
                },
                {
                    id: 'rest-activity',
                    category: 'descanso-pasivo',
                    title: 'Actividad Relajante',
                    startTime: '12:00',
                    duration: 120,
                    notes: 'Leer, ver serie, escuchar música, lo que te relaje'
                },
                {
                    id: 'simple-lunch',
                    category: 'autocuidado',
                    title: 'Comida Simple',
                    startTime: '14:00',
                    duration: 30,
                    notes: 'Algo nutritivo pero fácil, sin complicaciones'
                },
                {
                    id: 'nap',
                    category: 'descanso-pasivo',
                    title: 'Siesta',
                    startTime: '15:00',
                    duration: 30,
                    notes: 'Siesta reparadora'
                },
                {
                    id: 'gentle-hobby',
                    category: 'descanso-activo',
                    title: 'Hobby Tranquilo',
                    startTime: '16:00',
                    duration: 60,
                    notes: 'Algo que disfrutes sin presión: dibujar, cocinar, jardinería'
                },
                {
                    id: 'light-social',
                    category: 'conexion',
                    title: 'Conexión Ligera',
                    startTime: '18:00',
                    duration: 30,
                    notes: 'Texto o llamada corta a alguien querido'
                },
                {
                    id: 'evening-rest',
                    category: 'descanso-pasivo',
                    title: 'Noche Tranquila',
                    startTime: '19:00',
                    duration: 120,
                    notes: 'Cena simple, actividad relajante, a dormir temprano'
                }
            ]
        },
        {
            id: 'intensive',
            name: 'Día Intenso',
            icon: '🚀',
            type: 'predefined',
            description: 'Para días con mucho trabajo, pero incluyendo pausas obligatorias para evitar burnout.',
            blocks: [
                {
                    id: 'early-start',
                    category: 'autocuidado',
                    title: 'Inicio Temprano',
                    startTime: '06:30',
                    duration: 20,
                    notes: 'Rutina mínima pero consistente'
                },
                {
                    id: 'quick-exercise',
                    category: 'movimiento',
                    title: 'Ejercicio Rápido',
                    startTime: '06:50',
                    duration: 15,
                    notes: '15min de movimiento, no negociable'
                },
                {
                    id: 'deep-work-morning',
                    category: 'trabajo',
                    title: 'Trabajo Profundo',
                    startTime: '08:00',
                    duration: 150,
                    notes: 'Bloque largo sin interrupciones'
                },
                {
                    id: 'mandatory-break-1',
                    category: 'descanso-activo',
                    title: 'Pausa OBLIGATORIA',
                    startTime: '10:30',
                    duration: 15,
                    notes: 'Levantarse, caminar, estirarse - NO saltarse'
                },
                {
                    id: 'work-sprint-2',
                    category: 'trabajo',
                    title: 'Sprint de Trabajo',
                    startTime: '10:45',
                    duration: 120,
                    notes: 'Máxima productividad'
                },
                {
                    id: 'lunch-break',
                    category: 'autocuidado',
                    title: 'Comida Real',
                    startTime: '13:00',
                    duration: 30,
                    notes: 'Comer sentado, alejar laptop - NO working lunch'
                },
                {
                    id: 'walk-mandatory',
                    category: 'movimiento',
                    title: 'Caminar 10min',
                    startTime: '13:30',
                    duration: 10,
                    notes: 'Resetear mente antes de tarde'
                },
                {
                    id: 'work-afternoon',
                    category: 'trabajo',
                    title: 'Trabajo Tarde',
                    startTime: '14:00',
                    duration: 150,
                    notes: 'Continuar con tareas prioritarias'
                },
                {
                    id: 'mandatory-break-2',
                    category: 'descanso-activo',
                    title: 'Pausa OBLIGATORIA 2',
                    startTime: '16:30',
                    duration: 15,
                    notes: 'Snack, café, estiramiento - prevenir agotamiento'
                },
                {
                    id: 'final-work',
                    category: 'trabajo',
                    title: 'Cierre Productivo',
                    startTime: '17:00',
                    duration: 90,
                    notes: 'Terminar pendientes, organizar mañana'
                },
                {
                    id: 'decompress',
                    category: 'descanso-activo',
                    title: 'Descomprimir',
                    startTime: '19:00',
                    duration: 45,
                    notes: 'Actividad que desconecte del trabajo'
                },
                {
                    id: 'light-evening',
                    category: 'descanso-pasivo',
                    title: 'Noche Ligera',
                    startTime: '20:30',
                    duration: 90,
                    notes: 'Descanso real antes de dormir'
                }
            ]
        },
        {
            id: 'minimal-adhd',
            name: 'ADHD Simplificado',
            icon: '⚡',
            type: 'predefined',
            description: 'Rutina ultra-simple con máximo 3 bloques. Enfocada en consistencia, no perfección.',
            blocks: [
                {
                    id: 'morning-anchor',
                    category: 'autocuidado',
                    title: 'Ancla Matutina',
                    startTime: '08:00',
                    duration: 15,
                    notes: 'Lo mínimo: levantarse + agua + desayuno simple. Eso es TODO.'
                },
                {
                    id: 'one-thing',
                    category: 'trabajo',
                    title: 'UNA Cosa Importante',
                    startTime: '10:00',
                    duration: 30,
                    notes: 'Solo UNA tarea. Si haces más, genial. Si no, está OK.'
                },
                {
                    id: 'movement-any',
                    category: 'movimiento',
                    title: 'Mover el Cuerpo',
                    startTime: '16:00',
                    duration: 10,
                    notes: 'Cualquier movimiento cuenta: bailar, caminar, estirarse'
                }
            ]
        }
    ],

    /**
     * Inicializar plantillas en el storage si no existen
     */
    init() {
        const existingTemplates = Storage.getTemplates();

        // Si no hay plantillas, guardar las predefinidas
        if (existingTemplates.length === 0) {
            this.predefined.forEach(template => {
                Storage.saveTemplate(template);
            });
        }
    },

    /**
     * Obtener una plantilla por ID
     * @param {string} id - ID de la plantilla
     * @returns {Object|null}
     */
    getById(id) {
        return this.predefined.find(t => t.id === id) || Storage.getTemplate(id);
    },

    /**
     * Obtener todas las plantillas (predefinidas + personalizadas)
     * @returns {Array}
     */
    getAll() {
        return Storage.getTemplates();
    },

    /**
     * Crear plantilla desde rutina actual
     * @param {string} name - Nombre de la plantilla
     * @param {string} description - Descripción
     * @returns {Object} Nueva plantilla
     */
    createFromCurrent(name, description) {
        const currentRoutine = Storage.getCurrentRoutine();
        if (!currentRoutine || currentRoutine.blocks.length === 0) {
            return null;
        }

        const template = {
            id: Storage.generateId(),
            name: name || 'Mi Rutina Personalizada',
            icon: '⭐',
            type: 'custom',
            description: description || 'Rutina personalizada creada por mí',
            blocks: JSON.parse(JSON.stringify(currentRoutine.blocks)), // Deep copy
            createdAt: new Date().toISOString()
        };

        Storage.saveTemplate(template);
        return template;
    },

    /**
     * Calcular estadísticas de una plantilla
     * @param {Object} template - Plantilla
     * @returns {Object} Estadísticas
     */
    getTemplateStats(template) {
        const blocks = template.blocks || [];
        const totalDuration = blocks.reduce((sum, block) => sum + (block.duration || 0), 0);

        // Contar bloques por categoría
        const byCategory = blocks.reduce((acc, block) => {
            acc[block.category] = (acc[block.category] || 0) + 1;
            return acc;
        }, {});

        // Calcular balance
        const totalBlocks = blocks.length;
        const balance = Object.keys(byCategory).map(category => ({
            category,
            count: byCategory[category],
            percentage: ((byCategory[category] / totalBlocks) * 100).toFixed(1)
        }));

        return {
            totalBlocks,
            totalDuration,
            balance,
            categories: Object.keys(byCategory).length
        };
    }
};

// Inicializar plantillas
Templates.init();
