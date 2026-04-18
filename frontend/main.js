// main.js - Versión con Node.js backend

const API_URL = 'http://localhost:3000/api';

// ============ PANTALLAS HTML ============

const InicioHTML = `
<div class="inicio">
  <div class="header">
    <div></div>
    <div class="logo">Park<span>Easy</span></div>
    <div class="back-btn">☰</div>
  </div>
  <div style="padding: 60px 0">
    <h1 class="title">BIENVENIDO A<br>PARKEASY</h1>
    <div class="input-group">
      <label class="input-label">Usuario</label>
      <input type="text" class="text-field" placeholder="Usuario" id="loginUser">
    </div>
    <div class="input-group">
      <label class="input-label">Contraseña</label>
      <input type="password" class="text-field" placeholder="Contraseña" id="loginPass">
    </div>
    <button class="btn btn-primary" onclick="login()">INGRESAR</button>
    <div class="link" style="text-align: center; margin-top: 20px">
      <a href="#" style="color: #4F46E5; text-decoration: none;">¿Olvidaste tu contraseña?</a>
    </div>
  </div>
</div>
`;

const MenuHTML = `
<div class="menu">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('inicio')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <div style="padding: 20px 24px">
    <p style="color: #8B8B8B; margin-bottom: 20px;">Bienvenido, <span id="nombreUsuario">Usuario</span></p>
  </div>
  <div class="menu-grid">
    <div class="menu-item" onclick="navigateTo('control-ingreso')">
      <div class="menu-text">Control de Ingreso</div>
    </div>
    <div class="menu-item" onclick="navigateTo('control-salida-1')">
      <div class="menu-text">Control de Salida</div>
    </div>
  </div>
  <div class="menu-grid" style="margin-top: 20px;">
    <div class="menu-item" onclick="cargarCuposYMostrar()">
      <div class="menu-text">Ver Cupos</div>
    </div>
    <div class="menu-item" onclick="navigateTo('registro-vehiculo')">
      <div class="menu-text">Registro Vehículo</div>
    </div>
  </div>
  <div class="menu-grid" style="margin-top: 20px;">
    <div class="menu-item" onclick="navigateTo('historial')">
      <div class="menu-text">Historial</div>
    </div>
  </div>
</div>
`;

const ControlIngresoHTML = `
<div class="control-ingreso">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title">Control de Ingreso</h1>
  <div class="vehicle-grid">
    <div class="vehicle-option active" data-tipo="carro" onclick="selectVehicle('carro')">
      <div class="vehicle-name">Carro</div>
    </div>
    <div class="vehicle-option" data-tipo="moto" onclick="selectVehicle('moto')">
      <div class="vehicle-name">Moto</div>
    </div>
    <div class="vehicle-option" data-tipo="bicicleta" onclick="selectVehicle('bicicleta')">
      <div class="vehicle-name">Bicicleta</div>
    </div>
    <div class="vehicle-option" data-tipo="patineta" onclick="selectVehicle('patineta')">
      <div class="vehicle-name">Patineta</div>
    </div>
  </div>
  <div class="input-group">
    <label class="input-label">Número de Placa</label>
    <input type="text" class="text-field" placeholder="Ej: ABC123" id="placaIngreso">
  </div>
  <button class="btn btn-primary" onclick="registrarIngreso()">Registrar Ingreso</button>
</div>
`;

const ControlSalida1HTML = `
<div class="control-salida-1">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title">Control de Salida</h1>
  <div class="input-group">
    <label class="input-label">Placa</label>
    <input type="text" class="text-field" placeholder="Ingrese la placa" id="placaSalida">
  </div>
  <button class="btn btn-primary" onclick="buscarVehiculo()">BUSCAR</button>
  <button class="btn btn-secondary" onclick="confirmarSalida()">REGISTRAR SALIDA</button>
  <div id="infoVehiculo" style="margin: 20px 24px; display: none;"></div>
</div>
`;

const SalidaExitosaHTML = `
<div class="salida-exitosa">
  <div class="full-page">
    <div class="success-icon">✓</div>
    <h1 class="title">SALIDA EXITOSA</h1>
    <p class="message" id="mensajeSalida">La salida de su vehículo ha sido registrada exitosamente.</p>
    <button class="btn btn-primary" onclick="navigateTo('menu')">TERMINAR PROCESO</button>
  </div>
</div>
`;

