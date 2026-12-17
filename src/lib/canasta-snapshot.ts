/**
 * CANASTA BÁSICA — snapshot OFICIAL de la Gaceta Sell-Plus (hornada 8.3.11 «Cifra Ópalo»).
 * Generado por scripts/actualiza-canasta-8311.py desde el API oficial del QQP de PROFECO.
 * Cada precio es un dato observado por PROFECO con su fecha; nada se inventa ni se proyecta.
 * Para refrescar: correr de nuevo el script (cachea, respeta el límite de consultas y sube
 * el archivo regenerado con un commit; Vercel lo publica).
 */
export const CANASTA_SNAPSHOT = {
  "generadoEn": "2026-12-17T06:34:13Z",
  "ciudad": "Ciudad de México",
  "claveCiudad": "0901",
  "fuente": "PROFECO — Quién es Quién en los Precios (precios de menudeo observados)",
  "urlFuente": "https://qqp.profeco.gob.mx",
  "metodo": "Promedio, mínimo y máximo de los precios observados por PROFECO en establecimientos de Ciudad de México, sobre la presentación de la canasta cuando el filtro la identifica (criterio «canasta»); en otros casos el tipo completo se etiqueta «varias presentaciones». Cada alimento trae la fecha de observación del QQP. Nada se inventa ni se proyecta.",
  "pacic": {
    "edicion": "14 de diciembre de 2026",
    "vigencia": "Precios vigentes del 30 de noviembre al 4 de diciembre de 2026",
    "fuente": "PROFECO — Quién es Quién en los Precios, monitoreo semanal «Productos de Primera Necesidad»",
    "urlFuente": "https://qqph.profeco.gob.mx/storage/attachment/primeran/2026/QQPPRIMERAN_121426.pdf",
    "min": {
      "precio": 776.5,
      "establecimiento": "Chedraui",
      "ciudad": "Aguascalientes"
    },
    "max": {
      "precio": 930.9,
      "establecimiento": "LEY",
      "ciudad": "Tijuana, Baja California"
    },
    "productos": 24
  },
  "productos": [
    {
      "clave": "aceite-vegetal",
      "nombre": "Aceite vegetal comestible",
      "presentacion": "1 botella de 850 ml (presentación observada)",
      "promedio": 35.22,
      "min": 27.9,
      "max": 43.9,
      "tiendas": 57,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "ACEITE, SABROSANO, BOTELLA 850 ML. VEGETAL. SABOR MANTEQUILLA"
    },
    {
      "clave": "arroz",
      "nombre": "Arroz en grano",
      "presentacion": "bolsa de 900 g a 1 kg",
      "promedio": 26.17,
      "min": 12.0,
      "max": 45.8,
      "tiendas": 209,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "ARROZ, SCHETTINO, BOLSA 900 GR. SUPER EXTRA"
    },
    {
      "clave": "atun",
      "nombre": "Atún en hojuela",
      "presentacion": "1 lata de 140 g",
      "promedio": 18.38,
      "min": 9.0,
      "max": 25.9,
      "tiendas": 230,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "ATÚN, TUNY, LATA 140 GR. (CLASICO). EN HOJUELAS EN AGUA"
    },
    {
      "clave": "azucar",
      "nombre": "Azúcar estándar",
      "presentacion": "1 bolsa de 900 g (presentación observada)",
      "promedio": 26.6,
      "min": 20.9,
      "max": 32.0,
      "tiendas": 24,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "AZÚCAR, AURRERA, BOLSA PLÁSTICO 900 GR. ESTÁNDAR"
    },
    {
      "clave": "carne-res",
      "nombre": "Carne de res",
      "presentacion": "1 kg molida en granel (presentación observada)",
      "promedio": 160.4,
      "min": 99.9,
      "max": 240.0,
      "tiendas": 82,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "CARNE MOLIDA, S/M, 1 KG. GRANEL. O PULPA MOLIDA"
    },
    {
      "clave": "carne-cerdo",
      "nombre": "Carne de cerdo",
      "presentacion": "1 kg pierna entera/pernil (presentación observada)",
      "promedio": 88.37,
      "min": 53.9,
      "max": 151.0,
      "tiendas": 42,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PIERNA ENTERA/PERNIL, S/M, 1 KG. GRANEL. CARNE CERDO. PIERNA ENTERA SIN HUESO, O PERNIL SIN HUESO"
    },
    {
      "clave": "carne-pollo",
      "nombre": "Carne de pollo",
      "presentacion": "1 kg pierna con muslo (presentación observada)",
      "promedio": 35.04,
      "min": 30.0,
      "max": 50.0,
      "tiendas": 34,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PIERNA CON MUSLO, S/M, 1 KG. GRANEL. PIERNA CON MUSLO DE POLLO. CORTE AMERICANO"
    },
    {
      "clave": "cebolla",
      "nombre": "Cebolla blanca",
      "presentacion": "1 kg",
      "promedio": 46.53,
      "min": 23.0,
      "max": 69.0,
      "tiendas": 51,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "CEBOLLA, S/M, 1 KG. EN MALLA. BLANCA SIN RABO"
    },
    {
      "clave": "chile-jalapeno",
      "nombre": "Chile jalapeño",
      "presentacion": "1 kg",
      "promedio": 20.0,
      "min": 3.5,
      "max": 43.67,
      "tiendas": 26,
      "fecha": "2026-12-15",
      "criterio": "canasta"
    },
    {
      "clave": "frijol",
      "nombre": "Frijol negro",
      "presentacion": "1 paquete de 900 g (frijol negro)",
      "promedio": 36.85,
      "min": 17.52,
      "max": 67.5,
      "tiendas": 144,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "FRIJOL, VERDE VALLE, BOLSA 900 GR. NEGRO"
    },
    {
      "clave": "huevo",
      "nombre": "Huevo de gallina",
      "presentacion": "1 paquete de 18 piezas (presentación observada)",
      "promedio": 49.83,
      "min": 30.0,
      "max": 74.0,
      "tiendas": 135,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "HUEVO, BACHOCO, PAQUETE CON 18 ROJO"
    },
    {
      "clave": "jabon",
      "nombre": "Jabón de tocador",
      "presentacion": "1 pieza",
      "promedio": 24.39,
      "min": 3.8,
      "max": 48.0,
      "tiendas": 425,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "JABÓN DE TOCADOR, ZEST, BARRA 135 GR. AQUA"
    },
    {
      "clave": "jitomate",
      "nombre": "Jitomate saladet",
      "presentacion": "1 kg",
      "promedio": 56.95,
      "min": 23.0,
      "max": 113.9,
      "tiendas": 25,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "JITOMATE, S/M, 1 KG. SALADETTE/ HUAJE O TOMATE SALADETTE/ HUAJE"
    },
    {
      "clave": "leche",
      "nombre": "Leche de vaca",
      "presentacion": "1 litro",
      "promedio": 31.49,
      "min": 14.9,
      "max": 42.9,
      "tiendas": 506,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "LECHE ULTRAPASTEURIZADA, ALPURA. CLÁSICA, PARCIALMENTE DESCREMADA. CAJA 1 LT. AZUL"
    },
    {
      "clave": "limon",
      "nombre": "Limón",
      "presentacion": "1 kg",
      "promedio": 33.69,
      "min": 16.0,
      "max": 52.0,
      "tiendas": 69,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "LIMÓN, S/M, 1 KG. AGRIO CON SEMILLA O LIMON COLIMA"
    },
    {
      "clave": "manzana",
      "nombre": "Manzana",
      "presentacion": "1 kg",
      "promedio": 51.8,
      "min": 25.0,
      "max": 89.9,
      "tiendas": 181,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "MANZANA, S/M, 1 KG. GRANNY SMITH"
    },
    {
      "clave": "pan-blanco",
      "nombre": "Pan blanco de caja",
      "presentacion": "1 paquete grande rebanado (~620 g, presentación observada)",
      "promedio": 42.32,
      "min": 17.5,
      "max": 59.0,
      "tiendas": 68,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PAN DE CAJA, BIMBO, PAQUETE GRANDE 620 GR. REBANADO BLANCO"
    },
    {
      "clave": "papa",
      "nombre": "Papa blanca",
      "presentacion": "1 kg",
      "promedio": 41.2,
      "min": 22.0,
      "max": 56.0,
      "tiendas": 82,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PAPAYA, S/M, 1 KG. MARADOL"
    },
    {
      "clave": "papel-higienico",
      "nombre": "Papel higiénico",
      "presentacion": "1 bolsa de 4 rollos",
      "promedio": 57.75,
      "min": 7.6,
      "max": 215.5,
      "tiendas": 144,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PAPEL HIGIÉNICO, REGIO. LUXURY, PAQUETE 4 ROLLOS. 205 HOJAS DOBLES"
    },
    {
      "clave": "pasta-sopa",
      "nombre": "Pasta para sopa",
      "presentacion": "1 paquete de 220 g",
      "promedio": 8.63,
      "min": 4.5,
      "max": 15.2,
      "tiendas": 328,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PASTA PARA SOPA, BARILLA, PAQUETE 200 GR. FIDEO NO. 2"
    },
    {
      "clave": "platano",
      "nombre": "Plátano",
      "presentacion": "1 kg",
      "promedio": 30.19,
      "min": 16.0,
      "max": 45.9,
      "tiendas": 60,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "PLÁTANO, S/M, 1 KG. MACHO"
    },
    {
      "clave": "sardina",
      "nombre": "Sardina en tomate",
      "presentacion": "1 lata de 425 g",
      "promedio": 38.96,
      "min": 16.9,
      "max": 54.0,
      "tiendas": 113,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "SARDINA, GUAYMEX, LATA 425 GR. EN TOMATE"
    },
    {
      "clave": "tortilla",
      "nombre": "Tortilla de maíz",
      "presentacion": "1 kg (precio al menudeo)",
      "promedio": 18.35,
      "min": 13.0,
      "max": 24.0,
      "tiendas": 127,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "TORTILLA DE MAÍZ, S/M, 1 KG. GRANEL"
    },
    {
      "clave": "zanahoria",
      "nombre": "Zanahoria",
      "presentacion": "1 kg",
      "promedio": 13.84,
      "min": 7.0,
      "max": 25.0,
      "tiendas": 64,
      "fecha": "2026-12-15",
      "criterio": "canasta",
      "presentacionObservada": "ZANAHORIA, S/M, 1 KG. GRANDE"
    }
  ]
} as const
