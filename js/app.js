// Datos de la aplicación
const appData = {
    servicios: [
        {
            id: 1,
            nombre: "Corte de Cabello Futurista",
            precio: 35000,
            precioPromo: 28000,
            duracion: 45,
            icono: "fas fa-robot",
            descripcion: "Corte con análisis IA y técnicas avanzadas",
            categoria: "corte"
        },
        {
            id: 2,
            nombre: "Arreglo de Barba Premium",
            precio: 25000,
            precioPromo: 20000,
            duracion: 30,
            icono: "fas fa-gem",
            descripcion: "Perfilado y cuidado profesional de barba",
            categoria: "barba"
        },
        {
            id: 3,
            nombre: "Limpieza Facial Tecnológica",
            precio: 40000,
            precioPromo: 32000,
            duracion: 60,
            icono: "fas fa-microchip",
            descripcion: "Limpieza profunda con tecnología láser",
            categoria: "facial"
        },
        {
            id: 4,
            nombre: "Combo Nexus Elite",
            precio: 80000,
            precioPromo: 64000,
            duracion: 90,
            icono: "fas fa-crown",
            descripcion: "Corte + Barba + Limpieza Facial + Tratamiento",
            categoria: "combo"
        },
        {
            id: 5,
            nombre: "Combo Básico Futuro",
            precio: 55000,
            precioPromo: 44000,
            duracion: 75,
            icono: "fas fa-rocket",
            descripcion: "Corte + Barba con productos premium",
            categoria: "combo"
        },
        {
            id: 6,
            nombre: "Tratamiento Capilar IA",
            precio: 45000,
            precioPromo: 36000,
            duracion: 50,
            icono: "fas fa-brain",
            descripcion: "Análisis y tratamiento personalizado con IA",
            categoria: "tratamiento"
        }
    ],
    
    barberos: [
        {
            id: 1,
            nombre: "Alex Quantum",
            especialidad: "Cortes Futuristas",
            experiencia: "8 años",
            descripcion: "Especialista en técnicas avanzadas y diseño con IA",
            avatar: "A",
            color: "#00f3ff"
        },
        {
            id: 2,
            nombre: "Marcus Neo",
            especialidad: "Barbas Arquitectónicas",
            experiencia: "6 años",
            descripcion: "Maestro en diseño geométrico y perfiles precisos",
            avatar: "M",
            color: "#7b2cbf"
        },
        {
            id: 3,
            nombre: "Orion Tech",
            especialidad: "Tecnología Capilar",
            experiencia: "10 años",
            descripcion: "Pionero en integración tecnológica en barbería",
            avatar: "O",
            color: "#ff2a6d"
        },
        {
            id: 4,
            nombre: "Zion Digital",
            especialidad: "Estilo Vanguardista",
            experiencia: "5 años",
            descripcion: "Artista del estilo contemporáneo y tendencias",
            avatar: "Z",
            color: "#00ff88"
        },
        {
            id: 5,
            nombre: "Kairo Master",
            especialidad: "Técnicas Clásicas 2.0",
            experiencia: "12 años",
            descripcion: "Fusión perfecta entre tradición y tecnología",
            avatar: "K",
            color: "#ffaa00"
        }
    ],
    
    reseñas: [
        {
            id: 1,
            cliente: "Carlos Rodríguez",
            barbero: "Alex Quantum",
            puntuacion: 5,
            comentario: "Increíble experiencia! El análisis IA fue preciso y el corte perfecto.",
            fecha: "2024-01-15"
        },
        {
            id: 2,
            cliente: "Miguel Santos",
            barbero: "Marcus Neo",
            puntuacion: 5,
            comentario: "La mejor barba que he tenido. Marcus es un artista!",
            fecha: "2024-01-12"
        },
        {
            id: 3,
            cliente: "Andrés López",
            barbero: "Orion Tech",
            puntuacion: 4,
            comentario: "Tecnología impresionante y resultados excelentes.",
            fecha: "2024-01-10"
        }
    ],
    
    horarios: [
        "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
        "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
        "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
        "18:00", "18:30", "19:00"
    ],
    
    citas: []
};

// Sistema de Alertas
class AlertSystem {
    constructor() {
        this.container = document.getElementById('alert-container');
    }
    
    show(message, type = 'info', duration = 5000) {
        const alert = document.createElement('div');
        alert.className = `custom-alert alert-${type}`;
        alert.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <span>${message}</span>
                <button type="button" class="btn-close btn-close-white" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;
        
        this.container.appendChild(alert);
        
        if (duration > 0) {
            setTimeout(() => {
                if (alert.parentElement) {
                    alert.remove();
                }
            }, duration);
        }
        
        return alert;
    }
    
    success(message, duration = 5000) {
        return this.show(message, 'success', duration);
    }
    
    error(message, duration = 5000) {
        return this.show(message, 'error', duration);
    }
    
    warning(message, duration = 5000) {
        return this.show(message, 'warning', duration);
    }
    
    info(message, duration = 5000) {
        return this.show(message, 'info', duration);
    }
}

// Inicializar la aplicación
class BarberiaApp {
    constructor() {
        this.alertSystem = new AlertSystem();
        this.init();
    }
    
    init() {
        this.cargarServicios();
        this.cargarBarberos();
        this.cargarReseñas();
        this.configurarNavegacion();
        this.configurarFechaMinima();
        this.verificarPromocion();
    }
    