const RegistroVehiculoHTML = `
<div class="registro-vehiculo">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title">REGISTRA TU VEHÍCULO</h1>
  
  <div class="input-group">
    <label class="input-label">PLACA</label>
    <input type="text" class="text-field" placeholder="ABC123" id="regPlaca">
    <p style="font-size: 12px; color: #8B8B8B; margin-top: 4px;">Escritura de la placa del vehículo</p>
  </div>
  
  <div class="input-group">
    <label class="input-label">TIPO</label>
    <select class="text-field" id="regTipo">
      <option value="carro">Carro</option>
      <option value="moto">Moto</option>
      <option value="bicicleta">Bicicleta</option>
      <option value="patineta">Patineta</option>
    </select>
    <p style="font-size: 12px; color: #8B8B8B; margin-top: 4px;">Seleccione el tipo de vehículo</p>
  </div>
  
  <div class="input-group">
    <label class="input-label">NOMBRE COMPLETO</label>
    <input type="text" class="text-field" placeholder="Nombre completo" id="regNombre">
    <p style="font-size: 12px; color: #8B8B8B; margin-top: 4px;">Escritura de nombre completo</p>
  </div>
  
  <div class="input-group">
    <label class="input-label">CEDULA</label>
    <input type="text" class="text-field" placeholder="1000022233" id="regCedula">
    <p style="font-size: 12px; color: #8B8B8B; margin-top: 4px;">Escritura de número de identificación</p>
  </div>
  
  <button class="btn btn-primary" onclick="registrarVehiculo()">REGISTRAR VEHÍCULO</button>
</div>
`;

const HistorialHTML = `
<div class="historial">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title">HISTORIAL</h1>
  <div id="historialList" style="margin-bottom: 60px;">
    <div style="text-align: center; padding: 40px;">Cargando historial...</div>
  </div>
</div>
`;

const CuposHTML = `
<div class="cupos">
  <div class="header">
    <div class="back-btn" onclick="navigateTo('menu')">←</div>
    <div class="logo">Park<span>Easy</span></div>
    <div></div>
  </div>
  <h1 class="title">CUPOS DISPONIBLES</h1>
  <div id="cuposContainer" class="stats-grid">
    <div style="text-align: center; padding: 40px;">Cargando cupos...</div>
  </div>
  <button class="btn btn-secondary" onclick="cargarCuposYMostrar()">ACTUALIZAR</button>
</div>
`;

// ============ FUNCIONES DE API ============

let vehiculoEncontrado = null;

