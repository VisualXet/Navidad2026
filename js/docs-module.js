/**
 * MÓDULO DE ARCHIVO DOCUMENTAL Y CONSULTA DE FACTURAS HISTÓRICAS (NAVIDAD 2026)
 * - Cero impacto en el rendimiento de data/db.json: los binarios (PDF/JPG/PNG) se guardan
 *   como archivos independientes en `docs/` dentro de GitHub y en caché local IndexedDB.
 * - Solo para consulta (no altera el presupuesto ni las necesidades activas de 2026).
 * - Incluye Visualizador Interactivo (Zoom, Rotación 90°/180° y Desplazamiento Horizontal y Vertical)
 *   y Generador de Resumen de Facturas (extracción directa PDF.js + OCR en español Tesseract.js).
 */

var DOC_TYPES = ['Factura', 'Presupuesto', 'Albarán', 'Menú / Catálogo', 'Otro Documento'];
var DOC_YEARS = ['2025', '2024', '2023', '2022', '2026', 'Histórico'];
var DOC_ITEM_CATEGORIES = ['Bebida', 'Utensilios', 'Comida', 'Otros'];

/**
 * Catálogo verificado mediante lectura directa de las 13 facturas PDF adjuntas (Navidad 2025).
 * Permite filtrar al instante por Bebida, Utensilios, Comida y Otros sin esperar OCR.
 * Para nuevas facturas que se suban en el futuro, el sistema analiza su resumen automáticamente.
 */
