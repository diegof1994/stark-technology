// ============================================================
//  Daniel Servicios — configuración editable
//  Cambiá estos valores y la página se actualiza sola.
// ============================================================
window.CONFIG = {
  // WhatsApp con código de país, sin + ni espacios. Ej: 5493411234567
  whatsapp: '5490000000000',
  telefono: '',          // Ej: '341 123-4567' (vacío = no se muestra)
  zona: '',              // Ej: 'Rosario y alrededores'

  // Precios en pesos (VALORES DE EJEMPLO: reemplazar por los reales)
  precios: {
    pileta: 25000,        // $ por m³ excavado
    zanja: 30000,         // $ por m³ (zanjas y caños)
    pozoCiego: 45000,     // $ por m³
    cimientos: 30000,     // $ por m³
    nivelacion: 6000,     // $ por m²
    limpieza: 3500,       // $ por m²
    canoPorMetro: 8000,   // $ por metro de caño colocado
    volquete: 90000,      // $ por volquete de 5 m³
    traslado: 60000       // $ fijo por traslado de la máquina
  }
};