async function login() {
    const usuario = document.getElementById('loginUser')?.value;
    const contrasena = document.getElementById('loginPass')?.value;
    
    if (!usuario || !contrasena) {
        alert('Complete todos los campos');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, contrasena })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('usuario', JSON.stringify(data.usuario));
            navigateTo('menu');
            const nombreSpan = document.getElementById('nombreUsuario');
            if (nombreSpan) nombreSpan.textContent = data.usuario.nombre_completo || data.usuario.usuario;
        } else {
            alert(data.error);
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

async function registrarIngreso() {
    const placa = document.getElementById('placaIngreso')?.value;
    const tipo = document.querySelector('.vehicle-option.active')?.getAttribute('data-tipo');
    
    if (!placa || !tipo) {
        alert('Complete todos los campos');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/registrar-ingreso`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ placa, tipo })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(`Ingreso registrado exitosamente a las ${new Date(data.hora).toLocaleTimeString()}`);
            navigateTo('menu');
        } else {
            alert(data.error);
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

async function buscarVehiculo() {
    const placa = document.getElementById('placaSalida')?.value;
    
    if (!placa) {
        alert('Ingrese la placa');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/buscar-vehiculo`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ placa })
        });
        
        const data = await response.json();
        
        if (data.success) {
            vehiculoEncontrado = data.vehiculo;
            const infoDiv = document.getElementById('infoVehiculo');
            infoDiv.style.display = 'block';
            infoDiv.innerHTML = `
                <div class="card">
                    <div class="card-title">Información del Vehículo</div>
                    <div class="card-row"><span>Placa:</span><span>${vehiculoEncontrado.placa}</span></div>
                    <div class="card-row"><span>Tipo:</span><span>${vehiculoEncontrado.tipo}</span></div>
                    <div class="card-row"><span>Hora ingreso:</span><span>${vehiculoEncontrado.horaIngreso}</span></div>
                    <div class="card-row"><span>Tiempo:</span><span>${vehiculoEncontrado.tiempoHoras} horas</span></div>
                    <div class="card-row"><span>Valor estimado:</span><span>$${vehiculoEncontrado.valorEstimado}</span></div>
                </div>
            `;
        } else {
            alert(data.error);
            vehiculoEncontrado = null;
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

async function confirmarSalida() {
    if (!vehiculoEncontrado) {
        alert('Primero busque el vehículo');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/registrar-salida`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ placa: vehiculoEncontrado.placa })
        });
        
        const data = await response.json();
        
        if (data.success) {
            const mensaje = document.getElementById('mensajeSalida');
            if (mensaje) {
                mensaje.innerHTML = `La salida de su vehículo ha sido registrada exitosamente.<br>Tiempo: ${data.horas} horas<br>Total a pagar: $${data.valor}<br><br>Dispone de 10 minutos para abandonar el parqueadero.`;
            }
            navigateTo('salida-exitosa');
            vehiculoEncontrado = null;
        } else {
            alert(data.error);
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

async function registrarVehiculo() {
    const placa = document.getElementById('regPlaca')?.value;
    const tipo = document.getElementById('regTipo')?.value;
    const nombre = document.getElementById('regNombre')?.value;
    const cedula = document.getElementById('regCedula')?.value;
    
    if (!placa || !tipo || !nombre || !cedula) {
        alert('Complete todos los campos');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/registrar-vehiculo`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ placa, tipo, nombre, cedula })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Vehículo registrado exitosamente');
            navigateTo('menu');
        } else {
            alert(data.error);
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

async function cargarHistorial() {
    try {
        const response = await fetch(`${API_URL}/historial`);
        const data = await response.json();
        
        const container = document.getElementById('historialList');
        if (container && Array.isArray(data)) {
            if (data.length === 0) {
                container.innerHTML = '<div style="text-align: center; padding: 40px;">No hay registros</div>';
                return;
            }
            
            container.innerHTML = data.map(reg => `
                <div class="history-item">
                    <div>
                        <div class="history-date">${reg.placa} - ${reg.tipo_vehiculo}</div>
                        <div style="font-size: 12px; color: #8B8B8B;">Ingreso: ${reg.hora_ingreso}</div>
                        ${reg.hora_salida ? `<div style="font-size: 12px; color: #8B8B8B;">Salida: ${reg.hora_salida}</div>` : ''}
                    </div>
                    <div>
                        ${reg.valor_pago ? `<div class="history-amount">$${reg.valor_pago}</div>` : ''}
                        <div class="badge ${reg.estado === 'activo' ? 'badge-warning' : 'badge-success'}" style="font-size: 10px;">${reg.estado === 'activo' ? 'ACTIVO' : 'FINALIZADO'}</div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error al cargar historial:', error);
    }
}

async function cargarCupos() {
    try {
        const response = await fetch(`${API_URL}/cupos`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error al cargar cupos:', error);
        return [];
    }
}

async function cargarCuposYMostrar() {
    const cupos = await cargarCupos();
    const cuposHTML = `
        <div class="cupos">
            <div class="header">
                <div class="back-btn" onclick="navigateTo('menu')">←</div>
                <div class="logo">Park<span>Easy</span></div>
                <div></div>
            </div>
            <h1 class="title">CUPOS DISPONIBLES</h1>
            <div class="stats-grid">
                ${cupos.map(cupo => `
                    <div class="stat-card">
                        <div class="stat-number">${cupo.total - cupo.ocupados}</div>
                        <div class="stat-percent">${Math.round((cupo.ocupados / cupo.total) * 100)}%</div>
                        <div class="stat-label">${cupo.tipo_vehiculo.toUpperCase()}</div>
                        <div style="font-size: 12px; margin-top: 8px;">Ocupados: ${cupo.ocupados}</div>
                        <div style="font-size: 12px;">Total: ${cupo.total}</div>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-secondary" onclick="cargarCuposYMostrar()">ACTUALIZAR</button>
        </div>
    `;
    document.getElementById('app').innerHTML = cuposHTML;
}

function selectVehicle(type) {
    const options = document.querySelectorAll('.vehicle-option');
    options.forEach(opt => opt.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// ============ NAVEGACIÓN ============

const screens = {
    inicio: InicioHTML,
    menu: MenuHTML,
    'control-ingreso': ControlIngresoHTML,
    'control-salida-1': ControlSalida1HTML,
    'salida-exitosa': SalidaExitosaHTML,
    'registro-vehiculo': RegistroVehiculoHTML,
    historial: HistorialHTML,
    cupos: CuposHTML
};

function navigateTo(screenName) {
    if (screens[screenName]) {
        document.getElementById('app').innerHTML = screens[screenName];
        
        if (screenName === 'historial') {
            cargarHistorial();
        } else if (screenName === 'menu') {
            const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
            const nombreSpan = document.getElementById('nombreUsuario');
            if (nombreSpan) nombreSpan.textContent = usuario.nombre_completo || usuario.usuario || 'Usuario';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    navigateTo('inicio');
});