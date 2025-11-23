// Sistema de Reservas
class SistemaReservas {
    constructor() {
        this.alertSystem = window.barberiaApp.alertSystem;
        this.init();
    }
    
    init() {
        this.cargarSelectores();
        this.configurarEventos();
        this.actualizarResumenPrecio();
    }
    
    cargarSelectores() {
        this.cargarServiciosSelect();
        this.cargarBarberosSelect();
        this.cargarHorariosSelect();
    }
    
    cargarServiciosSelect() {
        const select = document.getElementById('servicio');
        const hoy = new Date().getDay();
        const esPromo = hoy === 1 || hoy === 2;
        
        select.innerHTML = '<option value="">Selecciona un servicio</option>' +
            appData.servicios.map(servicio => {
                const precio = esPromo ? servicio.precioPromo : servicio.precio;
                return `<option value="${servicio.id}" data-precio="${precio}" data-duracion="${servicio.duracion}">
                    ${servicio.nombre} - $${precio.toLocaleString()} ${esPromo ? '(PROMO)' : ''}
                </option>`;
            }).join('');
    }
    
    cargarBarberosSelect() {
        const select = document.getElementById('barbero');
        select.innerHTML = '<option value="">Selecciona un barbero</option>' +
            appData.barberos.map(barbero => 
                `<option value="${barbero.id}">${barbero.nombre} - ${barbero.especialidad}</option>`
            ).join('');
    }
    
    cargarHorariosSelect() {
        const select = document.getElementById('hora');
        select.innerHTML = '<option value="">Selecciona una hora</option>' +
            appData.horarios.map(hora => 
                `<option value="${hora}">${hora}</option>`
            ).join('');
    }
    
    configurarEventos() {
        // Cambios en el formulario que afectan el precio
        document.getElementById('servicio').addEventListener('change', () => {
            this.actualizarResumenPrecio();
        });
        
        document.getElementById('fecha').addEventListener('change', () => {
            this.verificarDisponibilidad();
        });
        
        document.getElementById('barbero').addEventListener('change', () => {
            this.verificarDisponibilidad();
        });
        
        // Envío del formulario
        document.getElementById('reserva-form').addEventListener('submit', (e) => {
            this.procesarReserva(e);
        });
    }
    