    cargarServicios() {
        const container = document.getElementById('servicios-container');
        const hoy = new Date().getDay(); // 0: Domingo, 1: Lunes, 2: Martes
        
        container.innerHTML = appData.servicios.map(servicio => {
            const esPromo = hoy === 1 || hoy === 2; // Lunes o Martes
            const precio = esPromo ? servicio.precioPromo : servicio.precio;
            const ahorro = servicio.precio - servicio.precioPromo;
            
            return `
                <div class="col-md-6 col-lg-4">
                    <div class="service-card">
                        <div class="service-icon">
                            <i class="${servicio.icono}"></i>
                        </div>
                        <h4>${servicio.nombre}</h4>
                        <p class="text-muted">${servicio.descripcion}</p>
                        <div class="service-price">
                            $${precio.toLocaleString()}
                            ${esPromo ? `
                                <small class="text-muted text-decoration-line-through">$${servicio.precio.toLocaleString()}</small>
                            ` : ''}
                        </div>
                        <p class="text-muted"><i class="fas fa-clock me-1"></i>${servicio.duracion} min</p>
                        ${esPromo ? `
                            <div class="service-promo">
                                <i class="fas fa-tag me-1"></i>Ahorras $${ahorro.toLocaleString()}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    cargarBarberos() {
        const container = document.getElementById('barberos-container');
        
        container.innerHTML = appData.barberos.map(barbero => `
            <div class="col-md-6 col-lg-4">
                <div class="barber-card">
                    <div class="barber-header">
                        <div class="barber-avatar" style="background: ${barbero.color}">
                            ${barbero.avatar}
                        </div>
                        <h4>${barbero.nombre}</h4>
                        <p class="barber-specialty">${barbero.especialidad}</p>
                    </div>
                    <div class="barber-body">
                        <p class="text-muted">${barbero.descripcion}</p>
                        <div class="barber-info">
                            <p><i class="fas fa-star me-1"></i>Experiencia: ${barbero.experiencia}</p>
                            <div class="barber-rating" data-barbero="${barbero.nombre}">
                                <small class="text-muted">Calificación promedio: </small>
                                <span class="rating-value">-</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        this.actualizarRatingBarberos();
    }
    
    cargarReseñas() {
        const container = document.getElementById('reseñas-container');
        const barberoSelect = document.getElementById('reseña-barbero');
        
        // Cargar reseñas existentes
        container.innerHTML = appData.reseñas.map(reseña => `
            <div class="col-md-6 col-lg-4">
                <div class="reseña-card">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5>${reseña.cliente}</h5>
                        <small class="text-muted">${this.formatearFecha(reseña.fecha)}</small>
                    </div>
                    <p class="text-muted mb-2">Barbero: ${reseña.barbero}</p>
                    <div class="rating-stars">
                        ${this.generarEstrellas(reseña.puntuacion)}
                    </div>
                    <p class="mb-0">${reseña.comentario}</p>
                </div>
            </div>
        `).join('');
        
        // Cargar opciones de barberos en el formulario
        barberoSelect.innerHTML = '<option value="">Selecciona al barbero</option>' +
            appData.barberos.map(barbero => 
                `<option value="${barbero.nombre}">${barbero.nombre}</option>`
            ).join('');
    }
    
    actualizarRatingBarberos() {
        appData.barberos.forEach(barbero => {
            const reseñasBarbero = appData.reseñas.filter(r => r.barbero === barbero.nombre);
            if (reseñasBarbero.length > 0) {
                const promedio = reseñasBarbero.reduce((sum, r) => sum + r.puntuacion, 0) / reseñasBarbero.length;
                const elemento = document.querySelector(`.barber-rating[data-barbero="${barbero.nombre}"] .rating-value`);
                if (elemento) {
                    elemento.textContent = promedio.toFixed(1);
                    elemento.innerHTML += this.generarEstrellas(promedio, 'small');
                }
            }
        });
    }
    
    generarEstrellas(puntuacion, sizeClass = '') {
        const estrellasLlenas = Math.floor(puntuacion);
        const mediaEstrella = puntuacion % 1 >= 0.5;
        const estrellasVacias = 5 - estrellasLlenas - (mediaEstrella ? 1 : 0);
        
        let html = '';
        
        // Estrellas llenas
        for (let i = 0; i < estrellasLlenas; i++) {
            html += `<i class="fas fa-star ${sizeClass}"></i>`;
        }
        
        // Media estrella
        if (mediaEstrella) {
            html += `<i class="fas fa-star-half-alt ${sizeClass}"></i>`;
        }
        
        // Estrellas vacías
        for (let i = 0; i < estrellasVacias; i++) {
            html += `<i class="far fa-star ${sizeClass}"></i>`;
        }
        
        return html;
    }
    
    formatearFecha(fechaStr) {
        const fecha = new Date(fechaStr);
        return fecha.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    configurarNavegacion() {
        // Smooth scroll para enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(13, 13, 26, 0.98)';
                navbar.style.backdropFilter = 'blur(20px)';
            } else {
                navbar.style.background = 'rgba(13, 13, 26, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            }
        });
    }
    
    configurarFechaMinima() {
        const fechaInput = document.getElementById('fecha');
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.min = hoy;
    }
    
    verificarPromocion() {
        const hoy = new Date().getDay();
        if (hoy === 1 || hoy === 2) {
            this.alertSystem.info('🎉 ¡Promoción activa! 20% de descuento todos los lunes y martes', 8000);
        }
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.barberiaApp = new BarberiaApp();
});