var HISTORICAL_INVOICE_ITEMS_2025 = {
  doc_1794566532082: {
    invoiceLabel: 'YELLOW CASH FAV1202882',
    provider: 'YELOW CASH S.L.',
    date: '15/12/2025',
    items: [
      { category: 'Bebida', concept: 'Sidra Mini Vaso 23 cl (Chiquito)', qty: 60, unit: 'ud', unitPrice: 0.78, totalBase: 46.80 },
      { category: 'Utensilios', concept: 'Paq. 10 Copas Champagne 120 ml (Devolución/Abono)', qty: -10, unit: 'paq', unitPrice: 4.30, totalBase: -43.00 },
      { category: 'Utensilios', concept: 'Servilleta 20x20 P.P Caricias Rojo', qty: 4, unit: 'paq', unitPrice: 1.16, totalBase: 4.64 },
      { category: 'Utensilios', concept: 'Paq. 100 Servilletas 20x20 cm Verde Oscuro', qty: 4, unit: 'paq', unitPrice: 1.00, totalBase: 4.00 },
      { category: 'Utensilios', concept: 'Paq. 100 Bolsas Vacío Reforzadas 20x25 cm 150 micras', qty: 1, unit: 'paq', unitPrice: 7.41, totalBase: 7.41 },
      { category: 'Utensilios', concept: 'Paq. 100 Bolsas Vacío 25x35 cm 90 micras', qty: 2, unit: 'paq', unitPrice: 7.06, totalBase: 14.12 },
      { category: 'Utensilios', concept: 'Paq. 100 Bolsas Vacío 30x40 cm 90 micras', qty: 1, unit: 'paq', unitPrice: 9.67, totalBase: 9.67 },
      { category: 'Utensilios', concept: 'Paq. 200 Brocheta Yellow Handle 12 cm', qty: 1, unit: 'paq', unitPrice: 3.77, totalBase: 3.77 },
      { category: 'Utensilios', concept: 'Paq. 100 Barquillas Hoja Pino 14x8x2 cm (Línea 1)', qty: 1, unit: 'paq', unitPrice: 4.77, totalBase: 4.77 },
      { category: 'Utensilios', concept: 'Paq. 100 Barquillas Hoja Pino 14x8x2 cm (Línea 2)', qty: 1, unit: 'paq', unitPrice: 4.77, totalBase: 4.77 },
      { category: 'Utensilios', concept: 'Paq. 250 Pajitas Papel Negro 14 cm', qty: 1, unit: 'paq', unitPrice: 1.99, totalBase: 1.99 },
      { category: 'Utensilios', concept: 'Paq. 200 Pincho Bambú Japón 12 cm', qty: 1, unit: 'paq', unitPrice: 2.81, totalBase: 2.81 },
      { category: 'Utensilios', concept: 'Fenix Copa Champán', qty: 102, unit: 'ud', unitPrice: 0.99, totalBase: 100.98 }
    ]
  },
  doc_1794566516274: {
    invoiceLabel: 'SUPERMERCADOS KIKI 216/2025FC',
    provider: 'SUPERMERCADOS KIKI S.L.',
    date: '30/12/2025',
    items: [
      { category: 'Bebida', concept: 'Champán Moët & Chandon 75 cl', qty: 18, unit: 'botella', unitPrice: 33.8843, totalBase: 609.92 },
      { category: 'Bebida', concept: 'Cerveza Especial Alhambra 33 cl (Pack 4)', qty: 42, unit: 'pack-4', unitPrice: 2.80, totalBase: 117.60 },
      { category: 'Bebida', concept: 'Ron Añejo Barceló 70 cl', qty: 8, unit: 'botella', unitPrice: 12.9339, totalBase: 103.47 },
      { category: 'Bebida', concept: 'Leche Entera Puleva Brik 1 L', qty: 6, unit: 'brik 1L', unitPrice: 1.00, totalBase: 6.00 },
      { category: 'Bebida', concept: 'Vino Tinto Don Simón Brik 1 L', qty: 3, unit: 'brik 1L', unitPrice: 1.35, totalBase: 4.05 },
      { category: 'Comida', concept: 'Migas de Atún Claro Ortiz 670 g', qty: 1, unit: 'ud', unitPrice: 6.5909, totalBase: 6.59 },
      { category: 'Comida', concept: 'Pan Burger Mini Dulcesol 190 g (8 ud)', qty: 4, unit: 'paq', unitPrice: 1.3462, totalBase: 5.38 },
      { category: 'Comida', concept: 'Pisto Murciano El Labrador', qty: 6, unit: 'ud', unitPrice: 2.40, totalBase: 14.40 },
      { category: 'Comida', concept: 'Pimiento Rojo Extra (Albarán 29/12)', qty: 2.038, unit: 'kg', unitPrice: 3.80, totalBase: 7.74 },
      { category: 'Comida', concept: 'Pimiento Verde Italiano (Albarán 29/12)', qty: 1.40, unit: 'kg', unitPrice: 2.80, totalBase: 3.92 },
      { category: 'Comida', concept: 'Manzana Granny Smith Super Extra', qty: 1.10, unit: 'kg', unitPrice: 2.3077, totalBase: 2.54 },
      { category: 'Comida', concept: 'Pera Conferencia Extra', qty: 1.40, unit: 'kg', unitPrice: 2.1154, totalBase: 2.96 },
      { category: 'Comida', concept: 'Patatas Blanca 5 kg (Albarán 29/12)', qty: 1, unit: 'saco 5kg', unitPrice: 3.80, totalBase: 3.80 },
      { category: 'Comida', concept: 'Plátanos Canarios Super Extras', qty: 0.74, unit: 'kg', unitPrice: 1.60, totalBase: 1.18 },
      { category: 'Comida', concept: 'Granada Extra', qty: 0.88, unit: 'kg', unitPrice: 2.80, totalBase: 2.46 },
      { category: 'Comida', concept: 'Tomate Pera (Albarán 29/12)', qty: 3.996, unit: 'kg', unitPrice: 2.2019, totalBase: 8.80 },
      { category: 'Comida', concept: 'Zanahoria Bandeja', qty: 1, unit: 'bandeja', unitPrice: 0.95, totalBase: 0.95 },
      { category: 'Comida', concept: 'Tomate Raf Auténtico', qty: 1.908, unit: 'kg', unitPrice: 6.7115, totalBase: 12.81 },
      { category: 'Comida', concept: 'Uva Blanca Sin Pipas', qty: 6.10, unit: 'kg', unitPrice: 3.80, totalBase: 23.18 },
      { category: 'Comida', concept: 'Huevos Clase M Covirán 12 ud', qty: 5, unit: 'docena', unitPrice: 3.25, totalBase: 16.25 },
      { category: 'Comida', concept: 'Jamón de Cebo Ibérico a Cuchillo', qty: 15, unit: 'sobre', unitPrice: 8.00, totalBase: 120.00 },
      { category: 'Comida', concept: 'Pechuga Pavo Natural La Selva', qty: 0.355, unit: 'kg', unitPrice: 17.7273, totalBase: 6.29 },
      { category: 'Comida', concept: 'Queso Tierno El Ventero Barra', qty: 0.36, unit: 'kg', unitPrice: 14.00, totalBase: 5.04 },
      { category: 'Comida', concept: 'Pez o Lagartillo de Añojo Ternera', qty: 2.075, unit: 'kg', unitPrice: 14.80, totalBase: 30.71 },
      { category: 'Comida', concept: 'Calamar Limpio Pescanova 400 g', qty: 3, unit: 'ud', unitPrice: 5.3182, totalBase: 15.95 },
      { category: 'Comida', concept: 'Tubo Pota Covirán', qty: 2, unit: 'ud', unitPrice: 9.00, totalBase: 18.00 },
      { category: 'Comida', concept: 'Gamba Pelada 10/30 Kilo', qty: 2, unit: 'kg', unitPrice: 8.9091, totalBase: 17.82 },
      { category: 'Comida', concept: 'Patatas Fritas Covirán Cartucho 150 g P2', qty: 2, unit: 'ud', unitPrice: 2.00, totalBase: 4.00 },
      { category: 'Comida', concept: 'Lomo Merluza Pescanova 360 g', qty: 5, unit: 'ud', unitPrice: 7.1727, totalBase: 35.86 },
      { category: 'Comida', concept: 'Pimiento Rojo Extra (Albarán 30/12)', qty: 2.22, unit: 'kg', unitPrice: 3.80, totalBase: 8.44 },
      { category: 'Comida', concept: 'Pimiento Verde Italiano (Albarán 30/12)', qty: 1.462, unit: 'kg', unitPrice: 2.80, totalBase: 4.09 },
      { category: 'Comida', concept: 'Cebolla Dulce', qty: 3.68, unit: 'kg', unitPrice: 1.80, totalBase: 6.62 },
      { category: 'Comida', concept: 'Tomate Pera (Albarán 30/12)', qty: 3.10, unit: 'kg', unitPrice: 2.2019, totalBase: 6.83 },
      { category: 'Comida', concept: 'Patatas Blanca 5 kg (Albarán 30/12)', qty: 1, unit: 'saco 5kg', unitPrice: 3.90, totalBase: 3.90 },
      { category: 'Comida', concept: 'Lechuga Iceberg Pieza', qty: 1, unit: 'ud', unitPrice: 1.20, totalBase: 1.20 },
      { category: 'Comida', concept: 'Carrillada de Añojo', qty: 12.99, unit: 'kg', unitPrice: 20.90, totalBase: 271.49 },
      { category: 'Comida', concept: 'Mini Pizzetas Jamón/Queso Covirán 270 g', qty: 2, unit: 'ud', unitPrice: 2.2636, totalBase: 4.53 },
      { category: 'Comida', concept: 'Mini Pizzetas 3 Quesos Covirán 270 g', qty: 2, unit: 'ud', unitPrice: 2.2636, totalBase: 4.53 },
      { category: 'Comida', concept: 'Masa Hojaldre Rectangular Buitoni 230 g', qty: 4, unit: 'ud', unitPrice: 2.1364, totalBase: 8.55 },
      { category: 'Comida', concept: 'Jamón Ibérico Cebo x Piezas', qty: 1, unit: 'pieza', unitPrice: 162.7273, totalBase: 162.73 },
      { category: 'Comida', concept: 'Pollo Fresco Entero', qty: 2.925, unit: 'kg', unitPrice: 3.40, totalBase: 9.95 },
      { category: 'Comida', concept: 'Tira de Costilla de Cerdo', qty: 1.10, unit: 'kg', unitPrice: 7.00, totalBase: 7.70 },
      { category: 'Comida', concept: 'Huesos de Codillo Blancos de Cerdo', qty: 0.55, unit: 'kg', unitPrice: 2.90, totalBase: 1.60 },
      { category: 'Comida', concept: 'Patatas Fritas Artesanas Covirán 160 g (Regalo/Promo)', qty: 8, unit: 'ud', unitPrice: 0.00, totalBase: 0.00 },
      { category: 'Comida', concept: 'Canapés Surtido Especiales', qty: 2, unit: 'bandeja', unitPrice: 14.00, totalBase: 28.00 },
      { category: 'Comida', concept: 'Bocata Mini', qty: 100, unit: 'ud', unitPrice: 0.22, totalBase: 22.00 }
    ]
  },
  doc_1794566502803: {
    invoiceLabel: 'SUPERMERCADOS KIKI 214/2025FC',
    provider: 'SUPERMERCADOS KIKI S.L.',
    date: '26/12/2025',
    items: [
      { category: 'Bebida', concept: 'Champán Moët & Chandon 75 cl (Albarán 19/12)', qty: 5, unit: 'botella', unitPrice: 33.8843, totalBase: 169.42 },
      { category: 'Bebida', concept: 'Champán Moët & Chandon 75 cl (Albarán 24/12)', qty: 4, unit: 'botella', unitPrice: 33.8843, totalBase: 135.54 },
      { category: 'Bebida', concept: 'Whisky Ballantines 70 cl', qty: 5, unit: 'botella', unitPrice: 11.1074, totalBase: 55.54 },
      { category: 'Bebida', concept: 'Ginebra Beefeater 70 cl', qty: 4, unit: 'botella', unitPrice: 12.3884, totalBase: 49.55 },
      { category: 'Bebida', concept: 'Bebida de Soja Sin Azúcar Vivesoy 1 L', qty: 6, unit: 'brik 1L', unitPrice: 1.35, totalBase: 8.10 },
      { category: 'Comida', concept: 'Bombón T.16 Ferrero Rocher 200 g (16 ud)', qty: 4, unit: 'caja', unitPrice: 5.6273, totalBase: 22.51 },
      { category: 'Comida', concept: 'Bombón Ferrero Rocher 375 g', qty: 1, unit: 'caja', unitPrice: 9.9909, totalBase: 9.99 },
      { category: 'Comida', concept: 'Garbanzo Cocido Cidacos 400 g', qty: 1, unit: 'tarro', unitPrice: 1.4091, totalBase: 1.41 },
      { category: 'Comida', concept: 'Jamón de Cebo Ibérico a Cuchillo', qty: 3, unit: 'sobre', unitPrice: 8.00, totalBase: 24.00 },
      { category: 'Comida', concept: 'Pollo Fresco Entero', qty: 4.45, unit: 'kg', unitPrice: 3.4545, totalBase: 15.37 },
      { category: 'Comida', concept: 'Huesos de Codillo Blancos de Cerdo', qty: 0.555, unit: 'kg', unitPrice: 2.9091, totalBase: 1.61 },
      { category: 'Comida', concept: 'Puerros', qty: 1.215, unit: 'kg', unitPrice: 1.9135, totalBase: 2.32 },
      { category: 'Comida', concept: 'Pimiento Rojo Extra', qty: 1.992, unit: 'kg', unitPrice: 3.8269, totalBase: 7.63 },
      { category: 'Comida', concept: 'Cebolla Dulce (Albarán 22/12)', qty: 1.69, unit: 'kg', unitPrice: 1.8269, totalBase: 3.09 },
      { category: 'Comida', concept: 'Zanahoria Bandeja (Albarán 22/12)', qty: 1, unit: 'bandeja', unitPrice: 0.9615, totalBase: 0.96 },
      { category: 'Comida', concept: 'Bacalao Lomo Selecto', qty: 1.48, unit: 'kg', unitPrice: 16.2727, totalBase: 24.08 },
      { category: 'Comida', concept: 'Filete Pez Espada Apolo', qty: 1.47, unit: 'kg', unitPrice: 10.8909, totalBase: 16.01 },
      { category: 'Comida', concept: 'Pez o Lagartillo de Añojo Ternera', qty: 1.755, unit: 'kg', unitPrice: 15.00, totalBase: 26.33 },
      { category: 'Comida', concept: 'Cebolla Dulce (Albarán 23/12)', qty: 3.35, unit: 'kg', unitPrice: 1.8269, totalBase: 6.12 },
      { category: 'Comida', concept: 'Zanahoria Bandeja (Albarán 23/12)', qty: 1, unit: 'bandeja', unitPrice: 1.00, totalBase: 1.00 },
      { category: 'Comida', concept: 'Almejas Bl. Pacífico 60/80 Castellar 500 g', qty: 2, unit: 'ud', unitPrice: 1.8091, totalBase: 3.62 },
      { category: 'Comida', concept: 'Cola Langostino Pelado 800 (Albarán 23/12)', qty: 1, unit: 'ud', unitPrice: 9.9818, totalBase: 9.98 },
      { category: 'Comida', concept: 'Mejillón Media Concha Delfín 350 g (Albarán 23/12)', qty: 1, unit: 'ud', unitPrice: 4.3182, totalBase: 4.32 },
      { category: 'Comida', concept: 'Patatas Prefritas Tradición Covirán 1 kg', qty: 3, unit: 'ud', unitPrice: 1.9712, totalBase: 5.91 },
      { category: 'Comida', concept: 'Champiñón Laminado', qty: 2, unit: 'ud', unitPrice: 1.9038, totalBase: 3.81 },
      { category: 'Comida', concept: 'Uva Blanca Sin Pipas', qty: 3.904, unit: 'kg', unitPrice: 3.8269, totalBase: 14.94 },
      { category: 'Comida', concept: 'Arándanos Bandeja', qty: 1, unit: 'bandeja', unitPrice: 2.7182, totalBase: 2.72 },
      { category: 'Comida', concept: 'Caja de Fresas', qty: 1, unit: 'caja', unitPrice: 9.5962, totalBase: 9.60 },
      { category: 'Comida', concept: 'Limones Extra', qty: 3.05, unit: 'kg', unitPrice: 2.0192, totalBase: 6.16 },
      { category: 'Comida', concept: 'Ketchup Bote Rojo Orlando 300', qty: 2, unit: 'ud', unitPrice: 1.3636, totalBase: 2.73 },
      { category: 'Comida', concept: 'Mostaza Bote Amarillo Orlando', qty: 2, unit: 'ud', unitPrice: 1.3545, totalBase: 2.71 },
      { category: 'Comida', concept: 'Naranja Navelate Jiménez', qty: 3.448, unit: 'kg', unitPrice: 2.0192, totalBase: 6.96 },
      { category: 'Comida', concept: 'Uva Negra Sin Pepitas', qty: 2.518, unit: 'kg', unitPrice: 3.8269, totalBase: 9.63 },
      { category: 'Comida', concept: 'Rúcula Diquesi', qty: 1, unit: 'ud', unitPrice: 1.9135, totalBase: 1.91 },
      { category: 'Comida', concept: 'Queso Natural Philadelphia 200 g', qty: 6, unit: 'ud', unitPrice: 2.0673, totalBase: 12.40 },
      { category: 'Comida', concept: 'Queso Rallado Polvo Caserío 45 g (Regalo)', qty: 3, unit: 'ud', unitPrice: 0.00, totalBase: 0.00 },
      { category: 'Comida', concept: 'Canapés Surtido Especiales', qty: 1.3, unit: 'ud', unitPrice: 14.00, totalBase: 18.20 },
      { category: 'Comida', concept: 'Calabacín Extra', qty: 2.888, unit: 'kg', unitPrice: 2.00, totalBase: 5.78 },
      { category: 'Comida', concept: 'Tomate Frito El Labrador Aceite Oliva', qty: 2, unit: 'ud', unitPrice: 1.90, totalBase: 3.80 },
      { category: 'Comida', concept: 'Pastas Spaguetti Garofalo 500 g', qty: 4, unit: 'paq', unitPrice: 1.80, totalBase: 7.20 },
      { category: 'Comida', concept: 'Cola Langostino Pelado 800 (Albarán 26/12)', qty: 1, unit: 'ud', unitPrice: 9.90, totalBase: 9.90 },
      { category: 'Comida', concept: 'Mejillón Media Concha Delfín 350 g (Albarán 26/12)', qty: 1, unit: 'ud', unitPrice: 4.30, totalBase: 4.30 },
      { category: 'Comida', concept: 'Calamar Limpio Pescanova 400 g', qty: 1, unit: 'ud', unitPrice: 5.30, totalBase: 5.30 }
    ]
  },
  doc_1794566489865: {
    invoiceLabel: 'SUPERMERCADOS KIKI 210/2025FC',
    provider: 'SUPERMERCADOS KIKI S.L.',
    date: '18/12/2025',
    items: [
      { category: 'Bebida', concept: 'Champán Moët & Chandon 75 cl', qty: 6, unit: 'botella', unitPrice: 33.8843, totalBase: 203.31 },
      { category: 'Bebida', concept: 'Cerveza Especial Alhambra 33 cl (Pack 4)', qty: 30, unit: 'pack-4', unitPrice: 2.80, totalBase: 84.00 },
      { category: 'Bebida', concept: 'Cerveza 0.0% Tostada Mahou Bot. 25 cl (Pack 6)', qty: 8, unit: 'pack-6', unitPrice: 2.40, totalBase: 19.20 },
      { category: 'Bebida', concept: 'Cerveza Mahou Sin Alcohol 25 cl (Pack 6)', qty: 8, unit: 'pack-6', unitPrice: 2.40, totalBase: 19.20 },
      { category: 'Bebida', concept: 'Vino 5.5 Verdejo Frizzante Yllera 70 cl', qty: 4, unit: 'botella', unitPrice: 5.00, totalBase: 20.00 },
      { category: 'Bebida', concept: 'Tinto Verano Limón La Casera Lata 33 cl', qty: 24, unit: 'lata', unitPrice: 0.70, totalBase: 16.80 },
      { category: 'Bebida', concept: 'Tinto Verano Limón S/A La Casera Lata 33 cl', qty: 24, unit: 'lata', unitPrice: 0.70, totalBase: 16.80 },
      { category: 'Bebida', concept: 'Refresco Zero Coca-Cola Lata 33 cl (Albarán 10/12)', qty: 48, unit: 'lata', unitPrice: 0.65, totalBase: 31.20 },
      { category: 'Bebida', concept: 'Refresco Zero Coca-Cola Lata 33 cl (Albarán 17/12)', qty: 72, unit: 'lata', unitPrice: 0.65, totalBase: 46.80 },
      { category: 'Bebida', concept: 'Refresco Coca-Cola Lata 33 cl', qty: 24, unit: 'lata', unitPrice: 0.65, totalBase: 15.60 },
      { category: 'Bebida', concept: 'Refresco Limón S/Azúcar Nestea Lata 33 cl', qty: 72, unit: 'lata', unitPrice: 0.65, totalBase: 46.80 },
      { category: 'Bebida', concept: 'Refresco Limón Zero Fanta Lata 33 cl', qty: 24, unit: 'lata', unitPrice: 0.65, totalBase: 15.60 },
      { category: 'Bebida', concept: 'Bebida Isotónica Naranja Aquarius Lata 33 cl', qty: 24, unit: 'lata', unitPrice: 0.65, totalBase: 15.60 },
      { category: 'Bebida', concept: 'Tónica Berry Royal Bliss', qty: 4, unit: 'pack', unitPrice: 3.3058, totalBase: 13.22 },
      { category: 'Bebida', concept: 'Agua Lanjarón 0,33 L', qty: 48, unit: 'botellín', unitPrice: 0.5091, totalBase: 24.44 },
      { category: 'Bebida', concept: 'Agua Solán de Cabras 33 cl (Albarán 17/12)', qty: 36, unit: 'botellín', unitPrice: 0.45, totalBase: 16.20 },
      { category: 'Bebida', concept: 'Agua Solán de Cabras 33 cl (Pág. 3)', qty: 108, unit: 'botellín', unitPrice: 0.45, totalBase: 48.60 },
      { category: 'Bebida', concept: 'Leche Entera Puleva Brik 1 L (Albarán 10/12)', qty: 12, unit: 'brik 1L', unitPrice: 0.90, totalBase: 10.80 },
      { category: 'Bebida', concept: 'Leche Entera Puleva Brik 1 L (Albarán 16/12)', qty: 6, unit: 'brik 1L', unitPrice: 1.00, totalBase: 6.00 },
      { category: 'Comida', concept: 'Tomate Pera (Albarán 10/12)', qty: 4.763, unit: 'kg', unitPrice: 1.90, totalBase: 9.05 },
      { category: 'Comida', concept: 'Tomate de Ensalada', qty: 2.49, unit: 'kg', unitPrice: 2.30, totalBase: 5.73 },
      { category: 'Comida', concept: 'Plátanos Canarios Super Extras', qty: 0.895, unit: 'kg', unitPrice: 1.80, totalBase: 1.61 },
      { category: 'Comida', concept: 'Mango Super Extras', qty: 2.68, unit: 'kg', unitPrice: 4.70, totalBase: 12.60 },
      { category: 'Comida', concept: 'Kiwi Zespri N-Zelanda Granel', qty: 2.20, unit: 'kg', unitPrice: 4.40, totalBase: 9.68 },
      { category: 'Comida', concept: 'Manzana Ambrosia Extra', qty: 1.16, unit: 'kg', unitPrice: 2.20, totalBase: 2.55 },
      { category: 'Comida', concept: 'Caqui Persimon Super Extra', qty: 2.35, unit: 'kg', unitPrice: 2.15, totalBase: 5.05 },
      { category: 'Comida', concept: 'Lechuga Iceberg Pieza', qty: 3, unit: 'ud', unitPrice: 1.2019, totalBase: 3.61 },
      { category: 'Comida', concept: 'Manzana Nueva Golden Extra', qty: 1.15, unit: 'kg', unitPrice: 1.60, totalBase: 1.84 },
      { category: 'Comida', concept: 'Cebolla Dulce (Albarán 10/12)', qty: 3.16, unit: 'kg', unitPrice: 1.70, totalBase: 5.37 },
      { category: 'Comida', concept: 'Huevos Clase M Covirán 12 ud (Albarán 10/12)', qty: 2, unit: 'docena', unitPrice: 3.00, totalBase: 6.00 },
      { category: 'Comida', concept: 'Queso Azul Covirán Cuña 100 g', qty: 4, unit: 'ud', unitPrice: 1.40, totalBase: 5.60 },
      { category: 'Comida', concept: 'Pechuga de Pollo Fresca Halal', qty: 1.75, unit: 'kg', unitPrice: 8.20, totalBase: 14.35 },
      { category: 'Comida', concept: 'Aguacate Extra', qty: 2.10, unit: 'kg', unitPrice: 4.50, totalBase: 9.45 },
      { category: 'Comida', concept: 'Gamba Pelada 10/30 Kilo', qty: 1, unit: 'kg', unitPrice: 8.00, totalBase: 8.00 },
      { category: 'Comida', concept: 'Almejas Bl. Pacífico 60/80 Castellar 500 g', qty: 2, unit: 'ud', unitPrice: 1.80, totalBase: 3.60 },
      { category: 'Comida', concept: 'Bocata Mini', qty: 100, unit: 'ud', unitPrice: 0.22, totalBase: 22.00 },
      { category: 'Comida', concept: 'Pez Espada Rodaja Covirán 270 g', qty: 4, unit: 'ud', unitPrice: 5.3818, totalBase: 21.53 },
      { category: 'Comida', concept: 'Coquinas Castellar Vacío 250 g', qty: 2, unit: 'ud', unitPrice: 4.50, totalBase: 9.00 },
      { category: 'Comida', concept: 'Queso Rallado Cuatro Quesos Covirán 150 g', qty: 4, unit: 'ud', unitPrice: 1.80, totalBase: 7.20 },
      { category: 'Comida', concept: 'Patata Nueva Saco 5 kg', qty: 4, unit: 'saco 5kg', unitPrice: 2.875, totalBase: 11.50 },
      { category: 'Comida', concept: 'Aguja de Añojo Halal', qty: 4.385, unit: 'kg', unitPrice: 13.80, totalBase: 60.51 },
      { category: 'Comida', concept: 'Centro Salmón Ahumado Aceite', qty: 1.56, unit: 'kg', unitPrice: 36.00, totalBase: 56.16 },
      { category: 'Comida', concept: 'Tomate Pera (Albarán 17/12)', qty: 2.25, unit: 'kg', unitPrice: 1.90, totalBase: 4.28 },
      { category: 'Comida', concept: 'Pechuga Pavo Natural La Selva', qty: 0.305, unit: 'kg', unitPrice: 17.7273, totalBase: 5.41 },
      { category: 'Comida', concept: 'Queso Tierno El Ventero Barra', qty: 0.285, unit: 'kg', unitPrice: 12.90, totalBase: 3.68 },
      { category: 'Comida', concept: 'Cilantro Fresco', qty: 3, unit: 'ud', unitPrice: 1.1818, totalBase: 3.55 },
      { category: 'Comida', concept: 'Migas de Atún Claro Ortiz 670 g', qty: 1, unit: 'ud', unitPrice: 6.5909, totalBase: 6.59 },
      { category: 'Comida', concept: 'Lima Bandeja Aprox. 330 g', qty: 3, unit: 'bandeja', unitPrice: 1.80, totalBase: 5.40 },
      { category: 'Comida', concept: 'Tiras de Bacon ElPozo P-2', qty: 3, unit: 'ud', unitPrice: 1.3636, totalBase: 4.09 },
      { category: 'Comida', concept: 'Masa Empanada Refrigerada Covirán 280 g', qty: 8, unit: 'ud', unitPrice: 1.7727, totalBase: 14.18 },
      { category: 'Comida', concept: 'Pisto Murciano El Labrador', qty: 4, unit: 'ud', unitPrice: 2.40, totalBase: 9.60 },
      { category: 'Comida', concept: 'Aceite Oliva Virgen Extra Coosur 5 L', qty: 1, unit: 'garrafa 5L', unitPrice: 25.00, totalBase: 25.00 },
      { category: 'Comida', concept: 'Queso Natural Philadelphia 200 g', qty: 2, unit: 'ud', unitPrice: 2.0673, totalBase: 4.13 },
      { category: 'Comida', concept: 'Huevos Clase M Covirán 12 ud (Albarán 17/12)', qty: 5, unit: 'docena', unitPrice: 3.25, totalBase: 16.25 },
      { category: 'Comida', concept: 'Rúcula Diquesi', qty: 2, unit: 'ud', unitPrice: 1.90, totalBase: 3.80 },
      { category: 'Comida', concept: 'Tomate Seco en Aceite', qty: 3, unit: 'ud', unitPrice: 2.2636, totalBase: 6.79 },
      { category: 'Comida', concept: 'Dátil S/H Borges 100 g', qty: 3, unit: 'ud', unitPrice: 2.3942, totalBase: 7.18 },
      { category: 'Comida', concept: 'Cebolla Dulce (Albarán 17/12)', qty: 6.26, unit: 'kg', unitPrice: 1.80, totalBase: 11.27 },
      { category: 'Comida', concept: 'Cebolla Roja Granel', qty: 1.40, unit: 'kg', unitPrice: 1.80, totalBase: 2.52 },
      { category: 'Comida', concept: 'Queso Perlas R/ Mango El Pastor 125 g', qty: 2, unit: 'ud', unitPrice: 1.8173, totalBase: 3.63 },
      { category: 'Comida', concept: 'Queso Perlas R/ Frambuesa El Pastor 125 g', qty: 2, unit: 'ud', unitPrice: 1.8173, totalBase: 3.63 },
      { category: 'Comida', concept: 'Babilla de Ternera Halal', qty: 0.85, unit: 'kg', unitPrice: 16.00, totalBase: 13.60 },
      { category: 'Comida', concept: 'Palmeritas de Chocolate', qty: 4.01, unit: 'kg', unitPrice: 13.00, totalBase: 52.13 },
      { category: 'Comida', concept: 'Canapés Surtido Especiales', qty: 2, unit: 'bandeja', unitPrice: 14.0909, totalBase: 28.18 }
    ]
  },
  doc_1794566478618: {
    invoiceLabel: 'PILSA HOSTELERÍA FAC2510262',
    provider: 'PILSA HOSTELERÍA TÉCNICA S.L.U',
    date: '30/12/2025',
    items: [
      { category: 'Utensilios', concept: 'Olla para Vino Caliente 7 L (Ref. 313583)', qty: 1, unit: 'ud', unitPrice: 82.70, totalBase: 82.70 }
    ]
  },
  doc_1794566464134: {
    invoiceLabel: 'MAKRO 039635',
    provider: 'MAKRO DISTRIBUCIÓN MAYORISTA S.A.',
    date: '15/12/2025',
    items: [
      { category: 'Bebida', concept: 'Vino Tinto Viña Sastre Roble 75 cl', qty: 2, unit: 'botella', unitPrice: 11.25, totalBase: 22.50 },
      { category: 'Bebida', concept: 'Vino Tinto Antídoto Ribera del Duero 75 cl', qty: 2, unit: 'botella', unitPrice: 14.49, totalBase: 28.98 },
      { category: 'Bebida', concept: 'Vino Blanco Gilda Verdejo Rueda 75 cl', qty: 6, unit: 'botella', unitPrice: 2.79, totalBase: 16.74 },
      { category: 'Utensilios', concept: 'Mantel MPRO PP 25mx1 Burdeos', qty: 1, unit: 'rollo', unitPrice: 23.75, totalBase: 23.75 },
      { category: 'Utensilios', concept: 'Bolsas Basura Azu Aut MPRO 100 L (3x10 ud)', qty: 4, unit: 'rollo', unitPrice: 6.95, totalBase: 27.80 },
      { category: 'Utensilios', concept: 'Bandeja Palma Ovalada MPRO 35x24 (25 ud)', qty: 3, unit: 'paq', unitPrice: 14.99, totalBase: 44.97 },
      { category: 'Utensilios', concept: 'Plato Palma Cuadrado MPRO 25x25 (25 ud)', qty: 1, unit: 'paq', unitPrice: 9.69, totalBase: 9.69 },
      { category: 'Utensilios', concept: 'Cuenco Palma 9,5 cm (25 ud)', qty: 4, unit: 'paq', unitPrice: 6.99, totalBase: 27.96 },
      { category: 'Utensilios', concept: 'Pinza Bambú Bio Papst 10 cm (50 ud)', qty: 1, unit: 'paq', unitPrice: 7.45, totalBase: 7.45 },
      { category: 'Utensilios', concept: 'Vaso Cartón Bio Zero 200 ml (50 ud)', qty: 2, unit: 'paq', unitPrice: 6.05, totalBase: 12.10 },
      { category: 'Utensilios', concept: 'Vaso Cartón Bio Zero 100 ml (50 ud)', qty: 1, unit: 'paq', unitPrice: 4.45, totalBase: 4.45 },
      { category: 'Utensilios', concept: 'Cono Papel Periódico 12,5x22 cm (50 ud)', qty: 4, unit: 'paq', unitPrice: 5.75, totalBase: 23.00 },
      { category: 'Comida', concept: 'Bisco Mini Martí 100 g Pasas', qty: 8, unit: 'ud', unitPrice: 1.89, totalBase: 15.12 },
      { category: 'Comida', concept: 'Pico Campero AOVE 2% MC 850 g', qty: 1, unit: 'paq', unitPrice: 4.25, totalBase: 4.25 },
      { category: 'Comida', concept: 'Pico Regañá AOVE 2% MC 1 kg', qty: 1, unit: 'paq', unitPrice: 4.75, totalBase: 4.75 },
      { category: 'Comida', concept: 'Mix Gourmet Rioba 20 g x 50', qty: 2, unit: 'caja', unitPrice: 7.29, totalBase: 14.58 },
      { category: 'Comida', concept: 'Pan Mini Hamburguesa Roberto 8 ud', qty: 3, unit: 'bolsa', unitPrice: 1.79, totalBase: 5.37 },
      { category: 'Comida', concept: 'Pan Molde Tramezzino MC 1 kg', qty: 1, unit: 'paq', unitPrice: 6.05, totalBase: 6.05 },
      { category: 'Comida', concept: 'Lollipops de Foie con Chocolate (18x30 g)', qty: 3, unit: 'bandeja', unitPrice: 34.85, totalBase: 104.55 },
      { category: 'Comida', concept: 'Suspicolinos Jamón/Queso', qty: 5, unit: 'estuche', unitPrice: 4.45, totalBase: 22.25 },
      { category: 'Comida', concept: 'Ficelle Mous Pato Cuit 2x250 g', qty: 3, unit: 'ud', unitPrice: 8.39, totalBase: 25.17 },
      { category: 'Comida', concept: 'Gildas c/ Anchoa Zubelzu 40 ud', qty: 1, unit: 'frasco', unitPrice: 32.38, totalBase: 32.38 },
      { category: 'Comida', concept: 'Gildas c/ Boquerón Zubelzu 40 ud', qty: 1, unit: 'cubo', unitPrice: 32.38, totalBase: 32.38 },
      { category: 'Comida', concept: 'Gilda c/ Queso Alb. 40 ud 620 g', qty: 1, unit: 'cubo', unitPrice: 28.35, totalBase: 28.35 },
      { category: 'Comida', concept: 'Gilda c/ Cecina Alb. 40 ud 620 g', qty: 1, unit: 'cubo', unitPrice: 28.35, totalBase: 28.35 },
      { category: 'Comida', concept: 'Edulcorante Rioba 150x0,8 g', qty: 1, unit: 'estuche', unitPrice: 2.05, totalBase: 2.05 },
      { category: 'Comida', concept: 'Pétalos Negros Sal 300 g', qty: 2, unit: 'ud', unitPrice: 4.39, totalBase: 8.78 },
      { category: 'Otros', concept: 'Descuentos "Compra Más Paga Menos" (Makro 039635)', qty: 1, unit: 'dto', unitPrice: -9.24, totalBase: -9.24 }
    ]
  },
  doc_1794566450250: {
    invoiceLabel: 'MAKRO 054891',
    provider: 'MAKRO DISTRIBUCIÓN MAYORISTA S.A.',
    date: '17/12/2025',
    items: [
      { category: 'Utensilios', concept: 'Abrebotellas Plano Aro 11 cm', qty: 6, unit: 'ud', unitPrice: 1.95, totalBase: 11.70 },
      { category: 'Comida', concept: 'Peta Crispy Neutro Sosa 700 g', qty: 1, unit: 'bote', unitPrice: 39.39, totalBase: 39.39 },
      { category: 'Comida', concept: 'Bombón Lindor Surtido Bag 1 kg (Promo 3x2 aplicada)', qty: 3, unit: 'bolsa 1kg', unitPrice: 49.55, totalBase: 99.10 },
      { category: 'Comida', concept: 'Turrón Praliné Trufa Lacasa 225 g', qty: 1, unit: 'ud', unitPrice: 4.59, totalBase: 4.59 },
      { category: 'Comida', concept: 'Turrón Praliné Naranja Lacasa 225 g', qty: 1, unit: 'ud', unitPrice: 5.41, totalBase: 5.41 },
      { category: 'Comida', concept: 'Turrón Jijona 1880 250 g', qty: 1, unit: 'ud', unitPrice: 11.09, totalBase: 11.09 },
      { category: 'Comida', concept: 'Turrón Alicante 1880 250 g', qty: 1, unit: 'ud', unitPrice: 11.09, totalBase: 11.09 },
      { category: 'Comida', concept: 'Praliné 3 Chocolates A. Xixona 150 g', qty: 1, unit: 'ud', unitPrice: 2.40, totalBase: 2.40 },
      { category: 'Comida', concept: 'Turrón Finísimo Almendro 160 g', qty: 1, unit: 'ud', unitPrice: 4.99, totalBase: 4.99 },
      { category: 'Comida', concept: 'Turrón Praliné Café Lacasa 225 g', qty: 1, unit: 'ud', unitPrice: 4.09, totalBase: 4.09 },
      { category: 'Comida', concept: 'Turrón Jijona Picó 200 g', qty: 1, unit: 'ud', unitPrice: 2.30, totalBase: 2.30 },
      { category: 'Comida', concept: 'Turrón Blando Almendro 250 g', qty: 1, unit: 'ud', unitPrice: 6.19, totalBase: 6.19 },
      { category: 'Otros', concept: 'Descuento "Compra Más Paga Menos" (Makro 054891)', qty: 1, unit: 'dto', unitPrice: -1.20, totalBase: -1.20 }
    ]
  },
  doc_1794566436034: {
    invoiceLabel: 'M TERESA 550 (ARMIFLOR)',
    provider: 'ARMIFLOR FLORES CON AMOR',
    date: '16/12/2025',
    items: [
      { category: 'Otros', concept: 'Violteros (Decoración Floral)', qty: 6, unit: 'ud', unitPrice: 15.00, totalBase: 90.00 },
      { category: 'Otros', concept: 'Centro de Mesa Floral', qty: 1, unit: 'ud', unitPrice: 80.00, totalBase: 80.00 }
    ]
  },
  doc_1794566423205: {
    invoiceLabel: 'AL CORTE GOURMET 25/20000019',
    provider: 'EDUARDO MANUEL SOLER GARCÍA (AL CORTE GOURMET)',
    date: '16/12/2025',
    items: [
      { category: 'Comida', concept: 'Queso Manchego Curado', qty: 3.236, unit: 'kg', unitPrice: 27.50, totalBase: 85.57 },
      { category: 'Comida', concept: 'Queso Manchego Semicurado', qty: 3.01, unit: 'kg', unitPrice: 24.95, totalBase: 72.21 },
      { category: 'Comida', concept: 'Queso Roquefort', qty: 0.56, unit: 'kg', unitPrice: 39.00, totalBase: 21.00 },
      { category: 'Comida', concept: 'Queso Stilton', qty: 0.562, unit: 'kg', unitPrice: 53.00, totalBase: 28.64 },
      { category: 'Comida', concept: 'Cuña Morbier', qty: 5, unit: 'ud', unitPrice: 9.90, totalBase: 47.60 },
      { category: 'Comida', concept: 'Camembert Calvados', qty: 4, unit: 'ud', unitPrice: 9.95, totalBase: 38.27 },
      { category: 'Comida', concept: 'Queso Brie Arándanos', qty: 1.366, unit: 'kg', unitPrice: 36.90, totalBase: 48.47 },
      { category: 'Comida', concept: 'Lomito Bellota 100%', qty: 1.056, unit: 'kg', unitPrice: 89.95, totalBase: 86.35 },
      { category: 'Comida', concept: 'Chorizo Bellota 100%', qty: 1.252, unit: 'kg', unitPrice: 29.95, totalBase: 34.09 },
      { category: 'Comida', concept: 'Salchichón Bellota 100%', qty: 1.434, unit: 'kg', unitPrice: 29.95, totalBase: 39.05 },
      { category: 'Comida', concept: 'Sobrasada Negra D.O.', qty: 1.114, unit: 'kg', unitPrice: 33.95, totalBase: 34.38 },
      { category: 'Comida', concept: 'Picadillo Ibérico', qty: 9, unit: 'ud', unitPrice: 3.00, totalBase: 24.55 }
    ]
  },
  doc_1794566409132: {
    invoiceLabel: 'AL CORTE GOURMET 25/20000018',
    provider: 'EDUARDO MANUEL SOLER GARCÍA (AL CORTE GOURMET)',
    date: '10/12/2025',
    items: [
      { category: 'Comida', concept: 'Queso Manchego Semicurado', qty: 1.38, unit: 'kg', unitPrice: 24.95, totalBase: 33.11 },
      { category: 'Comida', concept: 'Jamón Cebo Campo', qty: 1.072, unit: 'kg', unitPrice: 92.95, totalBase: 90.58 }
    ]
  },
  doc_1794566397210: {
    invoiceLabel: 'AL CORTE GOURMET 25/20000021',
    provider: 'EDUARDO MANUEL SOLER GARCÍA (AL CORTE GOURMET)',
    date: '29/12/2025',
    items: [
      { category: 'Comida', concept: 'Queso Manchego Curado', qty: 3.202, unit: 'kg', unitPrice: 27.50, totalBase: 84.67 },
      { category: 'Comida', concept: 'Queso Manchego Semicurado', qty: 3.07, unit: 'kg', unitPrice: 24.95, totalBase: 73.65 },
      { category: 'Comida', concept: 'Lomo Bellota 100%', qty: 1.056, unit: 'kg', unitPrice: 74.50, totalBase: 86.02 },
      { category: 'Comida', concept: 'Chorizo Bellota 100%', qty: 1.252, unit: 'kg', unitPrice: 29.95, totalBase: 31.58 },
      { category: 'Comida', concept: 'Salchichón Bellota 100%', qty: 1.434, unit: 'kg', unitPrice: 29.95, totalBase: 40.46 }
    ]
  },
  doc_1794566384603: {
    invoiceLabel: 'DISTRIBUCIONES PLATA GRANADA 1041486',
    provider: 'DISTRIBUCIONES PLATA GRANADA S.L.',
    date: '15/12/2025',
    items: [
      { category: 'Bebida', concept: 'Pacharán Zoco 1 L', qty: 2, unit: 'botella 1L', unitPrice: 8.39, totalBase: 16.78 },
      { category: 'Bebida', concept: 'Licor Sabery Mora S/A 70 cl', qty: 2, unit: 'botella', unitPrice: 1.60, totalBase: 3.20 },
      { category: 'Bebida', concept: 'Licor Sabery Manzana Verde S/A 70 cl', qty: 2, unit: 'botella', unitPrice: 1.60, totalBase: 3.20 },
      { category: 'Bebida', concept: 'Licor Sabery Melocotón S/A 70 cl', qty: 2, unit: 'botella', unitPrice: 1.60, totalBase: 3.20 },
      { category: 'Bebida', concept: 'Espumoso Louis Perdrier Brut Excel 75 cl (Línea 1)', qty: 1, unit: 'botella', unitPrice: 5.75, totalBase: 5.75 },
      { category: 'Bebida', concept: 'Espumoso Louis Perdrier Brut Excel 75 cl (Línea 2)', qty: 1, unit: 'botella', unitPrice: 5.75, totalBase: 5.75 },
      { category: 'Bebida', concept: 'Aperitivo Aperol Barbieri 1 L (Línea 1)', qty: 1, unit: 'botella 1L', unitPrice: 12.09, totalBase: 12.09 },
      { category: 'Bebida', concept: 'Aperitivo Aperol Barbieri 1 L (Línea 2)', qty: 1, unit: 'botella 1L', unitPrice: 12.09, totalBase: 12.09 },
      { category: 'Comida', concept: 'Azúcar Azucarera 50 sobres x 6 g (300 g)', qty: 1, unit: 'ud', unitPrice: 1.19, totalBase: 1.19 },
      { category: 'Comida', concept: 'Torreznos Tendilla Cb. 1 kg', qty: 1, unit: 'ud', unitPrice: 11.65, totalBase: 11.65 },
      { category: 'Comida', concept: 'Gominolas Fini Little Mix S/GL Cb. 1,9 kg', qty: 1, unit: 'cubo', unitPrice: 10.89, totalBase: 10.89 },
      { category: 'Comida', concept: 'Gominolas Fini Little Mix Cb. 1,9 kg', qty: 1, unit: 'cubo', unitPrice: 10.89, totalBase: 10.89 },
      { category: 'Comida', concept: 'Nueces Rey Plata Peladas Cuartos 1 kg', qty: 1, unit: 'bolsa 1kg', unitPrice: 11.39, totalBase: 11.39 },
      { category: 'Comida', concept: 'Aceitunas Plata Gourmet Verdi Chupadeo 2,5 kg', qty: 1, unit: 'caja', unitPrice: 6.09, totalBase: 6.09 },
      { category: 'Comida', concept: 'Mantecados Patriarca Chocolate Bol. 500 g', qty: 1, unit: 'bolsa', unitPrice: 2.95, totalBase: 2.95 },
      { category: 'Comida', concept: 'Polvorones Patriarca Almendra Moñ. Bol. 500 g', qty: 1, unit: 'bolsa', unitPrice: 3.75, totalBase: 3.75 },
      { category: 'Comida', concept: 'Alfajores Patriarca Almendra Bol. 500 g', qty: 1, unit: 'bolsa', unitPrice: 4.69, totalBase: 4.69 },
      { category: 'Comida', concept: 'Mantecados Patriarca Caseros Bol. 500 g', qty: 1, unit: 'bolsa', unitPrice: 3.25, totalBase: 3.25 },
      { category: 'Comida', concept: 'Bombón Ferrero Rocher 24 ud 300 g', qty: 4, unit: 'caja', unitPrice: 7.99, totalBase: 31.96 },
      { category: 'Comida', concept: 'Cóctel Alhambra Frutos Secos Hostelería 2,5 kg', qty: 1, unit: 'caja', unitPrice: 9.59, totalBase: 9.59 },
      { category: 'Comida', concept: 'Almendra Rey Plata Com. Repelada Tostada 1 kg', qty: 1, unit: 'bolsa 1kg', unitPrice: 11.90, totalBase: 11.90 },
      { category: 'Comida', concept: 'Danielitos 1 kg aprox. (Línea 1)', qty: 2, unit: 'ud', unitPrice: 10.49, totalBase: 20.98 },
      { category: 'Comida', concept: 'Danielitos 1 kg aprox. (Línea 2)', qty: 1, unit: 'ud', unitPrice: 10.49, totalBase: 10.49 },
      { category: 'Comida', concept: 'Surtido Patriarca Clásico 1,6 kg', qty: 2, unit: 'caja', unitPrice: 11.55, totalBase: 23.10 }
    ]
  },
  doc_1794566359165: {
    invoiceLabel: 'PANADERÍA SALVADOR (ALICIA CASAS AZOR) I 458',
    provider: 'PANADERÍA SALVADOR (ALICIA CASAS AZOR)',
    date: '19/12/2025',
    items: [
      { category: 'Comida', concept: 'Salaíllas', qty: 200, unit: 'ud', unitPrice: 0.28, totalBase: 56.00 },
      { category: 'Comida', concept: 'Kilos de Salaíllos Brillo', qty: 2, unit: 'kg', unitPrice: 18.00, totalBase: 36.00 }
    ]
  }
};

