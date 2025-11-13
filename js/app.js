/**
 * APP.JS
 * Lógica principal de la aplicación Routine Builder
 */

const App = {
    // Estado de la aplicación
    state: {
        currentView: 'today',
        currentRoutine: null,
        draggingBlock: null,
        editingBlock: null
    },

    /**
     * Inicializar aplicación
     */
    init() {
        console.log('🚀 Iniciando Routine Builder...');

        // Cargar rutina actual
        this.loadCurrentRoutine();

        // Configurar event listeners
        this.setupEventListeners();

        // Renderizar vistas iniciales
        this.renderToday();
        this.renderTemplates();
        this.renderDopamineMoments();

        // Actualizar fecha
        this.updateCurrentDate();

        console.log('✅ Aplicación iniciada correctamente');
    },

    /**
     * Configurar todos los event listeners
     */
    setupEventListeners() {
        // Navegación
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.target.dataset.view;
                this.switchView(view);
            });
        });

        // Botones de acción
        document.getElementById('btn-load-template')?.addEventListener('click', () => {
            this.showLoadTemplateModal();
        });

        document.getElementById('btn-save-routine')?.addEventListener('click', () => {
            this.saveRoutineAsTemplate();
        });

        document.getElementById('btn-create-template')?.addEventListener('click', () => {
            this.saveRoutineAsTemplate();
        });

        // Drag and drop para bloques
        this.setupDragAndDrop();

        // Botones de añadir (para móvil)
        this.setupAddButtons();

        // Botones de configuración
        document.getElementById('btn-export')?.addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('btn-import')?.addEventListener('click', () => {
            this.importData();
        });

        document.getElementById('btn-reset')?.addEventListener('click', () => {
            this.resetAll();
        });

        // Cerrar modales
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                modal.classList.remove('active');
            });
        });

        // Cerrar modal al hacer click fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Formulario de editar bloque
        document.getElementById('form-edit-block')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveBlockEdit();
        });

        document.getElementById('btn-delete-block')?.addEventListener('click', () => {
            this.deleteCurrentBlock();
        });

        // Filtros de dopamina
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const filter = e.target.dataset.filter;
                this.filterDopamineMoments(filter);
            });
        });
    },

    /**
     * Cambiar de vista
     */
    switchView(viewName) {
        // Ocultar todas las vistas
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Mostrar vista seleccionada
        document.getElementById(`view-${viewName}`).classList.add('active');

        // Actualizar botones de navegación
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === viewName) {
                btn.classList.add('active');
            }
        });

        this.state.currentView = viewName;
    },

    /**
     * Cargar rutina actual del día
     */
    loadCurrentRoutine() {
        const routine = Storage.getCurrentRoutine();
        this.state.currentRoutine = routine || { blocks: [], completedBlocks: [] };
    },

    /**
     * Actualizar fecha actual
     */
    updateCurrentDate() {
        const dateEl = document.getElementById('current-date');
        if (!dateEl) return;

        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateStr = new Date().toLocaleDateString('es-ES', options);
        dateEl.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    },

    /**
     * Renderizar vista "Hoy"
     */
    renderToday() {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;

        const blocks = this.state.currentRoutine.blocks || [];

        if (blocks.length === 0) {
            timeline.innerHTML = `
                <div class="timeline-placeholder">
                    <p>👆 Arrastra bloques aquí para crear tu rutina</p>
                    <p class="placeholder-hint">O carga una plantilla predefinida</p>
                </div>
            `;
        } else {
            timeline.innerHTML = blocks.map(block => this.createBlockHTML(block)).join('');

            // Event listeners para bloques
            timeline.querySelectorAll('.timeline-block').forEach(blockEl => {
                blockEl.addEventListener('click', (e) => {
                    const blockId = e.currentTarget.dataset.blockId;
                    this.editBlock(blockId);
                });

                // Toggle completado con doble click
                blockEl.addEventListener('dblclick', (e) => {
                    e.preventDefault();
                    const blockId = e.currentTarget.dataset.blockId;
                    this.toggleBlockCompletion(blockId);
                });
            });
        }

        // Actualizar estadísticas
        this.updateStats();

        // Actualizar gráfico de balance
        this.updateBalanceChart();
    },

    /**
     * Crear HTML para un bloque en el timeline
     */
    createBlockHTML(block) {
        const isCompleted = this.state.currentRoutine.completedBlocks.includes(block.id);
        const completedClass = isCompleted ? 'completed' : '';

        return `
            <div class="timeline-block ${completedClass}"
                 data-block-id="${block.id}"
                 data-category="${block.category}">
                <div class="timeline-block-header">
                    <span class="timeline-block-time">${block.startTime}</span>
                    <span class="timeline-block-duration">${block.duration}min</span>
                </div>
                <div class="timeline-block-title">${block.title}</div>
                ${block.notes ? `<div class="timeline-block-notes">${block.notes}</div>` : ''}
            </div>
        `;
    },

    /**
     * Setup drag and drop
     */
    setupDragAndDrop() {
        const draggables = document.querySelectorAll('.draggable');
        const timeline = document.getElementById('timeline');

        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', (e) => {
                draggable.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'copy';

                const blockData = {
                    category: draggable.dataset.category,
                    duration: parseInt(draggable.dataset.duration),
                    title: draggable.querySelector('.block-label').textContent
                };

                e.dataTransfer.setData('application/json', JSON.stringify(blockData));
            });

            draggable.addEventListener('dragend', () => {
                draggable.classList.remove('dragging');
            });
        });

        if (timeline) {
            timeline.addEventListener('dragover', (e) => {
                e.preventDefault();
                timeline.classList.add('drag-over');
            });

            timeline.addEventListener('dragleave', () => {
                timeline.classList.remove('drag-over');
            });

            timeline.addEventListener('drop', (e) => {
                e.preventDefault();
                timeline.classList.remove('drag-over');

                try {
                    const blockData = JSON.parse(e.dataTransfer.getData('application/json'));
                    this.addBlock(blockData);
                } catch (error) {
                    console.error('Error añadiendo bloque:', error);
                    this.showToast('Error añadiendo bloque', 'error');
                }
            });
        }
    },

    /**
     * Setup botones de añadir (alternativa a drag & drop para móvil)
     */
    setupAddButtons() {
        document.querySelectorAll('.block-add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const block = e.target.closest('.block');
                const blockData = {
                    category: block.dataset.category,
                    duration: parseInt(block.dataset.duration),
                    title: block.querySelector('.block-label').textContent
                };
                this.addBlock(blockData);
            });
        });
    },

    /**
     * Añadir nuevo bloque a la rutina
     */
    addBlock(blockData) {
        const newBlock = {
            id: Storage.generateId(),
            category: blockData.category,
            title: blockData.title,
            startTime: this.calculateNextStartTime(),
            duration: blockData.duration,
            notes: ''
        };

        this.state.currentRoutine.blocks.push(newBlock);
        Storage.saveCurrentRoutine(this.state.currentRoutine);

        this.renderToday();
        this.showToast('Bloque añadido', 'success');
    },

    /**
     * Calcular próxima hora de inicio
     */
    calculateNextStartTime() {
        const blocks = this.state.currentRoutine.blocks;
        if (blocks.length === 0) {
            return '09:00';
        }

        const lastBlock = blocks[blocks.length - 1];
        const [hours, minutes] = lastBlock.startTime.split(':').map(Number);
        const totalMinutes = hours * 60 + minutes + lastBlock.duration;

        const newHours = Math.floor(totalMinutes / 60);
        const newMinutes = totalMinutes % 60;

        return `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
    },

    /**
     * Editar bloque
     */
    editBlock(blockId) {
        const block = this.state.currentRoutine.blocks.find(b => b.id === blockId);
        if (!block) return;

        this.state.editingBlock = block;

        // Llenar formulario
        document.getElementById('block-title').value = block.title;
        document.getElementById('block-start').value = block.startTime;
        document.getElementById('block-duration').value = block.duration;
        document.getElementById('block-notes').value = block.notes || '';

        // Mostrar modal
        document.getElementById('modal-edit-block').classList.add('active');
    },

    /**
     * Guardar edición de bloque
     */
    saveBlockEdit() {
        if (!this.state.editingBlock) return;

        this.state.editingBlock.title = document.getElementById('block-title').value;
        this.state.editingBlock.startTime = document.getElementById('block-start').value;
        this.state.editingBlock.duration = parseInt(document.getElementById('block-duration').value);
        this.state.editingBlock.notes = document.getElementById('block-notes').value;

        Storage.saveCurrentRoutine(this.state.currentRoutine);
        this.renderToday();

        // Cerrar modal
        document.getElementById('modal-edit-block').classList.remove('active');
        this.showToast('Bloque actualizado', 'success');
    },

    /**
     * Eliminar bloque actual
     */
    deleteCurrentBlock() {
        if (!this.state.editingBlock) return;

        if (confirm('¿Seguro que quieres eliminar este bloque?')) {
            this.state.currentRoutine.blocks = this.state.currentRoutine.blocks.filter(
                b => b.id !== this.state.editingBlock.id
            );

            Storage.saveCurrentRoutine(this.state.currentRoutine);
            this.renderToday();

            document.getElementById('modal-edit-block').classList.remove('active');
            this.showToast('Bloque eliminado', 'success');
        }
    },

    /**
     * Toggle completado de bloque
     */
    toggleBlockCompletion(blockId) {
        Storage.toggleBlockCompletion(blockId);
        this.loadCurrentRoutine();
        this.renderToday();
    },

    /**
     * Actualizar estadísticas
     */
    updateStats() {
        const blocks = this.state.currentRoutine.blocks || [];
        const completed = this.state.currentRoutine.completedBlocks || [];

        document.getElementById('blocks-count').textContent = blocks.length;
        document.getElementById('blocks-completed').textContent = completed.length;
    },

    /**
     * Actualizar gráfico de balance
     */
    updateBalanceChart() {
        const balanceBar = document.getElementById('balance-bar');
        const balanceLegend = document.getElementById('balance-legend');
        if (!balanceBar || !balanceLegend) return;

        const blocks = this.state.currentRoutine.blocks || [];
        if (blocks.length === 0) {
            balanceBar.innerHTML = '';
            balanceLegend.innerHTML = '<p class="placeholder-hint">Añade bloques para ver el balance</p>';
            return;
        }

        // Contar por categoría
        const categoryCount = blocks.reduce((acc, block) => {
            acc[block.category] = (acc[block.category] || 0) + 1;
            return acc;
        }, {});

        const total = blocks.length;

        // Colores por categoría
        const colors = {
            trabajo: 'var(--color-trabajo)',
            movimiento: 'var(--color-movimiento)',
            'descanso-activo': 'var(--color-descanso-activo)',
            'descanso-pasivo': 'var(--color-descanso-pasivo)',
            conexion: 'var(--color-conexion)',
            autocuidado: 'var(--color-autocuidado)',
            crecimiento: 'var(--color-crecimiento)'
        };

        const labels = {
            trabajo: 'Trabajo',
            movimiento: 'Movimiento',
            'descanso-activo': 'Descanso Activo',
            'descanso-pasivo': 'Descanso Pasivo',
            conexion: 'Conexión',
            autocuidado: 'Autocuidado',
            crecimiento: 'Crecimiento'
        };

        // Renderizar barra
        balanceBar.innerHTML = Object.keys(categoryCount).map(category => {
            const percentage = (categoryCount[category] / total * 100).toFixed(1);
            return `
                <div class="balance-segment"
                     style="width: ${percentage}%; background-color: ${colors[category]}"
                     title="${labels[category]}: ${percentage}%">
                </div>
            `;
        }).join('');

        // Renderizar leyenda
        balanceLegend.innerHTML = Object.keys(categoryCount).map(category => {
            const percentage = (categoryCount[category] / total * 100).toFixed(1);
            return `
                <div class="legend-item">
                    <div class="legend-color" style="background-color: ${colors[category]}"></div>
                    <span>${labels[category]}: ${percentage}%</span>
                </div>
            `;
        }).join('');
    },

    /**
     * Mostrar modal para cargar plantilla
     */
    showLoadTemplateModal() {
        const modal = document.getElementById('modal-load-template');
        const templatesList = document.getElementById('modal-templates-list');

        const templates = Templates.getAll();

        if (templates.length === 0) {
            templatesList.innerHTML = '<p class="empty-state-message">No hay plantillas disponibles</p>';
        } else {
            templatesList.innerHTML = templates.map(template => `
                <div class="template-card" data-template-id="${template.id}">
                    <div class="template-card-header">
                        <div class="template-icon">${template.icon}</div>
                        <div class="template-info">
                            <h3>${template.name}</h3>
                            <p class="template-type">${template.type === 'predefined' ? 'Predefinida' : 'Personalizada'}</p>
                        </div>
                    </div>
                    <p class="template-description">${template.description}</p>
                    <div class="template-stats">
                        <span class="template-stat">
                            <span class="template-stat-icon">📦</span>
                            ${template.blocks.length} bloques
                        </span>
                    </div>
                </div>
            `).join('');

            // Event listeners
            templatesList.querySelectorAll('.template-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const templateId = e.currentTarget.dataset.templateId;
                    this.loadTemplateToRoutine(templateId);
                    modal.classList.remove('active');
                });
            });
        }

        modal.classList.add('active');
    },

    /**
     * Cargar plantilla como rutina actual
     */
    loadTemplateToRoutine(templateId) {
        Storage.loadTemplate(templateId);
        this.loadCurrentRoutine();
        this.renderToday();
        this.showToast('Plantilla cargada', 'success');
    },

    /**
     * Guardar rutina actual como plantilla
     */
    saveRoutineAsTemplate() {
        if (this.state.currentRoutine.blocks.length === 0) {
            this.showToast('No hay bloques para guardar', 'warning');
            return;
        }

        const name = prompt('Nombre de la plantilla:');
        if (!name) return;

        const description = prompt('Descripción (opcional):') || 'Rutina personalizada';

        const template = Templates.createFromCurrent(name, description);
        if (template) {
            this.renderTemplates();
            this.showToast('Plantilla guardada', 'success');
        } else {
            this.showToast('Error guardando plantilla', 'error');
        }
    },

    /**
     * Renderizar plantillas
     */
    renderTemplates() {
        const grid = document.getElementById('templates-grid');
        if (!grid) return;

        const templates = Templates.getAll();

        if (templates.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <h3 class="empty-state-title">No hay plantillas</h3>
                    <p class="empty-state-message">Crea tu primera rutina y guárdala como plantilla</p>
                </div>
            `;
        } else {
            grid.innerHTML = templates.map(template => {
                const stats = Templates.getTemplateStats(template);
                return `
                    <div class="template-card" data-template-id="${template.id}">
                        <div class="template-card-header">
                            <div class="template-icon">${template.icon}</div>
                            <div class="template-info">
                                <h3>${template.name}</h3>
                                <p class="template-type">${template.type === 'predefined' ? 'Predefinida' : 'Personalizada'}</p>
                            </div>
                        </div>
                        <p class="template-description">${template.description}</p>
                        <div class="template-stats">
                            <span class="template-stat">
                                <span class="template-stat-icon">📦</span>
                                ${stats.totalBlocks} bloques
                            </span>
                            <span class="template-stat">
                                <span class="template-stat-icon">⏱️</span>
                                ${Math.round(stats.totalDuration / 60)}h ${stats.totalDuration % 60}min
                            </span>
                        </div>
                    </div>
                `;
            }).join('');

            // Event listeners
            grid.querySelectorAll('.template-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const templateId = e.currentTarget.dataset.templateId;
                    this.loadTemplateToRoutine(templateId);
                    this.switchView('today');
                });
            });
        }
    },

    /**
     * Renderizar momentos de dopamina
     */
    renderDopamineMoments() {
        const grid = document.getElementById('dopamine-grid');
        if (!grid) return;

        const moments = DopamineMoments.moments;

        grid.innerHTML = moments.map(moment => {
            const isFavorite = Storage.isDopamineFavorite(moment.id);
            return `
                <div class="dopamine-card" data-moment-id="${moment.id}" data-duration="${moment.duration}">
                    <div class="dopamine-card-icon">${moment.icon}</div>
                    <div class="dopamine-card-title">
                        ${moment.title}
                        ${isFavorite ? '⭐' : ''}
                    </div>
                    <div class="dopamine-card-duration">${moment.duration} minutos</div>
                    <div class="dopamine-card-description">${moment.description}</div>
                </div>
            `;
        }).join('');

        // Event listeners
        grid.querySelectorAll('.dopamine-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const momentId = e.currentTarget.dataset.momentId;
                Storage.toggleDopamineFavorite(momentId);
                this.renderDopamineMoments();
            });
        });
    },

    /**
     * Filtrar momentos de dopamina
     */
    filterDopamineMoments(filter) {
        const grid = document.getElementById('dopamine-grid');
        if (!grid) return;

        const moments = DopamineMoments.getFiltered(filter);

        grid.innerHTML = moments.map(moment => {
            const isFavorite = Storage.isDopamineFavorite(moment.id);
            return `
                <div class="dopamine-card" data-moment-id="${moment.id}">
                    <div class="dopamine-card-icon">${moment.icon}</div>
                    <div class="dopamine-card-title">
                        ${moment.title}
                        ${isFavorite ? '⭐' : ''}
                    </div>
                    <div class="dopamine-card-duration">${moment.duration} minutos</div>
                    <div class="dopamine-card-description">${moment.description}</div>
                </div>
            `;
        }).join('');

        // Event listeners
        grid.querySelectorAll('.dopamine-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const momentId = e.currentTarget.dataset.momentId;
                Storage.toggleDopamineFavorite(momentId);
                this.filterDopamineMoments(filter);
            });
        });
    },

    /**
     * Exportar datos
     */
    exportData() {
        const data = Storage.exportData();
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `routine-builder-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();

        URL.revokeObjectURL(url);
        this.showToast('Datos exportados', 'success');
    },

    /**
     * Importar datos
     */
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';

        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    if (Storage.importData(data)) {
                        this.loadCurrentRoutine();
                        this.renderToday();
                        this.renderTemplates();
                        this.showToast('Datos importados correctamente', 'success');
                    } else {
                        this.showToast('Error importando datos', 'error');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    this.showToast('Archivo inválido', 'error');
                }
            };
            reader.readAsText(file);
        });

        input.click();
    },

    /**
     * Resetear todo
     */
    resetAll() {
        if (confirm('¿Seguro que quieres eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
            if (confirm('¿REALMENTE seguro? Se perderán todas tus rutinas y plantillas.')) {
                Storage.clear();
                Templates.init();
                this.loadCurrentRoutine();
                this.renderToday();
                this.renderTemplates();
                this.showToast('Datos restablecidos', 'success');
            }
        }
    },

    /**
     * Mostrar notificación toast
     */
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <div class="toast-content">
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">×</button>
        `;

        container.appendChild(toast);

        // Animar entrada
        setTimeout(() => toast.classList.add('active'), 10);

        // Event listener para cerrar
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });

        // Auto-cerrar después de 3 segundos
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
};

// Registrar Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then((registration) => {
                console.log('✅ Service Worker registrado correctamente:', registration.scope);
            })
            .catch((error) => {
                console.log('❌ Error registrando Service Worker:', error);
            });
    });
}

// Inicializar aplicación cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}
