/**
 * STORAGE.JS
 * Sistema de almacenamiento local usando localStorage
 * Gestiona rutinas, plantillas, configuraciones y datos del usuario
 */

const Storage = {
    // Claves de localStorage
    KEYS: {
        CURRENT_ROUTINE: 'rb_current_routine',
        TEMPLATES: 'rb_templates',
        SETTINGS: 'rb_settings',
        HISTORY: 'rb_history',
        DOPAMINE_FAVORITES: 'rb_dopamine_favorites'
    },

    /**
     * Inicializar storage con valores por defecto si no existen
     */
    init() {
        // Si no hay plantillas, crear las predefinidas
        if (!this.get(this.KEYS.TEMPLATES)) {
            this.set(this.KEYS.TEMPLATES, []); // Se llenarán desde templates.js
        }

        // Si no hay configuración, crear por defecto
        if (!this.get(this.KEYS.SETTINGS)) {
            this.set(this.KEYS.SETTINGS, {
                theme: 'light',
                notifications: true,
                startTime: '06:00',
                endTime: '23:00',
                firstName: ''
            });
        }

        // Si no hay historial, crear array vacío
        if (!this.get(this.KEYS.HISTORY)) {
            this.set(this.KEYS.HISTORY, []);
        }

        // Si no hay favoritos de dopamina
        if (!this.get(this.KEYS.DOPAMINE_FAVORITES)) {
            this.set(this.KEYS.DOPAMINE_FAVORITES, []);
        }
    },

    /**
     * Guardar dato en localStorage
     * @param {string} key - Clave
     * @param {any} value - Valor (se convierte a JSON)
     */
    set(key, value) {
        try {
            const jsonValue = JSON.stringify(value);
            localStorage.setItem(key, jsonValue);
            return true;
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
            return false;
        }
    },

    /**
     * Obtener dato de localStorage
     * @param {string} key - Clave
     * @returns {any} Valor parseado o null si no existe
     */
    get(key) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        } catch (error) {
            console.error('Error leyendo de localStorage:', error);
            return null;
        }
    },

    /**
     * Eliminar dato de localStorage
     * @param {string} key - Clave
     */
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error eliminando de localStorage:', error);
            return false;
        }
    },

    /**
     * Limpiar todo el localStorage (reset completo)
     */
    clear() {
        try {
            localStorage.clear();
            this.init(); // Reinicializar con valores por defecto
            return true;
        } catch (error) {
            console.error('Error limpiando localStorage:', error);
            return false;
        }
    },

    /**
     * Guardar la rutina actual del día
     * @param {Object} routine - Objeto con los bloques de la rutina
     */
    saveCurrentRoutine(routine) {
        const routineData = {
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            blocks: routine.blocks || [],
            completedBlocks: routine.completedBlocks || [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        return this.set(this.KEYS.CURRENT_ROUTINE, routineData);
    },

    /**
     * Obtener la rutina actual
     * @returns {Object|null}
     */
    getCurrentRoutine() {
        const routine = this.get(this.KEYS.CURRENT_ROUTINE);
        const today = new Date().toISOString().split('T')[0];

        // Si la rutina es de hoy, devolverla
        if (routine && routine.date === today) {
            return routine;
        }

        // Si es de otro día, guardar en historial y limpiar
        if (routine && routine.date !== today) {
            this.addToHistory(routine);
            this.remove(this.KEYS.CURRENT_ROUTINE);
        }

        return null;
    },

    /**
     * Marcar un bloque como completado
     * @param {string} blockId - ID del bloque
     */
    toggleBlockCompletion(blockId) {
        const routine = this.getCurrentRoutine() || { blocks: [], completedBlocks: [] };

        if (routine.completedBlocks.includes(blockId)) {
            // Si ya está completado, quitarlo
            routine.completedBlocks = routine.completedBlocks.filter(id => id !== blockId);
        } else {
            // Si no está completado, añadirlo
            routine.completedBlocks.push(blockId);
        }

        routine.updatedAt = new Date().toISOString();
        return this.saveCurrentRoutine(routine);
    },

    /**
     * Guardar una plantilla
     * @param {Object} template - Plantilla de rutina
     */
    saveTemplate(template) {
        const templates = this.get(this.KEYS.TEMPLATES) || [];

        template.id = template.id || this.generateId();
        template.createdAt = template.createdAt || new Date().toISOString();
        template.updatedAt = new Date().toISOString();

        // Si ya existe, actualizar; si no, añadir
        const existingIndex = templates.findIndex(t => t.id === template.id);
        if (existingIndex >= 0) {
            templates[existingIndex] = template;
        } else {
            templates.push(template);
        }

        return this.set(this.KEYS.TEMPLATES, templates);
    },

    /**
     * Obtener todas las plantillas
     * @returns {Array}
     */
    getTemplates() {
        return this.get(this.KEYS.TEMPLATES) || [];
    },

    /**
     * Obtener una plantilla por ID
     * @param {string} id - ID de la plantilla
     * @returns {Object|null}
     */
    getTemplate(id) {
        const templates = this.getTemplates();
        return templates.find(t => t.id === id) || null;
    },

    /**
     * Eliminar una plantilla
     * @param {string} id - ID de la plantilla
     */
    deleteTemplate(id) {
        const templates = this.getTemplates();
        const filtered = templates.filter(t => t.id !== id);
        return this.set(this.KEYS.TEMPLATES, filtered);
    },

    /**
     * Cargar una plantilla como rutina actual
     * @param {string} templateId - ID de la plantilla
     */
    loadTemplate(templateId) {
        const template = this.getTemplate(templateId);
        if (!template) return false;

        const routine = {
            date: new Date().toISOString().split('T')[0],
            blocks: JSON.parse(JSON.stringify(template.blocks)), // Deep copy
            completedBlocks: [],
            fromTemplate: template.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        return this.saveCurrentRoutine(routine);
    },

    /**
     * Añadir rutina al historial
     * @param {Object} routine - Rutina completada
     */
    addToHistory(routine) {
        const history = this.get(this.KEYS.HISTORY) || [];

        // Evitar duplicados (misma fecha)
        const existingIndex = history.findIndex(h => h.date === routine.date);
        if (existingIndex >= 0) {
            history[existingIndex] = routine;
        } else {
            history.push(routine);
        }

        // Mantener solo últimos 90 días
        const MAX_HISTORY_DAYS = 90;
        if (history.length > MAX_HISTORY_DAYS) {
            history.sort((a, b) => new Date(b.date) - new Date(a.date));
            history.splice(MAX_HISTORY_DAYS);
        }

        return this.set(this.KEYS.HISTORY, history);
    },

    /**
     * Obtener historial de rutinas
     * @param {number} days - Número de días hacia atrás (default: 7)
     * @returns {Array}
     */
    getHistory(days = 7) {
        const history = this.get(this.KEYS.HISTORY) || [];
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);

        return history
            .filter(h => new Date(h.date) >= cutoffDate)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    /**
     * Obtener configuración
     * @returns {Object}
     */
    getSettings() {
        return this.get(this.KEYS.SETTINGS) || {};
    },

    /**
     * Actualizar configuración
     * @param {Object} settings - Configuración parcial o completa
     */
    updateSettings(settings) {
        const current = this.getSettings();
        const updated = { ...current, ...settings };
        return this.set(this.KEYS.SETTINGS, updated);
    },

    /**
     * Exportar todos los datos
     * @returns {Object} Todos los datos del usuario
     */
    exportData() {
        return {
            version: '1.0',
            exportDate: new Date().toISOString(),
            data: {
                currentRoutine: this.get(this.KEYS.CURRENT_ROUTINE),
                templates: this.get(this.KEYS.TEMPLATES),
                history: this.get(this.KEYS.HISTORY),
                settings: this.get(this.KEYS.SETTINGS),
                dopamineFavorites: this.get(this.KEYS.DOPAMINE_FAVORITES)
            }
        };
    },

    /**
     * Importar datos
     * @param {Object} data - Datos exportados previamente
     * @returns {boolean} True si se importó correctamente
     */
    importData(data) {
        try {
            if (!data || !data.version || !data.data) {
                throw new Error('Formato de datos inválido');
            }

            // Importar cada sección
            if (data.data.currentRoutine) {
                this.set(this.KEYS.CURRENT_ROUTINE, data.data.currentRoutine);
            }
            if (data.data.templates) {
                this.set(this.KEYS.TEMPLATES, data.data.templates);
            }
            if (data.data.history) {
                this.set(this.KEYS.HISTORY, data.data.history);
            }
            if (data.data.settings) {
                this.set(this.KEYS.SETTINGS, data.data.settings);
            }
            if (data.data.dopamineFavorites) {
                this.set(this.KEYS.DOPAMINE_FAVORITES, data.data.dopamineFavorites);
            }

            return true;
        } catch (error) {
            console.error('Error importando datos:', error);
            return false;
        }
    },

    /**
     * Generar ID único
     * @returns {string}
     */
    generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    /**
     * Obtener estadísticas generales
     * @returns {Object}
     */
    getStats() {
        const history = this.get(this.KEYS.HISTORY) || [];
        const currentRoutine = this.getCurrentRoutine();

        // Calcular estadísticas
        const totalDays = history.length;
        const totalBlocks = history.reduce((sum, day) => sum + day.blocks.length, 0);
        const totalCompleted = history.reduce((sum, day) => sum + day.completedBlocks.length, 0);
        const completionRate = totalBlocks > 0 ? (totalCompleted / totalBlocks * 100).toFixed(1) : 0;

        // Categoría más usada
        const categoryCount = {};
        history.forEach(day => {
            day.blocks.forEach(block => {
                categoryCount[block.category] = (categoryCount[block.category] || 0) + 1;
            });
        });

        const mostUsedCategory = Object.keys(categoryCount).length > 0
            ? Object.keys(categoryCount).reduce((a, b) => categoryCount[a] > categoryCount[b] ? a : b)
            : null;

        return {
            totalDays,
            totalBlocks,
            totalCompleted,
            completionRate,
            mostUsedCategory,
            currentStreak: this.calculateStreak(history),
            avgBlocksPerDay: totalDays > 0 ? (totalBlocks / totalDays).toFixed(1) : 0
        };
    },

    /**
     * Calcular racha de días consecutivos
     * @param {Array} history - Historial de rutinas
     * @returns {number}
     */
    calculateStreak(history) {
        if (history.length === 0) return 0;

        const sortedHistory = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
        let streak = 0;
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        for (const day of sortedHistory) {
            const dayDate = new Date(day.date);
            dayDate.setHours(0, 0, 0, 0);

            const diffDays = Math.floor((currentDate - dayDate) / (1000 * 60 * 60 * 24));

            if (diffDays === streak) {
                streak++;
                currentDate = dayDate;
            } else {
                break;
            }
        }

        return streak;
    },

    /**
     * Toggle favorito de momento de dopamina
     * @param {string} momentId - ID del momento
     */
    toggleDopamineFavorite(momentId) {
        const favorites = this.get(this.KEYS.DOPAMINE_FAVORITES) || [];

        if (favorites.includes(momentId)) {
            const filtered = favorites.filter(id => id !== momentId);
            return this.set(this.KEYS.DOPAMINE_FAVORITES, filtered);
        } else {
            favorites.push(momentId);
            return this.set(this.KEYS.DOPAMINE_FAVORITES, favorites);
        }
    },

    /**
     * Comprobar si un momento es favorito
     * @param {string} momentId - ID del momento
     * @returns {boolean}
     */
    isDopamineFavorite(momentId) {
        const favorites = this.get(this.KEYS.DOPAMINE_FAVORITES) || [];
        return favorites.includes(momentId);
    }
};

// Inicializar storage al cargar
Storage.init();
