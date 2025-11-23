// Sistema de Reseñas
class SistemaResenas {
    constructor() {
        this.alertSystem = window.barberiaApp.alertSystem;
        this.puntuacionActual = 0;
        this.init();
    }
    
    init() {
        this.configurarEstrellas();
        this.configurarFormulario();
    }
    
    configurarEstrellas() {
        const estrellas = document.querySelectorAll('.rating-stars i[data-rating]');
        
        estrellas.forEach(estrella => {
            estrella.addEventListener('mouseenter', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                this.resaltarEstrellas(rating);
            });
            
            estrella.addEventListener('mouseleave', () => {
                this.resaltarEstrellas(this.puntuacionActual);
            });
            
            estrella.addEventListener('click', (e) => {
                this.puntuacionActual = parseInt(e.target.dataset.rating);
                document.getElementById('puntuacion').value = this.puntuacionActual;
                this.resaltarEstrellas(this.puntuacionActual);
                this.alertSystem.info(`Puntuación: ${this.puntuacionActual} estrellas`);
            });
        });
    }
    
    resaltarEstrellas(puntuacion) {
        const estrellas = document.querySelectorAll('.rating-stars i[data-rating]');
        
        estrellas.forEach(estrella => {
            const rating = parseInt(estrella.dataset.rating);
            
            if (rating <= puntuacion) {
                estrella.classList.remove('far');
                estrella.classList.add('fas');
            } else {
                estrella.classList.remove('fas');
                estrella.classList.add('far');
            }
        });
    }
    
    configurarFormulario() {
        document.getElementById('reseña-form').addEventListener('submit', (e) => {
            this.procesarResena(e);
        });
    }
    
    procesarResena(e) {
        e.preventDefault();
        
        const datos = {
            cliente: document.getElementById('reseña-nombre').value,
            barbero: document.getElementById('reseña-barbero').value,
            puntuacion: this.puntuacionActual,
            comentario: document.getElementById('reseña-comentario').value,
            fecha: new Date().toISOString().split('T')[0]
        };
        
        if (!this.validarResena(datos)) {
            return;
        }
        
        this.guardarResena(datos);
    }
    
    validarResena(datos) {
        if (!datos.cliente || !datos.barbero || !datos.puntuacion || !datos.comentario) {
            this.alertSystem.error('Por favor completa todos los campos');
            return false;
        }
        
        if (datos.puntuacion === 0) {
            this.alertSystem.error('Por favor selecciona una puntuación');
            return false;
        }
        
        if (datos.comentario.length < 10) {
            this.alertSystem.error('El comentario debe tener al menos 10 caracteres');
            return false;
        }
        
        return true;
    }
    
    guardarResena(datos) {
        const nuevaResena = {
            id: Date.now(),
            ...datos
        };
        
        appData.reseñas.unshift(nuevaResena);
        
        this.alertSystem.success(`
            ¡Reseña publicada!<br>
            Gracias <strong>${datos.cliente}</strong> por tu feedback.<br>
            Tu opinión ayuda a mejorar nuestro servicio.
        `, 6000);
        
        // Actualizar la vista
        window.barberiaApp.cargarReseñas();
        window.barberiaApp.actualizarRatingBarberos();
        
        // Reiniciar formulario
        document.getElementById('reseña-form').reset();
        this.puntuacionActual = 0;
        document.getElementById('puntuacion').value = 0;
        this.resaltarEstrellas(0);
    }
}

// Inicializar sistema de reseñas
document.addEventListener('DOMContentLoaded', () => {
    window.sistemaResenas = new SistemaResenas();
});