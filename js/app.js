// ---------------------------------------------------------------
// 0. Inicio con valores precargados
// ---------------------------------------------------------------


const ingresos = [
    new Ingreso('Salario', 20000),
    new Ingreso('Venta auto', 50000),
    new Ingreso('Regalo', 1000)];

const egresos = [
    new Egreso('Renta', 4000),
    new Egreso('Ropa', 800),
    new Egreso('Comida', 500)]; 


// ----------------------------------------------------------
// 1. Funciones de Cálculo de Totales
// -----------------------------------------------------------

const totalIngresos = () => {
    let totalIngreso = 0;
    for (let ingreso of ingresos) {
        totalIngreso += ingreso.valor;
    }
    return totalIngreso;
};

const totalEgresos = () => {
    let totalEgreso = 0;
    for (let egreso of egresos) {
        totalEgreso += egreso.valor;
    }
    return totalEgreso;
};


// -------------------------------------------------------------
// 2. Funciones de Formato
// ---------------------------------------------------------------

const formatoMoneda = (valor) => {
    return valor.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2
    });
};

const formatoPorcentaje = (valor) => {
    return valor.toLocaleString('es-MX', {
        style: 'percent',
        minimumFractionDigits: 2
    });
};


// ----------------------------------------------------------------------
// 3. Función de Carga de la Aplicación 
// ----------------------------------------------------------------------

const cargarApp = () => {
    cargarCabecero();
    cargarIngresos();
    cargarEgresos();
};


// --------------------------------------------------------------------------------
// 4. Función de Carga del Cabecero 
// --------------------------------------------------------------------------------

const cargarCabecero = () => {
    const totalIng = totalIngresos();
    const totalEgr = totalEgresos();
    const presupuesto = totalIng - totalEgr;
    let porcentajeEgreso = totalIng !== 0 ? totalEgr / totalIng : 0;
    
    document.getElementById('presupuesto').innerHTML = formatoMoneda(presupuesto);
    document.getElementById('ingresos').innerHTML = formatoMoneda(totalIng);
    document.getElementById('egresos').innerHTML = formatoMoneda(totalEgr * -1); 
    
    document.getElementById('porcentaje').innerHTML = porcentajeEgreso > 0 ? formatoPorcentaje(porcentajeEgreso) : '';
};


// -------------------------------------------------------------------------------
// 5. Funciones para Ingresos 
// ------------------------------------------------------------------------------

const crearIngresoHTML = (ingreso) => {
    let ingresoHTML = `
    <div class="elemento limpiarEstilos" id="ingreso-${ingreso.id}">
        <div class="elemento_descripcion">${ingreso.descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">+ ${formatoMoneda(ingreso.valor)}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarIngreso(${ingreso.id})">
                    🗑️
                </button>
            </div>
        </div>
    </div>
    `;
    return ingresoHTML;
};

const cargarIngresos = () => {
    let ingresosHTML = '';
    for (let ingreso of ingresos) {
        ingresosHTML += crearIngresoHTML(ingreso);
    }
    document.getElementById('lista-ingresos').innerHTML = ingresosHTML;
};


// -------------------------------------------------------------------------------
// 6. Funciones para Egresos 
// -------------------------------------------------------------------------------

const crearEgresoHTML = (egreso) => {
    const totalIng = totalIngresos();
    const porcentaje = egreso.valor / totalIng;

    let egresoHTML = `
    <div class="elemento limpiarEstilos" id="egreso-${egreso.id}">
        <div class="elemento_descripcion">${egreso.descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">- ${formatoMoneda(egreso.valor)}</div>
            <div class="elemento_porcentaje">${formatoPorcentaje(porcentaje)}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarEgreso(${egreso.id})">
                    🗑️
                </button>
            </div>
        </div>
    </div>
    `;
    return egresoHTML;
};

const cargarEgresos = () => {
    let egresosHTML = '';
    for (let egreso of egresos) {
        egresosHTML += crearEgresoHTML(egreso);
    }
    document.getElementById('lista-egresos').innerHTML = egresosHTML;
};

const eliminarEgreso = (id) => {
    const indiceEliminar = egresos.findIndex(egreso => egreso.id === id);
    if (indiceEliminar !== -1) {
        egresos.splice(indiceEliminar, 1);
    }
    
    cargarCabecero();
    cargarEgresos();
};


// -------------------------------------------------------------------------------
// 7. Funciones para Ingresos 
// -------------------------------------------------------------------------------

const eliminarIngreso = (id) => {
    const indiceEliminar = ingresos.findIndex(ingreso => ingreso.id === id);

    if (indiceEliminar !== -1) {
        ingresos.splice(indiceEliminar, 1);
    }
    
    cargarCabecero();
    cargarIngresos();
};


// -------------------------------------------------------------------------------
// 8. Función para Agregar Datos 
// -------------------------------------------------------------------------------

const agregarDato = () => {
    const forma = document.getElementById('forma');
    const tipo = forma.tipo.value; 
    const descripcion = forma.descripcion.value;
    const valor = parseFloat(forma.valor.value); 

    if (descripcion !== '' && !isNaN(valor) && valor > 0) {
        if (tipo === 'ingreso') {
            ingresos.push(new Ingreso(descripcion, valor));
            cargarCabecero();
            cargarIngresos();
        } else if (tipo === 'egreso') {
            egresos.push(new Egreso(descripcion, valor));
            cargarCabecero();
            cargarEgresos();
        }
        
        forma.reset();
    } else {
        alert("Por favor, introduce una descripción y un valor positivo.");
    }
};