var DocsModule = {
  idbName: 'navidad2026_docs_idb',
  idbStore: 'files',
  pdfJsLoaded: false,
  tesseractLoaded: false,

  // Subvista activa dentro de Facturas: 'docs' (tarjetas PDF) o 'items' (listado por Bebida/Utensilios/Comida/Otros)
  docsSubView: 'docs',

  // Filtros locales de la vista de documentos y listado de artículos
  docFilters: {
    year: 'ALL',
    docType: 'ALL',
    itemCategory: 'Bebida',
    itemDocId: 'ALL',
    itemSearch: '',
    groupSameItems: true,
    showItemDates: true
  },

  // Estado del visualizador interactivo
  viewer: {
    isOpen: false,
    docId: null,
    blobUrl: null,
    mimeType: '',
    pdfDoc: null,
    pageNum: 1,
    pageCount: 1,
    zoom: 1, // 0.25 a 5.0
    rotation: 0, // 0, 90, 180, 270
    panX: 0,
    panY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    panOriginX: 0,
    panOriginY: 0,
    sidePanelOpen: true,
    isSummarizing: false,
    ocrStatusText: ''
  },

  // Estado temporal del modal de subida
  pendingUpload: {
    file: null,
    processedBlob: null,
    mimeType: '',
    cleanFileName: '',
    extractedSummary: '',
    detectedProvider: '',
    detectedYear: '2025',
    detectedTotal: 0,
    isAnalyzing: false
  },

  /* ========================================================================
     1. CACHÉ LOCAL EN INDEXEDDB (INSTANTÁNEO Y OFFLINE)
     ======================================================================== */
  openIdb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(this.idbName, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.idbStore)) {
          db.createObjectStore(this.idbStore, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => resolve(null);
    });
  },

  async saveBlobToIdb(id, blob, mimeType, fileName) {
    const db = await this.openIdb();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(this.idbStore, 'readwrite');
      tx.objectStore(this.idbStore).put({
        id,
        blob,
        mimeType,
        fileName,
        savedAt: Date.now()
      });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  async getBlobFromIdb(id) {
    const db = await this.openIdb();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(this.idbStore, 'readonly');
      const req = tx.objectStore(this.idbStore).get(id);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => resolve(null);
    });
  },

  async deleteBlobFromIdb(id) {
    const db = await this.openIdb();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(this.idbStore, 'readwrite');
      tx.objectStore(this.idbStore).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  },

  /* ========================================================================
     2. SUBIDA Y DESCARGA DE BINARIOS EN GITHUB (`docs/`) SIN INFLAR `db.json`
     ======================================================================== */
  arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  },

  sanitizeFileName(name) {
    return (name || 'documento')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/_+/g, '_')
      .slice(-80);
  },

  formatBytes(bytes) {
    const b = Number(bytes) || 0;
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  },

  async optimizeImageIfNeeded(file) {
    if (!file.type.startsWith('image/') || file.size <= 900 * 1024) {
      return { blob: file, mimeType: file.type || 'application/octet-stream' };
    }

    return new Promise((resolve) => {
      const img = new Image();
      const tmpUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(tmpUrl);
        const maxDim = 2200; // Mantiene nitidez perfecta para leer letra pequeña de facturas
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (blob && blob.size < file.size) {
              resolve({ blob, mimeType: 'image/jpeg' });
            } else {
              resolve({ blob: file, mimeType: file.type });
            }
          },
          'image/jpeg',
          0.85
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(tmpUrl);
        resolve({ blob: file, mimeType: file.type });
      };
      img.src = tmpUrl;
    });
  },

  async uploadBinaryToGitHub(repoPath, blob, commitMessage) {
    if (!App.ghToken) {
      return { uploaded: false, reason: 'no-token' };
    }

    const apiUrl = `https://api.github.com/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/contents/${repoPath}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${App.ghToken}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };

    let existingSha = null;
    try {
      const getRes = await fetch(`${apiUrl}?ref=${GITHUB_CONFIG.branch}&t=${Date.now()}`, {
        headers,
        cache: 'no-store'
      });
      if (getRes.ok) {
        const meta = await getRes.json();
        existingSha = meta.sha;
      }
    } catch (e) {
      // Archivo nuevo
    }

    const arrayBuf = await blob.arrayBuffer();
    const contentB64 = this.arrayBufferToBase64(arrayBuf);

    const body = {
      message: commitMessage,
      content: contentB64,
      branch: GITHUB_CONFIG.branch
    };
    if (existingSha) body.sha = existingSha;

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    if (!putRes.ok) {
      throw new Error(`Error subiendo archivo a GitHub (HTTP ${putRes.status})`);
    }
    const resJson = await putRes.json();
    return { uploaded: true, sha: resJson.content && resJson.content.sha };
  },

  async deleteBinaryFromGitHub(repoPath, title) {
    if (!App.ghToken || !repoPath) return;
    try {
      const apiUrl = `https://api.github.com/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/contents/${repoPath}`;
      const headers = {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${App.ghToken}`,
        'X-GitHub-Api-Version': '2022-11-28'
      };
      const getRes = await fetch(`${apiUrl}?ref=${GITHUB_CONFIG.branch}&t=${Date.now()}`, { headers });
      if (!getRes.ok) return;
      const meta = await getRes.json();
      if (!meta.sha) return;

      await fetch(apiUrl, {
        method: 'DELETE',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Eliminar documento de consulta: ${title}`,
          sha: meta.sha,
          branch: GITHUB_CONFIG.branch
        })
      });
    } catch (err) {
      console.warn('No se pudo borrar el binario remoto:', err);
    }
  },

  async resolveDocumentBlob(doc) {
    // 1. Intentar desde IndexedDB local
    const cached = await this.getBlobFromIdb(doc.id);
    if (cached) return cached;

    if (!doc.repoPath) {
      throw new Error('Este documento solo estaba en el dispositivo donde se subió (sin sincronizar a GitHub).');
    }

    // 2. Intentar por ruta relativa directa (GitHub Pages o carpeta local servida por HTTP)
    try {
      const localRes = await fetch(`./${doc.repoPath}?t=${Date.now()}`);
      if (localRes.ok) {
        const rawBlob = await localRes.blob();
        const typedBlob = new Blob([rawBlob], { type: doc.mimeType || rawBlob.type });
        await this.saveBlobToIdb(doc.id, typedBlob, doc.mimeType, doc.fileName);
        return typedBlob;
      }
    } catch (e) {
      // Continuar a GitHub API
    }

    // 3. Descargar desde GitHub API (soporta archivos recién subidos aunque GitHub Pages tarde 1 min)
    const apiUrl = `https://api.github.com/repos/${GITHUB_CONFIG.owner}/${GITHUB_CONFIG.repo}/contents/${doc.repoPath}?ref=${GITHUB_CONFIG.branch}`;
    const headers = {
      Accept: 'application/vnd.github.raw+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (App.ghToken) {
      headers.Authorization = `Bearer ${App.ghToken}`;
    }

    const apiRes = await fetch(apiUrl, { headers, cache: 'no-store' });
    if (!apiRes.ok) {
      throw new Error(`No se pudo descargar el documento desde GitHub (HTTP ${apiRes.status}). Comprueba que el PIN esté activo.`);
    }
    const buf = await apiRes.arrayBuffer();
    const finalBlob = new Blob([buf], { type: doc.mimeType || 'application/octet-stream' });
    await this.saveBlobToIdb(doc.id, finalBlob, doc.mimeType, doc.fileName);
    return finalBlob;
  },

  /* ========================================================================
     3. CARGA BAJO DEMANDA DE PDF.JS Y TESSERACT OCR + RESUMEN DE FACTURAS
     ======================================================================== */
  async ensurePdfJs() {
    if (window.pdfjsLib) {
      this.pdfJsLoaded = true;
      return window.pdfjsLib;
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          this.pdfJsLoaded = true;
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js no disponible'));
        }
      };
      s.onerror = () => reject(new Error('No se pudo cargar el visor PDF.js (revisa tu conexión a internet).'));
      document.head.appendChild(s);
    });
  },

  async ensureTesseract() {
    if (window.Tesseract) {
      this.tesseractLoaded = true;
      return window.Tesseract;
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.onload = () => {
        this.tesseractLoaded = true;
        resolve(window.Tesseract);
      };
      s.onerror = () => reject(new Error('No se pudo cargar el motor OCR (revisa tu conexión a internet).'));
      document.head.appendChild(s);
    });
  },

  async extractTextFromPdfBlob(blob) {
    const pdfjsLib = await this.ensurePdfJs();
    const arrayBuf = await blob.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuf }).promise;
    const allLines = [];

    const maxPages = Math.min(pdf.numPages, 8);
    for (let p = 1; p <= maxPages; p++) {
      const page = await pdf.getPage(p);
      const textContent = await page.getTextContent();
      // Agrupar fragmentos por coordenada Y aproximada para reconstruir las filas de la factura
      const rowMap = new Map();
      for (const item of textContent.items) {
        const str = (item.str || '').trim();
        if (!str) continue;
        const y = Math.round((item.transform ? item.transform[5] : 0) / 4) * 4;
        if (!rowMap.has(y)) rowMap.set(y, []);
        rowMap.get(y).push({ x: item.transform ? item.transform[4] : 0, str });
      }
      const sortedYs = Array.from(rowMap.keys()).sort((a, b) => b - a);
      for (const y of sortedYs) {
        const rowItems = rowMap.get(y).sort((a, b) => a.x - b.x);
        const lineStr = rowItems.map((r) => r.str).join('   ').trim();
        if (lineStr) allLines.push(lineStr);
      }
    }
    return { text: allLines.join('\n'), numPages: pdf.numPages };
  },

  async extractTextWithOcr(imageSource, onProgress) {
    const Tesseract = await this.ensureTesseract();
    const result = await Tesseract.recognize(imageSource, 'spa', {
      logger: (m) => {
        if (m && m.status && onProgress) {
          const pct = m.progress ? Math.round(m.progress * 100) : 0;
          onProgress(`🔍 Leyendo factura con OCR (${pct}%)...`);
        }
      }
    });
    return (result && result.data && result.data.text) || '';
  },

  parseAmountString(raw) {
    if (!raw) return 0;
    let clean = String(raw).replace(/[€$\s]/g, '').trim();
    if (clean.includes(',') && clean.includes('.')) {
      if (clean.lastIndexOf(',') > clean.lastIndexOf('.')) {
        clean = clean.replace(/\./g, '').replace(',', '.');
      } else {
        clean = clean.replace(/,/g, '');
      }
    } else if (clean.includes(',')) {
      clean = clean.replace(',', '.');
    }
    const num = parseFloat(clean);
    return Number.isFinite(num) ? num : 0;
  },

  /**
   * Analiza el texto extraído de una factura/presupuesto y construye un resumen estructurado
   * con proveedor, fecha/año, total y desglose de cantidades y precios unitarios.
   */
  analyzeInvoiceText(rawText, fallbackName = '') {
    const lines = (rawText || '')
      .split(/\r?\n/)
      .map((l) => l.replace(/\s{2,}/g, ' ').trim())
      .filter((l) => l.length > 1);

    if (!lines.length) {
      return {
        provider: '',
        year: '2025',
        total: 0,
        summary: '⚠️ No se detectó texto legible automáticamente. Puedes escribir aquí las cantidades, precios y proveedor de referencia.'
      };
    }

    // 1. Detectar CIF/NIF y Proveedor
    const cifRegex = /\b([A-HJ-NP-SUVW]\s?-?\d{7}[0-9A-J]|\d{8}\s?-?[A-Z])\b/i;
    const companyRegex = /\b(S\.?L\.?U?\.?|S\.?A\.?|C\.?B\.?|COOP|DISTRIBUCIONES|CATERING|HOSTELERIA|ALIMENTACION|BEBIDAS|EVENTOS|BODEGAS|CARNICAS|IBERICOS|OBRADOR)\b/i;
    let detectedCif = '';
    let detectedProvider = '';

    for (let i = 0; i < Math.min(lines.length, 20); i++) {
      const l = lines[i];
      if (!detectedCif) {
        const mCif = l.match(cifRegex);
        if (mCif) detectedCif = mCif[0];
      }
      if (!detectedProvider && companyRegex.test(l) && !/factura|fecha|cliente|albaran/i.test(l)) {
        detectedProvider = l.slice(0, 70);
      }
    }
    if (!detectedProvider && lines[0]) {
      detectedProvider = lines[0].replace(/factura|presupuesto|albaran/gi, '').trim().slice(0, 60);
    }

    // 2. Detectar Fecha y Año
    let detectedDate = '';
    let detectedYear = '2025';
    const dateMatch = rawText.match(/\b(\d{1,2}[\/\-.]\d{1,2}[\/\-.](20\d{2}|\d{2}))\b/);
    if (dateMatch) {
      detectedDate = dateMatch[1];
      const yPart = dateMatch[2];
      detectedYear = yPart.length === 2 ? `20${yPart}` : yPart;
    } else {
      const yearMatch = `${fallbackName} ${rawText}`.match(/\b(202[1-6])\b/);
      if (yearMatch) detectedYear = yearMatch[1];
    }

    // 3. Detectar Nº Factura
    let invoiceNum = '';
    const invMatch = rawText.match(/(?:factura|fra\.?|albar[aá]n|presupuesto)\s*(?:n[º°o.]?|num\.?|#|:)?\s*([A-Z0-9\-\/]{3,20})/i);
    if (invMatch) invoiceNum = invMatch[1];

    // 4. Detectar Importe Total
    let detectedTotal = 0;
    const totalRegexes = [
      /(?:total\s+factura|total\s+a\s+pagar|importe\s+total|total\s+eur|total\s+€|líquido\s+total)[^\d]{0,18}(\d{1,3}(?:[.,]\d{3})*[.,]\d{2})/i,
      /\btotal\b[^\d\n]{0,15}(\d{1,3}(?:[.,]\d{3})*[.,]\d{2})/gi
    ];

    const mMainTotal = rawText.match(totalRegexes[0]);
    if (mMainTotal) {
      detectedTotal = this.parseAmountString(mMainTotal[1]);
    } else {
      let matches;
      while ((matches = totalRegexes[1].exec(rawText)) !== null) {
        const val = this.parseAmountString(matches[1]);
        if (val > detectedTotal) detectedTotal = val;
      }
    }

    // 5. Extraer líneas de artículos (cantidades, conceptos y precios)
    const itemLines = [];
    const ignoreLineRegex = /\b(subtotal|base\s+imponible|i\.?v\.?a\.?|recargo|total\s+factura|vencimiento|iban|forma\s+de\s+pago|transferencia|registro\s+mercantil|página|domicilio|c\.?i\.?f\.?|n\.?i\.?f\.?)\b/i;
    const priceAtEndRegex = /(\d{1,4}(?:[.,]\d{3})*[.,]\d{2})\s*€?/;
    const qtyStartRegex = /^(\d+(?:[.,]\d+)?)\s*(ud|uds|unid|kg|kgs|caja|cajas|bot|botellas|l|lt|pack|bandeja|piezas|pza|rac|horas|h)?\b/i;

    for (const line of lines) {
      if (line.length < 6 || line.length > 140) continue;
      if (ignoreLineRegex.test(line)) continue;
      if (priceAtEndRegex.test(line) && (qtyStartRegex.test(line) || /\d+\s*[xX*]\s*\d+/.test(line) || /[a-zA-ZáéíóúñÁÉÍÓÚÑ]{4,}/.test(line))) {
        // Evitar líneas que son solo fechas o teléfonos
        if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$/.test(line)) continue;
        itemLines.push(`• ${line}`);
        if (itemLines.length >= 18) break;
      }
    }

    // Construir resumen limpio y fácil de consultar
    const summaryParts = [];
    const headerBits = [];
    if (detectedProvider) headerBits.push(`🏢 Proveedor: ${detectedProvider}${detectedCif ? ` (${detectedCif})` : ''}`);
    if (detectedDate || invoiceNum) {
      headerBits.push(`📅 ${detectedDate ? `Fecha: ${detectedDate}` : `Año: ${detectedYear}`}${invoiceNum ? ` · Nº: ${invoiceNum}` : ''}`);
    }
    if (detectedTotal > 0) {
      headerBits.push(`💶 Importe Total: ${App.formatCurrency(detectedTotal)}`);
    }
    if (headerBits.length) {
      summaryParts.push(headerBits.join(' | '));
    }

    if (itemLines.length) {
      summaryParts.push('\n📦 Conceptos, Cantidades y Precios detectados:\n' + itemLines.join('\n'));
    } else {
      const previewLines = lines.slice(0, 12).map((l) => `• ${l}`);
      summaryParts.push('\n📄 Extracto del documento:\n' + previewLines.join('\n'));
    }

    return {
      provider: detectedProvider,
      year: DOC_YEARS.includes(detectedYear) ? detectedYear : '2025',
      total: detectedTotal,
      summary: summaryParts.join('\n')
    };
  },

  /* ========================================================================
     4. MODAL PARA SUBIR NUEVO DOCUMENTO / FACTURA
     ======================================================================== */
  ensureModalsInDom() {
    if (typeof document === 'undefined' || !document.body) return;
    if (!document.getElementById('doc-upload-modal')) {
      const up = document.createElement('div');
      up.className = 'modal-backdrop';
      up.id = 'doc-upload-modal';
      up.innerHTML = `
        <div class="modal-box" style="max-width:680px;">
          <div class="modal-header">
            <h3 class="modal-title">📤 Subir Factura o Documento (Solo Consulta)</h3>
            <button type="button" class="btn btn-secondary btn-sm" onclick="DocsModule.closeUploadModal()">✕</button>
          </div>
          <form onsubmit="DocsModule.saveUploadedDocument(event)">
            <div class="modal-body" id="doc-upload-modal-body"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" onclick="DocsModule.closeUploadModal()">Cancelar</button>
              <button type="submit" class="btn btn-primary" id="doc-upload-submit-btn">💾 Archivar y Consultar</button>
            </div>
          </form>
        </div>
      `;
      document.body.appendChild(up);
    }
    if (!document.getElementById('doc-viewer-modal')) {
      const vw = document.createElement('div');
      vw.className = 'modal-backdrop';
      vw.id = 'doc-viewer-modal';
      vw.innerHTML = `<div class="doc-viewer-shell" id="doc-viewer-modal-content"></div>`;
      document.body.appendChild(vw);
    }
  },

  openUploadModal() {
    this.ensureModalsInDom();
    this.pendingUpload = {
      file: null,
      processedBlob: null,
      mimeType: '',
      cleanFileName: '',
      extractedSummary: '',
      detectedProvider: '',
      detectedYear: '2025',
      detectedTotal: 0,
      isAnalyzing: false
    };

    const modal = document.getElementById('doc-upload-modal');
    if (!modal) return;
    this.renderUploadModalBody();
    modal.classList.add('open');
  },

  closeUploadModal() {
    const modal = document.getElementById('doc-upload-modal');
    if (modal) modal.classList.remove('open');
  },

  renderUploadModalBody() {
    const body = document.getElementById('doc-upload-modal-body');
    if (!body) return;
    const defaultSector =
      App.filters.sector !== 'ALL' ? App.filters.sector : App.getUserById(App.activeUserId).sector;

    body.innerHTML = `
      ${!App.ghToken
        ? `
        <div style="margin-bottom:12px;padding:10px 14px;border-radius:10px;background:#fef3c7;border:1.5px solid #f59e0b;color:#92400e;font-size:12.5px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            ⚠️ <strong>Falta el PIN en este dispositivo:</strong> Si guardas sin PIN, la factura solo se verá en tu ordenador hasta que actives el PIN.
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="DocsModule.closeUploadModal();App.openAuthModal();">
            🔑 Poner PIN ahora
          </button>
        </div>
      `
        : ''
      }
      <div class="doc-dropzone" onclick="document.getElementById('doc-file-input').click()"
        ondragover="event.preventDefault();this.classList.add('dragover');"
        ondragleave="this.classList.remove('dragover');"
        ondrop="DocsModule.handleFileDrop(event)">
        <input type="file" id="doc-file-input" accept=".pdf,image/*" style="display:none;" onchange="DocsModule.handleFileSelected(event)" />
        <div style="font-size:30px;margin-bottom:4px;">📄📸</div>
        <div style="font-weight:800;font-size:14.5px;color:var(--text-main);" id="doc-selected-file-label">
          Haz clic aquí o arrastra una Factura / Documento (PDF, JPG, PNG)
        </div>
        <div style="font-size:12px;color:var(--text-light);margin-top:3px;">
          Las fotos grandes de móvil se optimizan automáticamente (~250 KB) manteniendo total nitidez al hacer zoom.
        </div>
      </div>

      <div id="doc-upload-analysis-banner" style="display:none;margin-top:10px;padding:10px 12px;border-radius:8px;background:#eff6ff;border:1px solid #93c5fd;color:#1e40af;font-size:12.5px;font-weight:700;">
      </div>

      <div class="form-grid" style="margin-top:14px;">
        <div class="form-group full">
          <label>Título descriptivo para consulta *</label>
          <input type="text" id="doc-up-title" class="form-control" required placeholder="Ej. Factura Jamones y Embutidos Navidad 2024" />
        </div>

        <div class="form-group">
          <label>Año del documento</label>
          <select id="doc-up-year" class="form-control">
            ${DOC_YEARS.map((y) => `<option value="${y}" ${y === '2025' ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Tipo de documento</label>
          <select id="doc-up-type" class="form-control">
            ${DOC_TYPES.map((t) => `<option value="${t}">${t}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Proveedor</label>
          <input type="text" id="doc-up-provider" class="form-control" placeholder="Ej. Ibéricos Selectos S.L., Makro, Bodegas..." />
        </div>

        <div class="form-group">
          <label>Sector relacionado</label>
          <select id="doc-up-sector" class="form-control">
            ${SECTORS.map((s) => `<option value="${s}" ${s === defaultSector ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Importe Total Orientativo (€) <span style="font-weight:400;color:var(--text-light);">(Solo consulta)</span></label>
          <input type="number" step="0.01" id="doc-up-total" class="form-control" value="0" />
        </div>

        <div class="form-group" style="justify-content:flex-end;">
          <button type="button" class="btn btn-secondary" id="doc-up-ocr-btn" onclick="DocsModule.runUploadAutoSummary(true)" style="width:100%;">
            ✨ Extraer Resumen Automático (PDF / OCR)
          </button>
        </div>

        <div class="form-group full">
          <label>📝 Resumen del documento (Cantidades, precios unitarios, necesidades, notas de proveedor)</label>
          <textarea id="doc-up-summary" class="form-control" rows="6" placeholder="Aquí aparecerá el resumen automático de la factura (o escribe las cantidades, precios por unidad y detalles clave para consultar rápidamente)..."></textarea>
        </div>
      </div>
    `;
  },

  handleFileDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) this.processSelectedFile(file);
  },

  handleFileSelected(e) {
    const file = e.target.files && e.target.files[0];
    if (file) this.processSelectedFile(file);
  },

  async processSelectedFile(file) {
    if (file.size > 22 * 1024 * 1024) {
      alert('El archivo supera los 22 MB. Por favor sube un PDF o imagen más ligero para no sobrecargar el repositorio de GitHub.');
      return;
    }

    const label = document.getElementById('doc-selected-file-label');
    const titleInp = document.getElementById('doc-up-title');
    const banner = document.getElementById('doc-upload-analysis-banner');

    if (label) {
      label.innerHTML = `✅ Archivo seleccionado: <strong>${App.escapeHtml(file.name)}</strong> (${this.formatBytes(file.size)})`;
    }
    if (titleInp && !titleInp.value.trim()) {
      titleInp.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    }

    const optimized = await this.optimizeImageIfNeeded(file);
    const ext =
      optimized.mimeType === 'image/jpeg' && !/\.jpe?g$/i.test(file.name)
        ? '.jpg'
        : '';
    this.pendingUpload.file = file;
    this.pendingUpload.processedBlob = optimized.blob;
    this.pendingUpload.mimeType = optimized.mimeType || file.type || 'application/pdf';
    this.pendingUpload.cleanFileName = this.sanitizeFileName(file.name + ext);

    if (label && optimized.blob.size !== file.size) {
      label.innerHTML = `✅ <strong>${App.escapeHtml(file.name)}</strong> · Optimizado de ${this.formatBytes(file.size)} a <strong>${this.formatBytes(optimized.blob.size)}</strong>`;
    }

    // Si es PDF digital, extraer resumen automáticamente al instante
    if (this.pendingUpload.mimeType === 'application/pdf' || /\.pdf$/i.test(file.name)) {
      await this.runUploadAutoSummary(false);
    } else if (banner) {
      banner.style.display = 'block';
      banner.innerHTML = `💡 Imagen lista. Pulsa <strong>"✨ Extraer Resumen Automático (PDF / OCR)"</strong> si quieres leer automáticamente los precios y cantidades de la foto, o escríbelos abajo.`;
    }
  },

  async runUploadAutoSummary(forceOcr = false) {
    const blob = this.pendingUpload.processedBlob;
    if (!blob) {
      alert('Primero selecciona un archivo PDF o imagen de factura.');
      return;
    }

    const banner = document.getElementById('doc-upload-analysis-banner');
    const summaryEl = document.getElementById('doc-up-summary');
    const provEl = document.getElementById('doc-up-provider');
    const yearEl = document.getElementById('doc-up-year');
    const totalEl = document.getElementById('doc-up-total');

    if (banner) {
      banner.style.display = 'block';
      banner.innerHTML = '⏳ Analizando documento y extrayendo cantidades, precios y proveedor...';
    }

    try {
      let rawText = '';
      const isPdf =
        this.pendingUpload.mimeType === 'application/pdf' ||
        /\.pdf$/i.test(this.pendingUpload.cleanFileName);

      if (isPdf) {
        const pdfData = await this.extractTextFromPdfBlob(blob);
        rawText = pdfData.text;

        // Si el PDF es escaneado (sin capa de texto) y el usuario pidió OCR explícito, renderizar pág 1 y pasar OCR
        if ((!rawText || rawText.trim().length < 20) && forceOcr) {
          if (banner) banner.innerHTML = '⏳ PDF escaneado detectado: ejecutando lectura óptica (OCR)...';
          const pdfjsLib = await this.ensurePdfJs();
          const pdf = await pdfjsLib.getDocument({ data: await blob.arrayBuffer() }).promise;
          const page = await pdf.getPage(1);
          const vp = page.getViewport({ scale: 2.0 });
          const tmpCanvas = document.createElement('canvas');
          tmpCanvas.width = vp.width;
          tmpCanvas.height = vp.height;
          await page.render({ canvasContext: tmpCanvas.getContext('2d'), viewport: vp }).promise;
          rawText = await this.extractTextWithOcr(tmpCanvas, (msg) => {
            if (banner) banner.innerHTML = msg;
          });
        } else if (!rawText || rawText.trim().length < 20) {
          if (banner) {
            banner.innerHTML = 'ℹ️ Este PDF es una imagen escaneada. Pulsa <strong>"✨ Extraer Resumen Automático (PDF / OCR)"</strong> para leerlo con reconocimiento óptico.';
          }
          return;
        }
      } else {
        rawText = await this.extractTextWithOcr(blob, (msg) => {
          if (banner) banner.innerHTML = msg;
        });
      }

      const parsed = this.analyzeInvoiceText(rawText, this.pendingUpload.cleanFileName);
      if (summaryEl) summaryEl.value = parsed.summary;
      if (provEl && !provEl.value.trim() && parsed.provider) provEl.value = parsed.provider;
      if (yearEl && parsed.year) yearEl.value = parsed.year;
      if (totalEl && (!Number(totalEl.value) || Number(totalEl.value) === 0) && parsed.total > 0) {
        totalEl.value = parsed.total;
      }

      if (banner) {
        banner.innerHTML = '✅ Resumen extraído correctamente. Puedes revisarlo o ajustar cualquier dato antes de guardar.';
      }
    } catch (err) {
      console.warn('Error en auto-resumen:', err);
      if (banner) {
        banner.innerHTML = `⚠️ No se pudo completar la lectura automática (${App.escapeHtml(err.message)}). Puedes anotar el resumen manualmente.`;
      }
    }
  },

  async saveUploadedDocument(e) {
    e.preventDefault();
    if (!this.pendingUpload.processedBlob) {
      alert('Selecciona primero el archivo PDF o imagen que deseas subir.');
      return;
    }

    const saveBtn = document.getElementById('doc-upload-submit-btn');
    const prevText = saveBtn ? saveBtn.innerHTML : '';
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '⏳ Subiendo documento...';
    }

    try {
      const docId = `doc_${Date.now()}`;
      const repoFileName = `${docId}_${this.pendingUpload.cleanFileName}`;
      const repoPath = `docs/${repoFileName}`;
      const blob = this.pendingUpload.processedBlob;
      const activeUser = App.getUserById(App.activeUserId);

      // 1. Guardar copia instantánea en IndexedDB local
      await this.saveBlobToIdb(docId, blob, this.pendingUpload.mimeType, repoFileName);

      // 2. Si hay token de GitHub activo, subir archivo binario independiente a `docs/`
      let uploadedRemote = false;
      if (App.ghToken) {
        const upRes = await this.uploadBinaryToGitHub(
          repoPath,
          blob,
          `[${activeUser.name}] Subir documento consulta: ${repoFileName}`
        );
        uploadedRemote = upRes.uploaded;
      }

      const docMeta = {
        id: docId,
        title: (document.getElementById('doc-up-title').value || '').trim() || repoFileName,
        year: document.getElementById('doc-up-year').value || '2025',
        docType: document.getElementById('doc-up-type').value || 'Factura',
        providerName: (document.getElementById('doc-up-provider').value || '').trim(),
        sector: document.getElementById('doc-up-sector').value || 'Organización',
        referenceTotal: Number(document.getElementById('doc-up-total').value) || 0,
        summary: (document.getElementById('doc-up-summary').value || '').trim(),
        fileName: repoFileName,
        repoPath: uploadedRemote ? repoPath : '',
        mimeType: this.pendingUpload.mimeType,
        fileSize: blob.size,
        responsibleId: App.activeUserId,
        uploadedBy: activeUser.name,
        updatedAt: new Date().toISOString()
      };

      App.db.documents = App.db.documents || [];
      App.db.documents.unshift(docMeta);

      await App.commitChange(`Añadido documento de consulta: ${docMeta.title}`);
      this.closeUploadModal();
      this.openViewer(docId);
    } catch (err) {
      alert('Error al guardar el documento: ' + err.message);
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = prevText;
      }
    }
  },

  /**
   * Si un compañero (ej. Leli) subió facturas cuando le faltaba poner el PIN (`!doc.repoPath`),
   * en cuanto introduzca el PIN este método sube automáticamente todos sus PDFs/fotos guardados
   * en IndexedDB a `docs/` en GitHub sin tener que volver a seleccionarlos uno por uno.
   */
  async syncPendingLocalBlobs() {
    if (!App.ghToken || !App.db || !Array.isArray(App.db.documents)) return false;
    if (this._isSyncingBlobs) return false;

    const missingRemote = App.db.documents.filter((d) => d && !d.repoPath);
    if (missingRemote.length === 0) return false;

    this._isSyncingBlobs = true;
    let uploadedCount = 0;

    try {
      for (let i = 0; i < missingRemote.length; i++) {
        const doc = missingRemote[i];
        const localBlob = await this.getBlobFromIdb(doc.id);
        if (!localBlob) continue; // El archivo original está en el navegador del compañero que lo subió

        const safeName =
          doc.fileName || `${doc.id}_${this.sanitizeFileName(doc.title || 'documento.pdf')}`;
        const repoPath = `docs/${safeName}`;

        App.setSyncIndicator(
          'syncing',
          `Subiendo PDFs (${uploadedCount + 1}/${missingRemote.length})...`
        );

        const upRes = await this.uploadBinaryToGitHub(
          repoPath,
          localBlob,
          `[${doc.uploadedBy || 'Equipo'}] Sincronizar documento pendiente: ${safeName}`
        );

        if (upRes && upRes.uploaded) {
          doc.fileName = safeName;
          doc.repoPath = repoPath;
          doc.updatedAt = new Date().toISOString();
          uploadedCount++;
        }
      }
    } catch (err) {
      console.warn('Error subiendo documentos locales pendientes:', err);
    } finally {
      this._isSyncingBlobs = false;
    }

    if (uploadedCount > 0) {
      App.db.meta.lastUpdated = new Date().toISOString();
      App.db.meta.version = (App.db.meta.version || 1) + 1;
      App.hasPendingSync = true;
      App.saveToLocalCache();
      App.render();
      return true;
    }
    return false;
  },

  async deleteDocument(docId) {
    const doc = (App.db.documents || []).find((d) => d.id === docId);
    if (!doc) return;
    if (!confirm(`¿Seguro que deseas eliminar del archivo el documento "${doc.title}"?`)) return;

    await this.deleteBlobFromIdb(docId);
    if (doc.repoPath && App.ghToken) {
      await this.deleteBinaryFromGitHub(doc.repoPath, doc.title);
    }

    App.db.deletedIds = App.db.deletedIds || [];
    if (!App.db.deletedIds.includes(docId)) {
      App.db.deletedIds.push(docId);
    }
    App.db.documents = (App.db.documents || []).filter((d) => d.id !== docId);

    if (this.viewer.isOpen && this.viewer.docId === docId) {
      this.closeViewer();
    }
    await App.commitChange(`Eliminado documento: ${doc.title}`);
  },

  /* ========================================================================
     5. VISTA PRINCIPAL DE CONSULTA DE DOCUMENTOS Y FACTURAS (`data-view="docs"`)
     ======================================================================== */
  getFilteredDocuments() {
    const list = (App.db && App.db.documents) || [];
    const q = (App.filters.search || '').toLowerCase().trim();

    return list.filter((doc) => {
      if (App.filters.sector !== 'ALL' && doc.sector !== App.filters.sector) return false;
      const targetUser = App.filters.user === 'MINE' ? App.activeUserId : App.filters.user;
      if (targetUser !== 'ALL' && doc.responsibleId !== targetUser) return false;

      if (this.docFilters.year !== 'ALL' && doc.year !== this.docFilters.year) return false;
      if (this.docFilters.docType !== 'ALL' && doc.docType !== this.docFilters.docType) return false;

      if (q) {
        const hay = `${doc.title} ${doc.providerName || ''} ${doc.year || ''} ${doc.docType || ''} ${doc.summary || ''} ${doc.sector || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },

  setDocSubfilter(key, val) {
    this.docFilters[key] = val;
    App.render();
  },

  setDocsSubView(subView) {
    this.docsSubView = subView === 'items' ? 'items' : 'docs';
    App.render();
  },

  setItemFilter(key, val) {
    this.docFilters[key] = val;
    App.render();
  },

  classifyItemCategory(conceptText = '') {
    const t = String(conceptText || '').toLowerCase();
    if (
      /\b(vino|champan|champán|cava|espumoso|cerveza|sidra|ron|ginebra|whisky|whiskey|licor|pacharan|pacharán|aperitivo|aperol|tinto verano|refresco|coca ?cola|fanta|nestea|aquarius|tonica|tónica|agua|leche|bebida de soja|zumo|zumos|cafe|café|infusion|infusión)\b/.test(
        t
      )
    ) {
      return 'Bebida';
    }
    if (
      /\b(copa|copas|vaso|vasos|servilleta|servilletas|bolsa|bolsas|brocheta|brochetas|pincho|pinchos|barquilla|barquillas|pajita|pajitas|olla|mantel|manteles|bandeja|bandejas|plato|platos|cuenco|cuencos|pinza|pinzas|cono papel|abrebotellas|cuchara|tenedor|cuchillo|menaje|cubierto)\b/.test(
        t
      )
    ) {
      return 'Utensilios';
    }
    if (
      /\b(violtero|centro mesa|centro de mesa|descuento|compra más paga menos|flores|decoracion|decoración|guirnalda|photocall)\b/.test(
        t
      )
    ) {
      return 'Otros';
    }
    return 'Comida';
  },

  parseSummaryLineItems(doc) {
    const lines = String((doc && doc.summary) || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith('•'));

    const items = [];
    for (const raw of lines) {
      const clean = raw.replace(/^•\s*/, '').trim();
      if (!clean || clean.length < 4) continue;
      if (/^(suma anterior|total|subtotal|base imp|vencimiento|forma de pago|reg\.|entidad:|oficina)/i.test(clean)) {
        continue;
      }
      if (!/[a-zA-Z]{3,}/.test(clean)) continue;
      items.push({
        category: this.classifyItemCategory(clean),
        concept: clean,
        qty: null,
        unit: '',
        unitPrice: null,
        totalBase: null
      });
    }
    return items;
  },

  getAllCategorizedItems() {
    const allDocs = (App.db && App.db.documents) || [];
    const result = [];

    for (const doc of allDocs) {
      if (!doc) continue;
      const preset = HISTORICAL_INVOICE_ITEMS_2025[doc.id];
      const sourceItems = preset ? preset.items : this.parseSummaryLineItems(doc);
      const invoiceLabel = (preset && preset.invoiceLabel) || doc.title;
      const provider = (preset && preset.provider) || doc.providerName || 'Proveedor';
      const date = (preset && preset.date) || doc.year || '2025';

      for (const it of sourceItems) {
        result.push({
          docId: doc.id,
          invoiceLabel,
          provider,
          date,
          category: it.category || this.classifyItemCategory(it.concept),
          concept: it.concept,
          qty: it.qty,
          unit: it.unit || '',
          unitPrice: it.unitPrice,
          totalBase: it.totalBase
        });
      }
    }

    return result;
  },

  getFilteredCategorizedItems() {
    const allItems = this.getAllCategorizedItems();
    const cat = this.docFilters.itemCategory || 'ALL';
    const docId = this.docFilters.itemDocId || 'ALL';
    const q = (this.docFilters.itemSearch || '').toLowerCase().trim();

    return allItems.filter((it) => {
      if (cat !== 'ALL' && it.category !== cat) return false;
      if (docId !== 'ALL' && it.docId !== docId) return false;
      if (q) {
        const hay = `${it.concept} ${it.invoiceLabel} ${it.provider} ${it.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },

  formatShortDate(dateStr = '') {
    const m = String(dateStr).match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);
    if (!m) return String(dateStr || '').trim();
    return `${m[1].padStart(2, '0')}/${m[2].padStart(2, '0')}`;
  },

  normalizeConceptForGroup(concept = '') {
    return String(concept || '')
      .replace(/\s*\((?:Albar[aá]n|L[ií]nea|P[aá]g\.?)\s*[^)]*\)/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
  },

  extractDateFromItem(it) {
    const m = String(it.concept || '').match(/Albar[aá]n\s+(\d{1,2}\/\d{1,2})/i);
    if (m) return m[1];
    return this.formatShortDate(it.date);
  },

  getDisplayItems() {
    const filtered = this.getFilteredCategorizedItems();
    if (!this.docFilters.groupSameItems) {
      return filtered.map((it) => ({
        ...it,
        shortProvider: this.formatShortProvider(it.provider, it.invoiceLabel),
        datesText: this.extractDateFromItem(it)
      }));
    }

    const groups = new Map();
    for (const it of filtered) {
      const cleanName = this.normalizeConceptForGroup(it.concept);
      const key = `${it.category}::${cleanName.toLowerCase()}::${(it.unit || '').toLowerCase()}`;
      const shortProv = this.formatShortProvider(it.provider, it.invoiceLabel);
      const shortDate = this.extractDateFromItem(it);

      if (!groups.has(key)) {
        groups.set(key, {
          ...it,
          concept: cleanName,
          qty: it.qty != null ? Number(it.qty) : null,
          totalBase: it.totalBase != null ? Number(it.totalBase) : null,
          providersSet: new Set([shortProv]),
          datesSet: new Set(shortDate ? [shortDate] : []),
          docIds: [it.docId]
        });
      } else {
        const g = groups.get(key);
        if (it.qty != null) {
          g.qty = (g.qty || 0) + Number(it.qty);
        }
        if (it.totalBase != null) {
          g.totalBase = (g.totalBase || 0) + Number(it.totalBase);
        }
        if (g.qty && g.totalBase != null && g.qty > 0) {
          g.unitPrice = g.totalBase / g.qty;
        }
        if (shortProv) g.providersSet.add(shortProv);
        if (shortDate) g.datesSet.add(shortDate);
        if (it.docId && !g.docIds.includes(it.docId)) g.docIds.push(it.docId);
      }
    }

    return Array.from(groups.values()).map((g) => ({
      ...g,
      shortProvider: Array.from(g.providersSet).join(', '),
      datesText: Array.from(g.datesSet).sort().join(', ')
    }));
  },

  exportItemsCsv() {
    const items = this.getDisplayItems();
    const showDates = !!this.docFilters.showItemDates;
    const headers = ['Categoría', 'Artículo / Producto', 'Cantidad', 'Unidad', 'Precio Unit. (€)', 'Importe Base (€)', 'Supermercado / Proveedor'];
    if (showDates) headers.push('Fechas de Compra');
    const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const rows = items.map((it) => {
      const row = [
        it.category,
        it.concept,
        it.qty != null ? String(Number(it.qty.toFixed ? it.qty.toFixed(3) : it.qty)).replace('.', ',') : '',
        it.unit || '',
        it.unitPrice != null ? Number(it.unitPrice).toFixed(2).replace('.', ',') : '',
        it.totalBase != null ? Number(it.totalBase).toFixed(2).replace('.', ',') : '',
        it.shortProvider || this.formatShortProvider(it.provider, it.invoiceLabel)
      ];
      if (showDates) row.push(it.datesText || '');
      return row;
    });
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(esc).join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `navidad2026_articulos_${(this.docFilters.itemCategory || 'todos').toLowerCase()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  formatShortProvider(provider = '', invoiceLabel = '') {
    const raw = `${provider} ${invoiceLabel}`.toLowerCase();
    if (raw.includes('kiki')) return 'Supermercados Kiki';
    if (raw.includes('makro')) return 'Makro';
    if (raw.includes('yelow') || raw.includes('yellow')) return 'Yellow Cash';
    if (raw.includes('plata granada')) return 'Plata Granada';
    if (raw.includes('corte gourmet') || raw.includes('soler')) return 'Al Corte Gourmet';
    if (raw.includes('pilsa')) return 'Pilsa Hostelería';
    if (raw.includes('armiflor') || raw.includes('teresa')) return 'Armiflor';
    if (raw.includes('salvador') || raw.includes('alicia casas')) return 'Panadería Salvador';
    return String(provider || invoiceLabel || 'Proveedor')
      .replace(/\b(S\.L\.U|S\.L\.|S\.A\.|SL|SA)\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 24);
  },

  buildItemsPrintHtml() {
    const items = this.getDisplayItems();
    const curCat = this.docFilters.itemCategory || 'ALL';
    const docId = this.docFilters.itemDocId || 'ALL';
    const q = (this.docFilters.itemSearch || '').trim();
    const showDates = !!this.docFilters.showItemDates;
    const allDocs = (App.db && App.db.documents) || [];
    const selectedDoc = docId !== 'ALL' ? allDocs.find((d) => d.id === docId) : null;

    const totalImporte = items.reduce((acc, i) => acc + (Number(i.totalBase) || 0), 0);
    const totalQty = items.reduce((acc, i) => acc + (Number(i.qty) > 0 ? Number(i.qty) : 0), 0);

    const catLabel = curCat === 'ALL' ? 'Todas (Bebida, Utensilios, Comida, Otros)' : curCat;
    const filterParts = [`Categoría: ${catLabel}`];
    if (this.docFilters.groupSameItems) filterParts.push('Vista: Agrupada (1 línea/artículo)');
    if (selectedDoc) filterParts.push(`Factura: ${selectedDoc.title}`);
    if (q) filterParts.push(`Búsqueda: "${q}"`);

    const showCatCol = curCat === 'ALL';
    const nowStr = new Date().toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
    const activeUser = App.getUserById(App.activeUserId);

    return `
      <div class="print-header">
        <div>
          <div class="print-title">FIESTA EMPRESARIAL DE NAVIDAD 2026 · 18 DICIEMBRE</div>
          <div class="print-subtitle">LISTADO DE ARTÍCULOS DE FACTURAS · ${App.escapeHtml(catLabel.toUpperCase())}</div>
        </div>
        <div class="print-meta">
          <div>Impreso por: <strong>${App.escapeHtml(activeUser.name)} (${App.escapeHtml(activeUser.sector)})</strong></div>
          <div>Fecha: ${nowStr}</div>
        </div>
      </div>
      <div class="print-filter-banner">
        <strong>FILTROS ACTIVOS EN ESTA HOJA:</strong> ${App.escapeHtml(filterParts.join('  |  '))}
      </div>
      <div class="print-summary-strip">
        <span>Total Líneas: ${items.length}</span>
        <span>Cant. Sumada: ${totalQty % 1 === 0 ? totalQty : totalQty.toFixed(2)}</span>
        <span>Base Imponible Total: ${App.formatCurrency(totalImporte)}</span>
      </div>
      <table class="print-table" style="font-size:7.6pt;">
        <thead>
          <tr>
            <th style="width:18px;padding:3px 4px;">OK</th>
            ${showCatCol ? '<th style="padding:3px 4px;">Cat.</th>' : ''}
            <th style="padding:3px 4px;">Artículo / Producto</th>
            <th style="padding:3px 4px;">Cant.</th>
            <th style="padding:3px 4px;">P. Unit</th>
            <th style="padding:3px 4px;">Importe</th>
            <th style="padding:3px 4px;">Supermercado${showDates ? ' · Fechas' : ''}</th>
          </tr>
        </thead>
        <tbody>
          ${items
        .map(
          (it) => `
            <tr>
              <td style="padding:2.5px 4px;"><span class="print-check-box"></span></td>
              ${showCatCol ? `<td style="padding:2.5px 4px;white-space:nowrap;">${App.escapeHtml(it.category)}</td>` : ''}
              <td style="padding:2.5px 4px;${curCat !== 'ALL' ? 'white-space:nowrap;' : ''}"><strong>${App.escapeHtml(it.concept)}</strong></td>
              <td style="padding:2.5px 4px;white-space:nowrap;">${it.qty != null ? `${Number(it.qty.toFixed ? it.qty.toFixed(3) : it.qty)} ${App.escapeHtml(it.unit)}` : '—'}</td>
              <td style="padding:2.5px 4px;white-space:nowrap;text-align:right;">${it.unitPrice != null ? App.formatCurrency(it.unitPrice) : '—'}</td>
              <td style="padding:2.5px 4px;white-space:nowrap;text-align:right;"><strong>${it.totalBase != null ? App.formatCurrency(it.totalBase) : '—'}</strong></td>
              <td style="padding:2.5px 4px;white-space:nowrap;">${App.escapeHtml(it.shortProvider)}${showDates && it.datesText ? ` <span style="color:#444;">(${App.escapeHtml(it.datesText)})</span>` : ''}</td>
            </tr>
          `
        )
        .join('')}
        </tbody>
      </table>
      <div class="print-footer">
        <span>Fiesta Empresarial de Navidad · 18 de Diciembre de 2026 (Instalaciones Propias)</span>
        <span>Listado de Facturas Adjuntas · Control de Equipo (TeTe · Bea · Leli · Jose)</span>
      </div>
    `;
  },

  printItemsCatalog() {
    const printEl = document.getElementById('print-document');
    if (printEl) {
      printEl.innerHTML = this.buildItemsPrintHtml();
    }
    window.print();
  },

  renderItemsCatalogHtml(isEmbeddedMobile = false) {
    const allItems = this.getAllCategorizedItems();
    const filtered = this.getDisplayItems();
    const allDocs = (App.db && App.db.documents) || [];
    const isGrouped = !!this.docFilters.groupSameItems;
    const showDates = !!this.docFilters.showItemDates;

    const counts = {
      ALL: allItems.length,
      Bebida: allItems.filter((i) => i.category === 'Bebida').length,
      Utensilios: allItems.filter((i) => i.category === 'Utensilios').length,
      Comida: allItems.filter((i) => i.category === 'Comida').length,
      Otros: allItems.filter((i) => i.category === 'Otros').length
    };

    const totalImporte = filtered.reduce((acc, i) => acc + (Number(i.totalBase) || 0), 0);
    const totalQty = filtered.reduce((acc, i) => acc + (Number(i.qty) > 0 ? Number(i.qty) : 0), 0);

    const catBadge = (cat) => {
      const styles = {
        Bebida: 'background:#dbeafe;color:#1e40af;border:1px solid #93c5fd;',
        Utensilios: 'background:#f3e8ff;color:#6b21a8;border:1px solid #d8b4fe;',
        Comida: 'background:#dcfce7;color:#166534;border:1px solid #86efac;',
        Otros: 'background:#fef3c7;color:#92400e;border:1px solid #fcd34d;'
      };
      const icons = { Bebida: '🥤', Utensilios: '🥄', Comida: '🍽️', Otros: '📦' };
      return `<span class="badge" style="${styles[cat] || ''}">${icons[cat] || '📌'} ${cat}</span>`;
    };

    const curCat = this.docFilters.itemCategory || 'ALL';

    return `
      <div class="panel-card" style="margin-bottom:14px;padding:14px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <div style="font-weight:900;font-size:15.5px;color:var(--text-main);">
              🧾 Desglose de Compras por Categoría (${filtered.length} líneas)
            </div>
            <div style="font-size:12px;color:var(--text-muted);">
              Lectura completa de las facturas adjuntas · Filtra al instante por Bebida, Utensilios, Comida u Otros.
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="badge" style="background:var(--bg-subtle);color:var(--text-main);border:1px solid var(--border-strong);padding:6px 10px;font-size:12px;">
              📦 Cant. sumada: <strong>${totalQty % 1 === 0 ? totalQty : totalQty.toFixed(2)}</strong>
            </span>
            <span class="badge" style="background:#dcfce7;color:#166534;border:1px solid #86efac;padding:6px 10px;font-size:12px;">
              💶 Base Imponible: <strong>${App.formatCurrency(totalImporte)}</strong>
            </span>
            ${!isEmbeddedMobile
        ? `<button type="button" class="btn btn-secondary btn-sm" onclick="DocsModule.exportItemsCsv()">
                📊 Exportar Listado CSV
              </button>
              <button type="button" class="btn btn-primary btn-sm" onclick="DocsModule.printItemsCatalog()">
                🖨️ Imprimir Lista
              </button>`
        : ''
      }
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
          <button type="button" class="pill-btn ${curCat === 'ALL' ? 'active' : ''}" onclick="DocsModule.setItemFilter('itemCategory', 'ALL')">
            Todos (${counts.ALL})
          </button>
          <button type="button" class="pill-btn ${curCat === 'Bebida' ? 'active' : ''}" style="${curCat === 'Bebida' ? 'background:#2563eb;border-color:#2563eb;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('itemCategory', 'Bebida')">
            🥤 Bebida (${counts.Bebida})
          </button>
          <button type="button" class="pill-btn ${curCat === 'Utensilios' ? 'active' : ''}" style="${curCat === 'Utensilios' ? 'background:#7e22ce;border-color:#7e22ce;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('itemCategory', 'Utensilios')">
            🥄 Utensilios (${counts.Utensilios})
          </button>
          <button type="button" class="pill-btn ${curCat === 'Comida' ? 'active' : ''}" style="${curCat === 'Comida' ? 'background:#15803d;border-color:#15803d;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('itemCategory', 'Comida')">
            🍽️ Comida (${counts.Comida})
          </button>
          <button type="button" class="pill-btn ${curCat === 'Otros' ? 'active' : ''}" style="${curCat === 'Otros' ? 'background:#b45309;border-color:#b45309;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('itemCategory', 'Otros')">
            📦 Otros (${counts.Otros})
          </button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input
            type="search"
            class="search-input"
            style="flex:1;min-width:200px;"
            placeholder="🔍 Buscar bebida, vino, cerveza, copa, queso..."
            value="${App.escapeHtml(this.docFilters.itemSearch || '')}"
            oninput="DocsModule.setItemFilter('itemSearch', this.value)"
          />
          <select class="select-filter" onchange="DocsModule.setItemFilter('itemDocId', this.value)">
            <option value="ALL" ${this.docFilters.itemDocId === 'ALL' ? 'selected' : ''}>📄 Todas las Facturas (${allDocs.length})</option>
            ${allDocs.map((d) => `<option value="${d.id}" ${this.docFilters.itemDocId === d.id ? 'selected' : ''}>${App.escapeHtml(d.title)}</option>`).join('')}
          </select>
          <button type="button" class="pill-btn ${isGrouped ? 'active' : ''}" style="${isGrouped ? 'background:#0f172a;border-color:#0f172a;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('groupSameItems', !DocsModule.docFilters.groupSameItems)" title="Sumar los mismos productos en una sola línea">
            ${isGrouped ? '🔗 Agrupado (1 línea)' : '📄 Sin agrupar'}
          </button>
          <button type="button" class="pill-btn ${showDates ? 'active' : ''}" style="${showDates ? 'background:#2563eb;border-color:#2563eb;color:#fff;' : ''}" onclick="DocsModule.setItemFilter('showItemDates', !DocsModule.docFilters.showItemDates)" title="Mostrar u ocultar en la misma línea las fechas de compra">
            📅 ${showDates ? 'Con fechas' : 'Sin fechas'}
          </button>
        </div>
      </div>

      ${filtered.length === 0
        ? `
        <div class="panel-card" style="padding:32px 20px;text-align:center;">
          <div style="font-weight:800;font-size:15px;">No hay artículos que coincidan con ese filtro</div>
        </div>
      `
        : isEmbeddedMobile
          ? `
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${filtered
            .map(
              (it) => `
            <div class="panel-card" style="padding:11px 13px;margin-bottom:0;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="font-weight:800;font-size:14px;color:var(--text-main);line-height:1.3;">
                  ${App.escapeHtml(it.concept)}
                </div>
                <span style="white-space:nowrap;font-weight:900;color:var(--brand-primary);font-size:14px;">
                  ${it.totalBase != null ? App.formatCurrency(it.totalBase) : '—'}
                </span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-top:6px;font-size:12px;color:var(--text-muted);">
                <div>
                  ${curCat === 'ALL' ? `${catBadge(it.category)} · ` : ''}
                  <strong>${it.qty != null ? `${Number(it.qty.toFixed ? it.qty.toFixed(3) : it.qty)} ${App.escapeHtml(it.unit)}` : '—'}</strong>
                  ${it.unitPrice != null ? ` · ${App.formatCurrency(it.unitPrice)}/u` : ''}
                </div>
                <div>
                  <strong>${App.escapeHtml(it.shortProvider)}</strong>${showDates && it.datesText ? ` (${App.escapeHtml(it.datesText)})` : ''}
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `
          : `
        <div class="panel-card">
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Categoría</th>
                  <th>Artículo / Producto</th>
                  <th>Cantidad</th>
                  <th>P. Unit (Base)</th>
                  <th>Importe (Base)</th>
                  <th>Supermercado${showDates ? ' · Fechas' : ''}</th>
                  <th>Ver PDF</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
          .map(
            (it) => `
                  <tr>
                    <td>${catBadge(it.category)}</td>
                    <td style="font-weight:700;color:var(--text-main);">${App.escapeHtml(it.concept)}</td>
                    <td style="white-space:nowrap;font-weight:800;">
                      ${it.qty != null ? `${Number(it.qty.toFixed ? it.qty.toFixed(3) : it.qty)} ${App.escapeHtml(it.unit)}` : '—'}
                    </td>
                    <td style="white-space:nowrap;">${it.unitPrice != null ? App.formatCurrency(it.unitPrice) : '—'}</td>
                    <td style="white-space:nowrap;font-weight:800;color:var(--brand-primary);">
                      ${it.totalBase != null ? App.formatCurrency(it.totalBase) : '—'}
                    </td>
                    <td style="white-space:nowrap;font-size:12.5px;">
                      <strong>${App.escapeHtml(it.shortProvider)}</strong>${showDates && it.datesText ? ` <span style="color:var(--text-muted);">(${App.escapeHtml(it.datesText)})</span>` : ''}
                    </td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm" onclick="DocsModule.openViewer('${it.docId}')">
                        🔍 PDF
                      </button>
                    </td>
                  </tr>
                `
          )
          .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `
      }
    `;
  },

  renderSubfiltersHtml() {
    return `
      <span class="filter-label">Año:</span>
      <select class="select-filter" onchange="DocsModule.setDocSubfilter('year', this.value)">
        <option value="ALL" ${this.docFilters.year === 'ALL' ? 'selected' : ''}>Todos los Años</option>
        ${DOC_YEARS.map((y) => `<option value="${y}" ${this.docFilters.year === y ? 'selected' : ''}>📅 ${y}</option>`).join('')}
      </select>
      <select class="select-filter" onchange="DocsModule.setDocSubfilter('docType', this.value)">
        <option value="ALL" ${this.docFilters.docType === 'ALL' ? 'selected' : ''}>Todos los Tipos</option>
        ${DOC_TYPES.map((t) => `<option value="${t}" ${this.docFilters.docType === t ? 'selected' : ''}>${t}</option>`).join('')}
      </select>
    `;
  },

  renderDocsView(isEmbeddedMobile = false) {
    const docs = this.getFilteredDocuments();
    const allDocs = (App.db && App.db.documents) || [];
    const unsyncedDocs = allDocs.filter((d) => d && !d.repoPath);
    const totalSizeBytes = allDocs.reduce((acc, d) => acc + (Number(d.fileSize) || 0), 0);
    const repoPct = Math.min(100, (totalSizeBytes / (1024 * 1024 * 1024)) * 100);

    return `
      ${!App.ghToken
        ? `
        <div class="panel-card" style="margin-bottom:14px;padding:14px 18px;background:#fffbeb;border:2px solid #f59e0b;color:#78350f;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-weight:900;font-size:14.5px;color:#92400e;">
                ${unsyncedDocs.length > 0
          ? `⚠️ Tienes ${unsyncedDocs.length} documento(s) guardados SOLO en este ordenador (Falta el PIN)`
          : '🔑 Falta activar el PIN del equipo en este dispositivo'
        }
              </div>
              <div style="font-size:12.5px;color:#78350f;margin-top:2px;">
                ${unsyncedDocs.length > 0
          ? 'Los demás compañeros ven 0 documentos hasta que introduzcas el PIN. Al ponerlo se subirán solos sin volver a cargarlos.'
          : 'Introduce el PIN una sola vez para que las facturas que subas se compartan automáticamente con todo el equipo.'
        }
              </div>
            </div>
            <button type="button" class="btn btn-primary" onclick="App.openAuthModal()">
              🔑 Introducir PIN y Sincronizar Ahora
            </button>
          </div>
        </div>
      `
        : unsyncedDocs.length > 0
          ? `
        <div class="panel-card" style="margin-bottom:14px;padding:12px 16px;background:#eff6ff;border:1.5px solid #60a5fa;color:#1e3a8a;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div style="font-size:12.5px;font-weight:700;">
              ☁️ Hay <strong>${unsyncedDocs.length}</strong> factura(s) con el PDF pendiente de subir desde el ordenador donde se cargaron. Si las subiste tú en este PC, pulsa sincronizar:
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="App.syncNow(true)">
              ☁️ Subir PDFs Pendientes Ahora
            </button>
          </div>
        </div>
      `
          : ''
      }
      <!-- Banner Informativo y Buscador Rápido (Especialmente útil en Móvil / Tablet) -->
      <div class="panel-card" style="margin-bottom:16px;padding:14px 18px;border-left:5px solid #2563eb;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-weight:800;font-size:15px;color:var(--text-main);">
              📂 Archivo de Facturas y Documentos (Solo Consulta)
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              Consulta cantidades, precios y proveedores de otros años con resumen y visor interactivo.
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${!isEmbeddedMobile
        ? `<div style="font-size:12px;padding:6px 10px;border-radius:8px;background:var(--bg-subtle);border:1px solid var(--border-color);">
              ☁️ GitHub: <strong>${this.formatBytes(totalSizeBytes)}</strong> / 1 GB (${repoPct.toFixed(2)}%) · <strong>${allDocs.length}</strong> docs
            </div>`
        : ''
      }
            <button class="btn btn-primary" onclick="DocsModule.openUploadModal()">
              📤 Subir Factura / Foto
            </button>
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-color);">
          <button type="button" class="pill-btn ${this.docsSubView !== 'items' ? 'active' : ''}" onclick="DocsModule.setDocsSubView('docs')">
            📂 Facturas Adjuntas (${allDocs.length})
          </button>
          <button type="button" class="pill-btn ${this.docsSubView === 'items' ? 'active' : ''}" style="${this.docsSubView === 'items' ? 'background:#2563eb;border-color:#2563eb;color:#fff;' : ''}" onclick="DocsModule.setDocsSubView('items')">
            🥤 Listado de Artículos (Bebida · Utensilios · Comida · Otros)
          </button>
        </div>

        ${isEmbeddedMobile && this.docsSubView !== 'items'
        ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;padding-top:10px;border-top:1px solid var(--border-color);">
            <input
              type="search"
              class="search-input"
              style="flex:1;min-width:190px;"
              placeholder="🔍 Buscar producto, proveedor o nota..."
              value="${App.escapeHtml(App.filters.search || '')}"
              oninput="App.setFilter('search', this.value)"
            />
            <select class="select-filter" onchange="DocsModule.setDocSubfilter('year', this.value)">
              <option value="ALL" ${this.docFilters.year === 'ALL' ? 'selected' : ''}>📅 Todos los Años</option>
              ${DOC_YEARS.map((y) => `<option value="${y}" ${this.docFilters.year === y ? 'selected' : ''}>📅 ${y}</option>`).join('')}
            </select>
          </div>
        `
        : ''
      }
      </div>

      ${this.docsSubView === 'items'
        ? this.renderItemsCatalogHtml(isEmbeddedMobile)
        : docs.length === 0
        ? `
        <div class="panel-card" style="padding:40px 20px;text-align:center;">
          <div style="font-size:42px;margin-bottom:8px;">🧾</div>
          <div style="font-weight:800;font-size:16px;color:var(--text-main);">
            ${allDocs.length === 0 ? 'Todavía no hay facturas ni documentos archivados' : 'Ningún documento coincide con los filtros actuales'}
          </div>
          <div style="font-size:13px;color:var(--text-muted);max-width:520px;margin:6px auto 16px;">
            ${allDocs.length === 0
          ? 'Sube facturas en PDF o fotos de años anteriores para consultar precios unitarios, cantidades pedidas y datos de proveedores, con resumen automático y visor con zoom, giro y desplazamiento.'
          : `Hay <strong>${allDocs.length} documentos</strong> guardados en el archivo, pero tienes un filtro activo arriba (Sector, Responsable o Año) que los está ocultando.`
        }
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            ${allDocs.length > 0
          ? `<button type="button" class="btn btn-dark" onclick="App.resetFilters();DocsModule.docFilters={year:'ALL',docType:'ALL'};App.render();">
                🔄 Ver los ${allDocs.length} documentos (Quitar filtros)
              </button>`
          : ''
        }
            <button class="btn btn-primary" onclick="DocsModule.openUploadModal()">
              📤 ${allDocs.length === 0 ? 'Subir Primera Factura o Documento' : 'Subir Factura / Foto'}
            </button>
          </div>
        </div>
      `
        : `
        <div class="docs-cards-grid">
          ${docs
          .map((doc) => {
            const isPdf = (doc.mimeType || '').includes('pdf') || /\.pdf$/i.test(doc.fileName || '');
            const summaryPreview = (doc.summary || 'Sin resumen todavía. Abre el visor para generarlo o editarlo.')
              .slice(0, 260);
            return `
              <div class="panel-card doc-archive-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="badge" style="background:#dbeafe;color:#1e40af;border:1px solid #93c5fd;">
                      📅 ${App.escapeHtml(doc.year || 'Histórico')}
                    </span>
                    <span class="badge" style="background:var(--bg-subtle);color:var(--text-main);border:1px solid var(--border-strong);">
                      ${isPdf ? '📕 PDF' : '🖼️ Imagen'} · ${App.escapeHtml(doc.docType || 'Factura')}
                    </span>
                    ${App.renderSectorBadge(doc.sector || 'Organización')}
                    ${!doc.repoPath
                ? `<span class="badge" style="background:#fef3c7;color:#92400e;border:1px solid #f59e0b;" title="Falta sincronizar con PIN desde el dispositivo de ${App.escapeHtml(doc.uploadedBy || 'quien lo subió')}">⏳ Solo local (${App.escapeHtml(doc.uploadedBy || 'Falta PIN')})</span>`
                : ''
              }
                  </div>
                  <span style="font-size:11px;color:var(--text-light);white-space:nowrap;">
                    ${this.formatBytes(doc.fileSize || 0)}
                  </span>
                </div>

                <div style="margin-top:10px;">
                  <div style="font-weight:800;font-size:15.5px;color:var(--text-main);line-height:1.3;">
                    ${App.escapeHtml(doc.title)}
                  </div>
                  <div style="font-size:12.5px;color:var(--text-muted);margin-top:4px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <span>🏢 <strong>${App.escapeHtml(doc.providerName || 'Proveedor no indicado')}</strong></span>
                    ${Number(doc.referenceTotal) > 0
                ? `<span style="font-weight:800;color:var(--brand-primary);">Ref: ${App.formatCurrency(doc.referenceTotal)}</span>`
                : ''
              }
                  </div>
                </div>

                <div class="doc-summary-preview">${App.escapeHtml(summaryPreview)}${(doc.summary || '').length > 260 ? '…' : ''}</div>

                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;padding-top:10px;border-top:1px solid var(--border-color);">
                  <div style="font-size:11.5px;color:var(--text-light);">
                    Subido por <strong>${App.escapeHtml(doc.uploadedBy || 'Equipo')}</strong>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button class="btn btn-danger btn-sm" onclick="DocsModule.deleteDocument('${doc.id}')" title="Eliminar documento">
                      🗑️
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="DocsModule.openViewer('${doc.id}')">
                      🔍 Consultar y Visor
                    </button>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
        </div>
      `
      }
    `;
  },

  /* ========================================================================
     6. VISUALIZADOR INTERACTIVO CON ZOOM, ROTACIÓN Y DESPLAZAMIENTO H / V
     ======================================================================== */
  async openViewer(docId) {
    this.ensureModalsInDom();
    const doc = (App.db.documents || []).find((d) => d.id === docId);
    if (!doc) return;

    this.viewer = {
      ...this.viewer,
      isOpen: true,
      docId,
      pdfDoc: null,
      pageNum: 1,
      pageCount: 1,
      zoom: 1,
      rotation: 0,
      panX: 0,
      panY: 0,
      sidePanelOpen: window.innerWidth > 900,
      isDragging: false,
      isSummarizing: false,
      ocrStatusText: ''
    };

    const modal = document.getElementById('doc-viewer-modal');
    if (!modal) return;
    modal.classList.add('open');
    this.renderViewerShell(doc, true);

    try {
      const blob = await this.resolveDocumentBlob(doc);
      if (this.viewer.blobUrl) URL.revokeObjectURL(this.viewer.blobUrl);
      this.viewer.blobUrl = URL.createObjectURL(blob);
      this.viewer.mimeType = doc.mimeType || blob.type || '';
      this.viewer.currentBlob = blob;

      const isPdf =
        this.viewer.mimeType.includes('pdf') || /\.pdf$/i.test(doc.fileName || '');

      if (isPdf) {
        const pdfjsLib = await this.ensurePdfJs();
        const buf = await blob.arrayBuffer();
        this.viewer.pdfDoc = await pdfjsLib.getDocument({ data: buf }).promise;
        this.viewer.pageCount = this.viewer.pdfDoc.numPages;
        this.viewer.pageNum = 1;
        this.renderViewerShell(doc, false);
        await this.renderPdfPageToCanvas();
      } else {
        this.renderViewerShell(doc, false);
        this.applyTransformToStage();
      }
    } catch (err) {
      const stage = document.getElementById('doc-viewer-stage-inner');
      if (stage) {
        stage.innerHTML = `
          <div style="padding:30px;background:#1e293b;color:#fecaca;border:1px solid #f87171;border-radius:12px;max-width:460px;text-align:center;">
            <div style="font-size:28px;margin-bottom:8px;">⚠️</div>
            <div style="font-weight:800;margin-bottom:6px;">No se pudo cargar el archivo</div>
            <div style="font-size:13px;">${App.escapeHtml(err.message)}</div>
          </div>
        `;
      }
    }
  },

  closeViewer() {
    this.viewer.isOpen = false;
    if (this.viewer.blobUrl) {
      URL.revokeObjectURL(this.viewer.blobUrl);
      this.viewer.blobUrl = null;
    }
    this.viewer.pdfDoc = null;
    const modal = document.getElementById('doc-viewer-modal');
    if (modal) modal.classList.remove('open');
  },

  renderViewerShell(doc, isLoading = false) {
    const box = document.getElementById('doc-viewer-modal-content');
    if (!box) return;
    const isPdf =
      (doc.mimeType || '').includes('pdf') || /\.pdf$/i.test(doc.fileName || '');

    box.innerHTML = `
      <!-- BARRA SUPERIOR DE CONTROLES DEL VISOR -->
      <div class="doc-viewer-toolbar">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span style="font-size:18px;">${isPdf ? '📕' : '🖼️'}</span>
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:280px;" title="${App.escapeHtml(doc.title)}">
              ${App.escapeHtml(doc.title)}
            </div>
            <div style="font-size:11px;color:#94a3b8;">
              ${App.escapeHtml(doc.providerName || 'Sin proveedor')} · Año ${App.escapeHtml(doc.year || '-')}
            </div>
          </div>
        </div>

        <!-- Controles de Zoom, Rotación y Desplazamiento -->
        <div class="doc-viewer-controls-group">
          ${isPdf && this.viewer.pageCount > 1
        ? `
            <div class="viewer-pill-group">
              <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.changePdfPage(-1)" title="Página anterior">◀</button>
              <span id="viewer-page-label" style="font-size:12px;font-weight:700;color:#e2e8f0;padding:0 6px;">
                Pág ${this.viewer.pageNum}/${this.viewer.pageCount}
              </span>
              <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.changePdfPage(1)" title="Página siguiente">▶</button>
            </div>
          `
        : ''
      }

          <!-- ZOOM -->
          <div class="viewer-pill-group" title="Controles de Zoom (también puedes usar la rueda del ratón)">
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.stepZoom(-0.25)" title="Alejar (-)">➖</button>
            <input type="range" id="viewer-zoom-slider" min="25" max="500" step="5" value="${Math.round(this.viewer.zoom * 100)}"
              style="width:85px;cursor:pointer;" oninput="DocsModule.setZoomPercent(this.value)" />
            <span id="viewer-zoom-label" style="font-size:12px;font-weight:800;color:#fde047;min-width:44px;text-align:center;">
              ${Math.round(this.viewer.zoom * 100)}%
            </span>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.stepZoom(0.25)" title="Acercar (+)">➕</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.resetViewTransform()" title="Restaurar 100% y centrar">100%</button>
          </div>

          <!-- ROTACIÓN -->
          <div class="viewer-pill-group" title="Rotar documento">
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.rotateBy(-90)" title="Girar 90° a la izquierda">↺ -90°</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.rotateBy(90)" title="Girar 90° a la derecha">↻ +90°</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.rotateBy(180)" title="Voltear 180°">🔄 180°</button>
            <span id="viewer-rot-label" style="font-size:11.5px;font-weight:700;color:#cbd5e1;padding:0 4px;">${this.viewer.rotation}°</span>
          </div>

          <!-- DESPLAZAMIENTO HORIZONTAL Y VERTICAL -->
          <div class="viewer-pill-group" title="Desplazar horizontal y verticalmente (o arrastra directamente con el ratón / dedo)">
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.panBy(90, 0)" title="Desplazar a la izquierda">⬅️</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.panBy(0, 90)" title="Desplazar arriba">⬆️</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.panBy(0, -90)" title="Desplazar abajo">⬇️</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.panBy(-90, 0)" title="Desplazar a la derecha">➡️</button>
            <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.centerPan()" title="Centrar documento">🎯</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.downloadCurrentDoc()" title="Descargar archivo original">
            ⬇️ Descargar
          </button>
          <button type="button" class="viewer-ctrl-btn" onclick="DocsModule.toggleSidePanel()" title="Mostrar / Ocultar panel de resumen">
            📝 Resumen
          </button>
          <button type="button" class="btn btn-danger btn-sm" onclick="DocsModule.closeViewer()">✕ Cerrar</button>
        </div>
      </div>

      <!-- CUERPO DIVIDIDO: LIENZO INTERACTIVO + PANEL DE RESUMEN DE FACTURA -->
      <div class="doc-viewer-body">
        <div class="doc-viewer-main-col">
          <div class="doc-viewer-stage" id="doc-viewer-stage"
            onwheel="DocsModule.handleStageWheel(event)"
            onpointerdown="DocsModule.handlePointerDown(event)"
            onpointermove="DocsModule.handlePointerMove(event)"
            onpointerup="DocsModule.handlePointerUp(event)"
            onpointercancel="DocsModule.handlePointerUp(event)">
            <div id="doc-viewer-stage-inner" class="doc-viewer-stage-inner">
              ${isLoading
        ? `<div style="color:#e2e8f0;font-weight:700;font-size:14px;">⏳ Cargando documento en alta definición...</div>`
        : isPdf
          ? `<canvas id="doc-viewer-canvas" class="doc-viewer-media"></canvas>`
          : `<img id="doc-viewer-img" src="${this.viewer.blobUrl || ''}" alt="${App.escapeHtml(doc.title)}" class="doc-viewer-media" draggable="false" />`
      }
            </div>
          </div>

          <!-- BARRAS EXPLÍCITAS DE DESPLAZAMIENTO HORIZONTAL Y VERTICAL -->
          <div class="doc-viewer-panbars">
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:180px;">
              <span style="font-size:11.5px;color:#cbd5e1;font-weight:700;white-space:nowrap;">↔ Desplaz. Horizontal:</span>
              <input type="range" id="viewer-panx-slider" min="-1200" max="1200" step="10" value="${this.viewer.panX}"
                style="flex:1;cursor:pointer;" oninput="DocsModule.setPanAxis('x', this.value)" />
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:180px;">
              <span style="font-size:11.5px;color:#cbd5e1;font-weight:700;white-space:nowrap;">↕ Desplaz. Vertical:</span>
              <input type="range" id="viewer-pany-slider" min="-1200" max="1200" step="10" value="${this.viewer.panY}"
                style="flex:1;cursor:pointer;" oninput="DocsModule.setPanAxis('y', this.value)" />
            </div>
            <span style="font-size:11px;color:#94a3b8;">💡 Arrastra con el ratón/dedo o usa la rueda para hacer zoom</span>
          </div>
        </div>

        <!-- PANEL LATERAL DE RESUMEN Y DATOS DE CONSULTA -->
        <aside class="doc-viewer-sidebar" id="doc-viewer-sidebar" style="${this.viewer.sidePanelOpen ? '' : 'display:none;'}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <div style="font-weight:800;font-size:14.5px;color:var(--text-main);">🧾 Resumen de Consulta</div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="DocsModule.autoSummarizeInViewer()" id="viewer-ocr-btn">
              ✨ Auto-Resumir
            </button>
          </div>

          <div id="viewer-ocr-status" style="display:none;margin-bottom:10px;padding:8px 10px;border-radius:8px;font-size:12px;font-weight:700;background:#eff6ff;color:#1e40af;border:1px solid #93c5fd;"></div>

          <form onsubmit="DocsModule.saveViewerMetadata(event)" style="display:flex;flex-direction:column;gap:10px;flex:1;">
            <div class="form-group">
              <label>Título del documento</label>
              <input type="text" id="vw-doc-title" class="form-control" value="${App.escapeHtml(doc.title)}" required />
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div class="form-group">
                <label>Año</label>
                <select id="vw-doc-year" class="form-control">
                  ${DOC_YEARS.map((y) => `<option value="${y}" ${doc.year === y ? 'selected' : ''}>${y}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label>Importe Ref. (€)</label>
                <input type="number" step="0.01" id="vw-doc-total" class="form-control" value="${Number(doc.referenceTotal) || 0}" />
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div class="form-group">
                <label>Proveedor</label>
                <input type="text" id="vw-doc-provider" class="form-control" value="${App.escapeHtml(doc.providerName || '')}" placeholder="Nombre proveedor" />
              </div>
              <div class="form-group">
                <label>Sector</label>
                <select id="vw-doc-sector" class="form-control">
                  ${SECTORS.map((s) => `<option value="${s}" ${doc.sector === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-group" style="flex:1;display:flex;flex-direction:column;">
              <label>Cantidades, Precios, Necesidades y Resumen</label>
              <textarea id="vw-doc-summary" class="form-control" style="flex:1;min-height:210px;font-size:12.8px;line-height:1.45;"
                placeholder="Apunta o genera automáticamente las cantidades, precios unitarios, contacto del proveedor y observaciones para este año...">${App.escapeHtml(doc.summary || '')}</textarea>
            </div>

            <button type="submit" class="btn btn-primary" style="width:100%;">
              💾 Guardar Resumen y Datos
            </button>
          </form>
        </aside>
      </div>
    `;
  },

  async renderPdfPageToCanvas() {
    if (!this.viewer.pdfDoc) return;
    const canvas = document.getElementById('doc-viewer-canvas');
    if (!canvas) return;
    const page = await this.viewer.pdfDoc.getPage(this.viewer.pageNum);
    // Renderizar a escala base alta (2.0x) para que al hacer zoom se lea nítido
    const baseViewport = page.getViewport({ scale: 2.0 });
    canvas.width = baseViewport.width;
    canvas.height = baseViewport.height;
    canvas.style.width = `${Math.round(baseViewport.width / 2)}px`;
    canvas.style.height = `${Math.round(baseViewport.height / 2)}px`;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: baseViewport }).promise;

    const pageLbl = document.getElementById('viewer-page-label');
    if (pageLbl) pageLbl.textContent = `Pág ${this.viewer.pageNum}/${this.viewer.pageCount}`;
    this.applyTransformToStage();
  },

  async changePdfPage(delta) {
    if (!this.viewer.pdfDoc) return;
    const next = Math.min(this.viewer.pageCount, Math.max(1, this.viewer.pageNum + delta));
    if (next === this.viewer.pageNum) return;
    this.viewer.pageNum = next;
    this.viewer.panX = 0;
    this.viewer.panY = 0;
    await this.renderPdfPageToCanvas();
  },

  applyTransformToStage() {
    const inner = document.getElementById('doc-viewer-stage-inner');
    if (inner) {
      inner.style.transform = `translate(${this.viewer.panX}px, ${this.viewer.panY}px) scale(${this.viewer.zoom}) rotate(${this.viewer.rotation}deg)`;
    }
    const zLbl = document.getElementById('viewer-zoom-label');
    if (zLbl) zLbl.textContent = `${Math.round(this.viewer.zoom * 100)}%`;
    const zSlider = document.getElementById('viewer-zoom-slider');
    if (zSlider) zSlider.value = Math.round(this.viewer.zoom * 100);
    const rLbl = document.getElementById('viewer-rot-label');
    if (rLbl) rLbl.textContent = `${((this.viewer.rotation % 360) + 360) % 360}°`;
    const pxSlider = document.getElementById('viewer-panx-slider');
    if (pxSlider) pxSlider.value = Math.max(-1200, Math.min(1200, Math.round(this.viewer.panX)));
    const pySlider = document.getElementById('viewer-pany-slider');
    if (pySlider) pySlider.value = Math.max(-1200, Math.min(1200, Math.round(this.viewer.panY)));
  },

  stepZoom(delta) {
    this.viewer.zoom = Math.min(5.0, Math.max(0.25, Math.round((this.viewer.zoom + delta) * 100) / 100));
    this.applyTransformToStage();
  },

  setZoomPercent(pct) {
    this.viewer.zoom = Math.min(5.0, Math.max(0.25, Number(pct) / 100));
    this.applyTransformToStage();
  },

  rotateBy(deg) {
    this.viewer.rotation = (this.viewer.rotation + deg) % 360;
    this.applyTransformToStage();
  },

  panBy(dx, dy) {
    this.viewer.panX += dx;
    this.viewer.panY += dy;
    this.applyTransformToStage();
  },

  setPanAxis(axis, val) {
    if (axis === 'x') this.viewer.panX = Number(val) || 0;
    if (axis === 'y') this.viewer.panY = Number(val) || 0;
    this.applyTransformToStage();
  },

  centerPan() {
    this.viewer.panX = 0;
    this.viewer.panY = 0;
    this.applyTransformToStage();
  },

  resetViewTransform() {
    this.viewer.zoom = 1;
    this.viewer.rotation = 0;
    this.viewer.panX = 0;
    this.viewer.panY = 0;
    this.applyTransformToStage();
  },

  handleStageWheel(e) {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    this.stepZoom(delta);
  },

  handlePointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    this.viewer.isDragging = true;
    this.viewer.dragStartX = e.clientX;
    this.viewer.dragStartY = e.clientY;
    this.viewer.panOriginX = this.viewer.panX;
    this.viewer.panOriginY = this.viewer.panY;
    const stage = document.getElementById('doc-viewer-stage');
    if (stage) {
      stage.classList.add('dragging');
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (_) { }
      }
    }
  },

  handlePointerMove(e) {
    if (!this.viewer.isDragging) return;
    const dx = e.clientX - this.viewer.dragStartX;
    const dy = e.clientY - this.viewer.dragStartY;
    this.viewer.panX = this.viewer.panOriginX + dx;
    this.viewer.panY = this.viewer.panOriginY + dy;
    this.applyTransformToStage();
  },

  handlePointerUp(e) {
    if (!this.viewer.isDragging) return;
    this.viewer.isDragging = false;
    const stage = document.getElementById('doc-viewer-stage');
    if (stage) {
      stage.classList.remove('dragging');
      if (stage.releasePointerCapture && e && e.pointerId !== undefined) {
        try { stage.releasePointerCapture(e.pointerId); } catch (_) { }
      }
    }
  },

  toggleSidePanel() {
    this.viewer.sidePanelOpen = !this.viewer.sidePanelOpen;
    const sb = document.getElementById('doc-viewer-sidebar');
    if (sb) sb.style.display = this.viewer.sidePanelOpen ? '' : 'none';
  },

  downloadCurrentDoc() {
    const doc = (App.db.documents || []).find((d) => d.id === this.viewer.docId);
    if (!doc || !this.viewer.blobUrl) return;
    const a = document.createElement('a');
    a.href = this.viewer.blobUrl;
    a.download = doc.fileName || `${doc.title}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  },

  async autoSummarizeInViewer() {
    const doc = (App.db.documents || []).find((d) => d.id === this.viewer.docId);
    if (!doc || !this.viewer.currentBlob) return;

    const statusEl = document.getElementById('viewer-ocr-status');
    const summaryEl = document.getElementById('vw-doc-summary');
    const provEl = document.getElementById('vw-doc-provider');
    const yearEl = document.getElementById('vw-doc-year');
    const totalEl = document.getElementById('vw-doc-total');

    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.innerHTML = '⏳ Analizando factura para extraer cantidades, precios y proveedor...';
    }

    try {
      let rawText = '';
      if (this.viewer.pdfDoc) {
        const pdfRes = await this.extractTextFromPdfBlob(this.viewer.currentBlob);
        rawText = pdfRes.text;
        // Si es PDF escaneado, usar el canvas actual ya renderizado en pantalla
        if (!rawText || rawText.trim().length < 20) {
          const canvas = document.getElementById('doc-viewer-canvas');
          if (canvas) {
            rawText = await this.extractTextWithOcr(canvas, (msg) => {
              if (statusEl) statusEl.innerHTML = msg;
            });
          }
        }
      } else {
        rawText = await this.extractTextWithOcr(this.viewer.currentBlob, (msg) => {
          if (statusEl) statusEl.innerHTML = msg;
        });
      }

      const parsed = this.analyzeInvoiceText(rawText, doc.fileName);
      if (summaryEl) summaryEl.value = parsed.summary;
      if (provEl && !provEl.value.trim() && parsed.provider) provEl.value = parsed.provider;
      if (yearEl && parsed.year) yearEl.value = parsed.year;
      if (totalEl && (!Number(totalEl.value) || Number(totalEl.value) === 0) && parsed.total > 0) {
        totalEl.value = parsed.total;
      }

      if (statusEl) {
        statusEl.innerHTML = '✅ Resumen generado. Pulsa "💾 Guardar Resumen y Datos" abajo para conservarlo.';
      }
    } catch (err) {
      if (statusEl) {
        statusEl.innerHTML = `⚠️ Error al extraer texto: ${App.escapeHtml(err.message)}`;
      }
    }
  },

  async saveViewerMetadata(e) {
    e.preventDefault();
    const doc = (App.db.documents || []).find((d) => d.id === this.viewer.docId);
    if (!doc) return;

    doc.title = (document.getElementById('vw-doc-title').value || '').trim() || doc.title;
    doc.year = document.getElementById('vw-doc-year').value || doc.year;
    doc.referenceTotal = Number(document.getElementById('vw-doc-total').value) || 0;
    doc.providerName = (document.getElementById('vw-doc-provider').value || '').trim();
    doc.sector = document.getElementById('vw-doc-sector').value || doc.sector;
    doc.summary = (document.getElementById('vw-doc-summary').value || '').trim();
    doc.updatedAt = new Date().toISOString();

    await App.commitChange(`Actualizado resumen de documento: ${doc.title}`);
    const statusEl = document.getElementById('viewer-ocr-status');
    if (statusEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = '#dcfce7';
      statusEl.style.color = '#166534';
      statusEl.style.borderColor = '#86efac';
      statusEl.innerHTML = '✅ Resumen y datos guardados correctamente.';
    }
  }
};

if (typeof window !== 'undefined') {
  window.DocsModule = DocsModule;
  window.DOC_TYPES = DOC_TYPES;
  window.DOC_YEARS = DOC_YEARS;
}

// Atajos de teclado mientras el visor está abierto (+ / - zoom, flechas desplazar, R rotar, Esc cerrar)
document.addEventListener('keydown', (e) => {
  if (!DocsModule.viewer.isOpen) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.key === 'Escape') {
    DocsModule.closeViewer();
  } else if (e.key === '+' || e.key === '=') {
    e.preventDefault();
    DocsModule.stepZoom(0.2);
  } else if (e.key === '-') {
    e.preventDefault();
    DocsModule.stepZoom(-0.2);
  } else if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    DocsModule.rotateBy(90);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    DocsModule.panBy(60, 0);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    DocsModule.panBy(-60, 0);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    DocsModule.panBy(0, 60);
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    DocsModule.panBy(0, -60);
  }
});