    actualizarResumenPrecio() {
        const servicioSelect = document.getElementById('servicio');
        const resumenContainer = document.getElementById('resumen-precio');
        const servicioSeleccionado = servicioSelect.options[servicioSelect.selectedIndex];
        
        if (servicioSeleccionado.value) {
            const precio = servicioSeleccionado.dataset.precio;
            const duracion = servicioSeleccionado.dataset.duracion;
            const hoy = new Date().getDay();
            const esPromo = hoy === 1 || hoy === 2;
            
            resumenContainer.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h6 class="mb-1">Resumen de Reserva</h6>
                        <p class="mb-1 small">${servicioSeleccionado.text}</p>
                        <p class="mb-0 small">Duración: ${duracion} minutos</p>
                    </div>
                    <div class="text-end">
                        <h5 class="precio-total mb-0">$${parseInt(precio).toLocaleString()}</h5>
                        ${esPromo ? '<small class="text-success">¡Precio con promoción!</small>' : ''}
                    </div>
                </div>
            `;
        } else {
            resumenContainer.innerHTML = `
                <div class="text-center text-muted">
                    <i class="fas fa-info-circle me-2"></i>
                    Selecciona un servicio para ver el precio
                </div>
            `;
        }
    }
    
    verificarDisponibilidad() {
        const fecha = document.getElementById('fecha').value;
        const barberoId = document.getElementById('barbero').value;
        const horaSelect = document.getElementById('hora');
        
        if (fecha && barberoId) {
            // Simular verificación de disponibilidad
            const fechaObj = new Date(fecha);
            const diaSemana = fechaObj.getDay();
            
            // No disponibles domingos por la tarde
            if (diaSemana === 0) {
                this.filtrarHorarios(['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30']);
            } else {
                this.filtrarHorarios(appData.horarios);
            }
            
            this.alertSystem.info('Horarios actualizados según disponibilidad');
        }
    }
    
    filtrarHorarios(horariosDisponibles) {
        const horaSelect = document.getElementById('hora');
        const opcionesActuales = Array.from(horaSelect.options)
            .filter(opt => opt.value)
            .map(opt => opt.value);
        
        // Remover horarios no disponibles
        opcionesActuales.forEach(hora => {
            if (!horariosDisponibles.includes(hora)) {
                const option = horaSelect.querySelector(`option[value="${hora}"]`);
                if (option) option.remove();
            }
        });
        
        // Agregar horarios disponibles que no estén en la lista
        horariosDisponibles.forEach(hora => {
            if (!opcionesActuales.includes(hora)) {
                const option = document.createElement('option');
                option.value = hora;
                option.textContent = hora;
                horaSelect.appendChild(option);
            }
        });
    }
    
    procesarReserva(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const datos = {
            nombre: document.getElementById('nombre').value,
            telefono: document.getElementById('telefono').value,
            servicio: document.getElementById('servicio').value,
            barbero: document.getElementById('barbero').value,
            fecha: document.getElementById('fecha').value,
            hora: document.getElementById('hora').value,
            comentarios: document.getElementById('comentarios').value
        };
        
        // Validaciones
        if (!this.validarReserva(datos)) {
            return;
        }
        
        // Procesar reserva
        this.guardarReserva(datos);
    }
    
    validarReserva(datos) {
        if (!datos.nombre || !datos.telefono || !datos.servicio || !datos.barbero || !datos.fecha || !datos.hora) {
            this.alertSystem.error('Por favor completa todos los campos obligatorios');
            return false;
        }
        
        if (datos.telefono.length < 10) {
            this.alertSystem.error('Por favor ingresa un número de teléfono válido');
            return false;
        }
        
        const fechaReserva = new Date(datos.fecha);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        
        if (fechaReserva < hoy) {
            this.alertSystem.error('No puedes reservar para fechas pasadas');
            return false;
        }
        
        return true;
    }
    
    guardarReserva(datos) {
        const servicio = appData.servicios.find(s => s.id == datos.servicio);
        const barbero = appData.barberos.find(b => b.id == datos.barbero);
        const hoy = new Date().getDay();
        const esPromo = hoy === 1 || hoy === 2;
        const precio = esPromo ? servicio.precioPromo : servicio.precio;
        
        const reserva = {
            id: Date.now(),
            ...datos,
            servicioNombre: servicio.nombre,
            barberoNombre: barbero.nombre,
            precio: precio,
            fechaReserva: new Date().toISOString(),
            estado: 'confirmada'
        };
        
        appData.citas.push(reserva);
        
        this.alertSystem.success(`
            ¡Reserva confirmada!<br>
            <strong>${datos.nombre}</strong>, tu cita con <strong>${barbero.nombre}</strong><br>
            para el <strong>${this.formatearFechaDisplay(datos.fecha)}</strong> a las <strong>${datos.hora}</strong><br>
            ha sido agendada exitosamente.
        `, 8000);
        
        // Reiniciar formulario
        document.getElementById('reserva-form').reset();
        document.getElementById('resumen-precio').innerHTML = `
            <div class="text-center text-muted">
                <i class="fas fa-info-circle me-2"></i>
                Selecciona un servicio para ver el precio
            </div>
        `;
        
        // Recargar selectores
        this.cargarSelectores();
    }
    
    formatearFechaDisplay(fechaStr) {
        const fecha = new Date(fechaStr);
        return fecha.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
}

// Inicializar sistema de reservas
document.addEventListener('DOMContentLoaded', () => {
    window.sistemaReservas = new SistemaReservas();
});