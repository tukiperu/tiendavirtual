/**
 * CATÁLOGO EDITABLE — cambia los precios, imágenes y nombres aquí.
 * Imagen faltante: guarda un archivo dentro de img/productos/ y pon su ruta.
 * Para activar belleza u hogar: cambia proximamente a false.
 * Todos los precios de esta primera entrega son DEMOSTRATIVOS.
 */
export const PRODUCTOS = [
  {
    id:'arena-tuki',nombre:'Arena para gato TUKI',marca:'TUKI',categoria:'mascotas',tipo:'Arenas para gatos',
    descripcion:'Arena sanitaria de alta absorción, control de olores, efecto aglomerante y bajo polvo.',
    imagen:'img/productos/tuki-arena-10kg.png',real:true,destacado:true,etiqueta:'Más buscado',
    variantes:[
      {id:'10kg',nombre:'Bolsa de 10 kg',precio:34.90,imagen:'img/productos/tuki-arena-10kg.png'},
      {id:'25kg',nombre:'Bolsa de 25 kg',precio:74.90,imagen:'img/productos/tuki-arena-25kg.png',palaGratis:true}
    ]
  },
  {
    id:'arena-granulada',nombre:'Arena granulada para gatos',marca:'TUKI',categoria:'mascotas',tipo:'Arenas para gatos',
    descripcion:'Presentación granulada para el arenero de tu gato. Imagen de demostración.',
    imagen:'img/productos/arena-granulada-demo.jpg',destacado:true,etiqueta:'Para tu michi',
    variantes:[{id:'10kg',nombre:'Bolsa de 10 kg',precio:29.90},{id:'25kg',nombre:'Bolsa de 25 kg',precio:68.90,palaGratis:true}]
  },
  {
    id:'arena-carbon',nombre:'Arena con carbón activado',marca:'TUKI',categoria:'mascotas',tipo:'Arenas para gatos',
    descripcion:'Opción con carbón activado para ayudar en el control de olores. Presentación ilustrativa.',
    imagen:'img/productos/arena-carbon-demo.jpg',destacado:true,etiqueta:'Novedad',
    variantes:[{id:'10kg',nombre:'Bolsa de 10 kg',precio:39.90},{id:'25kg',nombre:'Bolsa de 25 kg',precio:87.90,palaGratis:true}]
  },
  {"id": "plan-gato", "nombre": "Pipeta Plan-Dog para gatos", "marca": "Plan-Dog", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Pipeta contra pulgas, piojos y garrapatas. Uso veterinario; confirmar indicaciones.", "imagen": "img/productos/plan-gato.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "2.0 ml", "precio": 20}]},
  {"id": "plan-cachorro", "nombre": "Pipeta Plan-Dog para cachorros", "marca": "Plan-Dog", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Pipeta contra pulgas, piojos y garrapatas. Uso veterinario; confirmar indicaciones.", "imagen": "img/productos/plan-cachorro.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "0 a 10 kg · 0.67 ml", "precio": 20}]},
  {"id": "plan-mediano", "nombre": "Pipeta Plan-Dog para perros medianos", "marca": "Plan-Dog", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Pipeta contra pulgas, piojos y garrapatas. Uso veterinario; confirmar indicaciones.", "imagen": "img/productos/plan-mediano.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "10 a 20 kg · 1.34 ml", "precio": 20}]},
  {"id": "plan-grande", "nombre": "Pipeta Plan-Dog para perros grandes", "marca": "Plan-Dog", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Pipeta contra pulgas, piojos y garrapatas. Uso veterinario; confirmar indicaciones.", "imagen": "img/productos/plan-grande.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "20 a 40 kg · 2.68 ml", "precio": 20}]},
  {"id": "garrafax", "nombre": "Garrafax Forte Spray", "marca": "Garrafax", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Spray contra garrapatas y pulgas. Uso veterinario.", "imagen": "img/productos/garrafax.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "500 ml", "precio": 30}]},
  {"id": "efectivon-vet", "nombre": "Efectivon Shampoo veterinario", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Shampoos", "descripcion": "Shampoo contra piojos, pulgas y garrapatas. Confirmar concentración de fipronil en el envase.", "imagen": "img/productos/efectivon-vet.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "Shampoo veterinario", "precio": 8}]},
  {"id": "efectivon-herbal", "nombre": "Efectivon Shampoo Herbal", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Shampoos", "descripcion": "Shampoo herbal reforzado con aloe y romero. Contra garrapatas, piojos y pulgas.", "imagen": "img/productos/efectivon-herbal.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "1 L", "precio": 40}]},
  {"id": "sanol-aloe", "nombre": "Sanol Shampoo Aloe y Avena", "marca": "Sanol", "categoria": "mascotas", "tipo": "Shampoos", "descripcion": "Shampoo antiprurito y humectante con aloe y avena.", "imagen": "img/productos/sanol-aloe.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "300 ml", "precio": 28}]},
  {"id": "practican", "nombre": "Practi-Can Frontera + shampoo de regalo", "marca": "Practi-Can", "categoria": "mascotas", "tipo": "Repelentes", "descripcion": "Repelente para perros y gatos, incluye shampoo antipulgas de regalo.", "imagen": "img/productos/practican.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "550 ml + shampoo 180 ml", "precio": 40}]},
  {"id": "efectivon-talco", "nombre": "Efectivon Spray + talquera de regalo", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Insecticida con talquera desodorante de regalo. Duración según etiqueta y uso autorizado.", "imagen": "img/productos/efectivon-talco.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "300 ml + talquera 100 g", "precio": 30}], "etiqueta": "¡EDICIÓN LIMITADA!"},
  {"id": "efectivon-pack", "nombre": "Efectivon Spray + Shampoo Herbal", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Insecticida en spray con shampoo herbal de regalo para caninos y felinos. Duración según etiqueta y uso autorizado.", "imagen": "img/productos/efectivon-pack.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "400 ml + shampoo 270 ml", "precio": 30}], "etiqueta": "¡EDICIÓN LIMITADA!"},
  {"id": "defenzer-edicion", "nombre": "Pastillas antipulgas Efectivon Defenzer", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Tabletas antipulgas exclusivamente para perros. Confirmar dosis y presentación antes de comprar.", "imagen": "img/productos/defenzer-edicion.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "Presentación a confirmar", "precio": 30}]},
  {"id": "defenzer-112", "nombre": "Efectivon Defenzer 112.5 mg", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Tableta con fluralaner y silimarina, con protector hepático. Protección anunciada de hasta 3 meses. Confirmar indicaciones con veterinario.", "imagen": "img/productos/defenzer-112.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "2 a 4.5 kg", "precio": 37}]},
  {"id": "defenzer-250", "nombre": "Efectivon Defenzer 250 mg", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Tableta con fluralaner y silimarina, con protector hepático. Protección anunciada de hasta 3 meses. Confirmar indicaciones con veterinario.", "imagen": "img/productos/defenzer-250.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "4.5 a 10 kg", "precio": 37}]},
  {"id": "defenzer-1000", "nombre": "Efectivon Defenzer 1000 mg", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Tableta con fluralaner y silimarina, con protector hepático. Protección anunciada de hasta 3 meses. Confirmar indicaciones con veterinario.", "imagen": "img/productos/defenzer-1000.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "20 a 40 kg", "precio": 37}]},
  {"id": "defenzer-500", "nombre": "Efectivon Defenzer 500 mg", "marca": "Efectivon", "categoria": "mascotas", "tipo": "Antipulgas", "descripcion": "Tableta con fluralaner y silimarina, con protector hepático. Protección anunciada de hasta 3 meses. Confirmar indicaciones con veterinario.", "imagen": "img/productos/defenzer-500.webp", "destacado": true, "variantes": [{"id": "unidad", "nombre": "10 a 20 kg", "precio": 37}]},
  {
    id:'basta-jean',nombre:'Basta de pantalón jean',marca:'Servicio TUKI',categoria:'lavanderia',tipo:'Costura y ajustes',
    descripcion:'Ajuste de basta para pantalón jean. Medida y precio final se confirman por WhatsApp.',
    imagen:'img/productos/costura-jean.svg',destacado:true,
    variantes:[{id:'unidad',nombre:'1 servicio',precio:12.00}]
  },
  {
    id:'cierre-jean',nombre:'Cambio de cierre',marca:'Servicio TUKI',categoria:'lavanderia',tipo:'Costura y ajustes',
    descripcion:'Cambio de cierre en pantalón o short; consulta si aplica a falda, drill o tela.',
    imagen:'img/productos/cierre-jean.svg',
    variantes:[{id:'unidad',nombre:'1 servicio',precio:18.00}]
  },
  {
    id:'lavado',nombre:'Servicio de lavandería',marca:'Servicio TUKI',categoria:'lavanderia',tipo:'Cuidado de prendas',
    descripcion:'Servicio de lavandería bajo coordinación. El importe es solo demostrativo.',
    imagen:'img/productos/lavado.svg',
    variantes:[{id:'consulta',nombre:'Servicio referencial',precio:20.00}]
  },
  {
    id:'planchado',nombre:'Planchado de prendas',marca:'Servicio TUKI',categoria:'lavanderia',tipo:'Cuidado de prendas',
    descripcion:'Planchado y acabado de prendas. Precio sujeto a cantidad y tipo de prenda.',
    imagen:'img/productos/planchado.svg',
    variantes:[{id:'consulta',nombre:'Servicio referencial',precio:10.00}]
  },
  {
    id:'aceite-cocina',nombre:'Aceite vegetal TUKI · concepto',marca:'TUKI',categoria:'hogar',tipo:'Aceites y cocina',
    descripcion:'Línea de cocina proyectada. Esta imagen es un concepto y no un producto disponible.',
    imagen:'img/productos/aceite-demo.svg',proximamente:true,
    variantes:[{id:'1lt',nombre:'Concepto 1 L',precio:0}]
  },
  {
    id:'aceite-oliva',nombre:'Aceite de oliva · concepto',marca:'TUKI',categoria:'hogar',tipo:'Aceites y cocina',
    descripcion:'Producto de muestra para una futura línea de hogar y cocina.',
    imagen:'img/productos/aceite-demo.svg',proximamente:true,
    variantes:[{id:'500ml',nombre:'Concepto 500 ml',precio:0}]
  },
  {
    id:'nevora-serum',nombre:'NÉVORA Sérum facial',marca:'NÉVORA',categoria:'belleza',tipo:'Cuidado facial',
    descripcion:'Futura línea de cuidado de la piel. Concepto visual, composición no definida.',
    imagen:'img/productos/nevora-serum-demo.svg',proximamente:true,etiqueta:'Próximamente',
    variantes:[{id:'demo',nombre:'Presentación por definir',precio:0}]
  },
  {
    id:'nevora-crema',nombre:'NÉVORA Crema hidratante',marca:'NÉVORA',categoria:'belleza',tipo:'Cuidado facial',
    descripcion:'Concepto de crema de hidratación facial; formulación y lanzamiento por definir.',
    imagen:'img/productos/nevora-crema-demo.svg',proximamente:true,etiqueta:'Próximamente',
    variantes:[{id:'demo',nombre:'Presentación por definir',precio:0}]
  }
];
