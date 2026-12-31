/**
 * =====================================================
 *  PLANES Y COEFICIENTES - RyR SISTEMA MULTIPAGOS
 *  Última actualización: Julio 2026
 *
 *  IMPORTANTE: Este es el archivo ÚNICO de configuración
 *  de aranceles. Al modificarlo, index.html y aranceles.html
 *  se actualizan automáticamente.
 * =====================================================
 */

const DEFAULT_PLANS = [
    /* --- UNICOBROS --- */
    { team: 'Unicobros', name: 'Visa/Master - 3 Cuotas',  coefficient: 1.1059, color: 'purple' },
    { team: 'Unicobros', name: 'Visa/Master - 6 Cuotas',  coefficient: 1.1827, color: 'purple' },
    { team: 'Unicobros', name: 'Visa/Master - 9 Cuotas',  coefficient: 1.3152, color: 'purple' },
    { team: 'Unicobros', name: 'Visa/Master - 12 Cuotas', coefficient: 1.4131, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 3 Cuotas',         coefficient: 1.0000, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 5 Cuotas',         coefficient: 1.1124, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 10 Cuotas',        coefficient: 1.2122, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 15 Cuotas',        coefficient: 1.3320, color: 'purple' },
    { team: 'Unicobros', name: 'Naranja - 1 Pago',        coefficient: 1.0000, color: 'purple' },
    { team: 'Unicobros', name: 'Naranja - Plan Z',        coefficient: 1.1755, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 6 Cuotas Promo (2 al 5/01/27)',  coefficient: 1.1403, color: 'purple' },
    { team: 'Unicobros', name: 'Tuya - 12 Cuotas Promo (hasta 31/12)', coefficient: 1.1905, color: 'purple' },

    /* --- MP POINT --- */
    { team: 'MP Point', name: 'Point - 2 Cuotas',  coefficient: 1.1162, color: 'yellow' },
    { team: 'MP Point', name: 'Point - 3 Cuotas',  coefficient: 1.1330, color: 'yellow' },
    { team: 'MP Point', name: 'Point - 6 Cuotas',  coefficient: 1.2111, color: 'yellow' },
    { team: 'MP Point', name: 'Point - 9 Cuotas',  coefficient: 1.2687, color: 'yellow' },
    { team: 'MP Point', name: 'Point - 12 Cuotas', coefficient: 1.3452, color: 'yellow' },
    { team: 'MP Point', name: 'Point - 18 Cuotas', coefficient: 1.6321, color: 'yellow' },

    /* --- FISERV --- */
    { team: 'Fiserv', name: 'Visa/Master - 2 Cuotas',  coefficient: 1.1049, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 3 Cuotas',  coefficient: 1.1302, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 4 Cuotas',  coefficient: 1.1576, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 5 Cuotas',  coefficient: 1.1840, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 6 Cuotas',  coefficient: 1.2110, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 9 Cuotas',  coefficient: 1.3034, color: 'orange' },
    { team: 'Fiserv', name: 'Visa/Master - 12 Cuotas', coefficient: 1.3945, color: 'orange' },
    { team: 'Fiserv', name: 'Naranja - Plan Z',        coefficient: 1.0805, color: 'orange' },
    { team: 'Fiserv', name: 'Naranja - 5 Cuotas',     coefficient: 1.1377, color: 'orange' },
    { team: 'Fiserv', name: 'Naranja - 6 Cuotas',     coefficient: 1.1481, color: 'orange' },
    { team: 'Fiserv', name: 'Naranja - 9 Cuotas',     coefficient: 1.2702, color: 'orange' },
    { team: 'Fiserv', name: 'Naranja - 15 Cuotas',    coefficient: 1.3320, color: 'orange' }
];

const PLANES_VERSION    = 'ryr_plans_v16';
const PLANES_UPDATED    = 'Diciembre 2026';
