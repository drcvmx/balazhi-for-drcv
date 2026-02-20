// Legacy interface for backwards compatibility
export interface Product {
  id: string;
  name: string;
  image: string;
  specs: {
    size: string;
    finish: string;
    thickness: string;
  };
  description: string;
  features: string[];
  applications: string[];
}

// Legacy products array for backwards compatibility with existing components
export const products: Product[] = [
  {
    id: "panda-white",
    name: "Panda White",
    image: "/images/products/piedra-sinterizada/panda-white.jpg",
    specs: {
      size: "320 × 160 cm",
      finish: "Pulido",
      thickness: "12mm",
    },
    description: "Elegante combinación de vetas grises sobre fondo blanco puro. Piedras con posibilidad de secuencia facial y book match.",
    features: ["Secuencia Fácil", "Book-Match"],
    applications: ["Cocinas", "Baños", "Pisos", "Muros"],
  },
  {
    id: "alpine-white",
    name: "Alpine White",
    image: "/images/products/piedra-sinterizada/alpine-white.jpg",
    specs: {
      size: "320 × 160 cm",
      finish: "Pulido",
      thickness: "12mm",
    },
    description: "Blanco impecable con sutiles vetas que evocan la pureza alpina. Piedras con posibilidad de secuencia facial y book match.",
    features: ["Secuencia Fácil", "Book-Match"],
    applications: ["Cocinas", "Baños", "Fachadas"],
  },
  {
    id: "calacatta-gold",
    name: "Calacatta Gold",
    image: "/images/products/piedra-sinterizada/calacatta-gold.jpg",
    specs: {
      size: "320 × 160 cm",
      finish: "Mate - Natural",
      thickness: "12mm",
    },
    description: "Vetas doradas sobre mármol blanco, inspirado en el clásico italiano. Piedras con posibilidad de secuencia facial.",
    features: ["Secuencia Fácil"],
    applications: ["Cocinas", "Baños", "Muros", "Mesas"],
  },
  {
    id: "calacatta-belly",
    name: "Calacatta Belly",
    image: "/images/products/piedra-sinterizada/calacatta-belly.jpg",
    specs: {
      size: "323 × 163 cm",
      finish: "Natural",
      thickness: "12mm",
    },
    description: "Diseño contemporáneo con vetas dramáticas y movimiento natural. Piedras con posibilidad de secuencia facial.",
    features: ["Secuencia Fácil"],
    applications: ["Cocinas", "Islas", "Muros Accent"],
  },
];

// New interface for the expanded catalog
export interface ProductoBase {
  id: string;
  nombre: string;
  categoria: string;
  imagen: string;
  galeria?: string[];
  medida: string;
  acabado: string;
  grosor: string;
  caracteristicas: string[];
  descripcion: string;
  aplicaciones: string[];
  disponible: boolean;
}

export const productosData = {
  piedraSinterizada: [
    {
      id: 'ps-001',
      nombre: 'Panda White',
      categoria: 'Piedra Sinterizada',
      imagen: '/images/gallery/piedra-sinterizada/panda-white/05-panda-white-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/piedra-sinterizada/panda-white/01-panda-white-principal.jpg',
        '/images/gallery/piedra-sinterizada/panda-white/02-panda-white-angulo45.jpg',
        '/images/gallery/piedra-sinterizada/panda-white/03-panda-white-grosor20mm.jpg',
        '/images/gallery/piedra-sinterizada/panda-white/04-panda-white-macro-vetas.jpg',
        '/images/gallery/piedra-sinterizada/panda-white/05-panda-white-ambiente-showroom.jpg'
      ],
      medida: '320×160 cm',
      acabado: 'Pulido',
      grosor: '12mm',
      caracteristicas: ['Secuencia fácil', 'Book-match'],
      descripcion: 'Piedra sinterizada con vetas grises elegantes sobre fondo blanco',
      aplicaciones: ['Cocinas', 'Baños', 'Muros', 'Pisos'],
      disponible: true
    },
    {
      id: 'ps-002',
      nombre: 'Alpine White',
      categoria: 'Piedra Sinterizada',
      imagen: '/images/gallery/piedra-sinterizada/alpine-white/05-alpine-white-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/piedra-sinterizada/alpine-white/01-alpine-white-principal.jpg',
        '/images/gallery/piedra-sinterizada/alpine-white/02-alpine-white-angulo45.jpg',
        '/images/gallery/piedra-sinterizada/alpine-white/03-alpine-white-grosor20mm.jpg',
        '/images/gallery/piedra-sinterizada/alpine-white/04-alpine-white-macro-vetas.jpg',
        '/images/gallery/piedra-sinterizada/alpine-white/05-alpine-white-ambiente-showroom.jpg'
      ],
      medida: '320×160 cm',
      acabado: 'Pulido',
      grosor: '12mm',
      caracteristicas: ['Secuencia fácil', 'Book-match'],
      descripcion: 'Piedra sinterizada con vetas sutiles sobre fondo blanco puro',
      aplicaciones: ['Cocinas', 'Baños', 'Muros', 'Pisos'],
      disponible: true
    },
    {
      id: 'ps-003',
      nombre: 'Calacatta Borghini',
      categoria: 'Piedra Sinterizada',
      imagen: '/images/gallery/piedra-sinterizada/calacatta-borghini/05-calacatta-borghini-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/piedra-sinterizada/calacatta-borghini/01-calacatta-borghini-principal.jpg',
        '/images/gallery/piedra-sinterizada/calacatta-borghini/02-calacatta-borghini-angulo45.jpg',
        '/images/gallery/piedra-sinterizada/calacatta-borghini/03-calacatta-borghini-grosor20mm.jpg',
        '/images/gallery/piedra-sinterizada/calacatta-borghini/04-calacatta-borghini-macro-vetas.jpg',
        '/images/gallery/piedra-sinterizada/calacatta-borghini/05-calacatta-borghini-ambiente-showroom.jpg'
      ],
      medida: '320×160 cm',
      acabado: 'Mate-Natural',
      grosor: '12mm',
      caracteristicas: ['Secuencia fácil'],
      descripcion: 'Piedra sinterizada con vetas doradas sobre fondo blanco',
      aplicaciones: ['Cocinas', 'Baños', 'Muros', 'Pisos'],
      disponible: true
    }
  ] as ProductoBase[],
  
  cuarzo: [
    {
      id: 'cz-001',
      nombre: 'Negro Andromeda',
      categoria: 'Cuarzo Premium',
      imagen: '/images/gallery/cuarzo-premium/negro-andromeda/05-negro-andromeda-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/cuarzo-premium/negro-andromeda/01-negro-andromeda-principal.jpg',
        '/images/gallery/cuarzo-premium/negro-andromeda/02-negro-andromeda-angulo45.jpg',
        '/images/gallery/cuarzo-premium/negro-andromeda/03-negro-andromeda-grosor20mm.jpg',
        '/images/gallery/cuarzo-premium/negro-andromeda/04-negro-andromeda-macro-textura.jpg',
        '/images/gallery/cuarzo-premium/negro-andromeda/05-negro-andromeda-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '20mm',
      caracteristicas: ['Alta durabilidad', 'Resistente a manchas'],
      descripcion: 'Cuarzo negro profundo con partículas brillantes',
      aplicaciones: ['Cocinas', 'Baños', 'Barras'],
      disponible: true
    },
    {
      id: 'cz-002',
      nombre: 'Blanco Andromeda',
      categoria: 'Cuarzo Premium',
      imagen: '/images/gallery/cuarzo-premium/blanco-andromeda/05-blanco-andromeda-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/cuarzo-premium/blanco-andromeda/01-blanco-andromeda-principal.jpg',
        '/images/gallery/cuarzo-premium/blanco-andromeda/02-blanco-andromeda-angulo45.jpg',
        '/images/gallery/cuarzo-premium/blanco-andromeda/03-blanco-andromeda-grosor20mm.jpg',
        '/images/gallery/cuarzo-premium/blanco-andromeda/04-blanco-andromeda-macro-textura.jpg',
        '/images/gallery/cuarzo-premium/blanco-andromeda/05-blanco-andromeda-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '20mm',
      caracteristicas: ['Alta durabilidad', 'Resistente a manchas'],
      descripcion: 'Cuarzo blanco con partículas brillantes tipo estrella',
      aplicaciones: ['Cocinas', 'Baños', 'Barras'],
      disponible: true
    },
    {
      id: 'cz-003',
      nombre: 'Blanco Absoluto',
      categoria: 'Cuarzo Premium',
      imagen: '/images/gallery/cuarzo-premium/blanco-absoluto/05-blanco-absoluto-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/cuarzo-premium/blanco-absoluto/01-blanco-absoluto-principal.jpg',
        '/images/gallery/cuarzo-premium/blanco-absoluto/02-blanco-absoluto-angulo45.jpg',
        '/images/gallery/cuarzo-premium/blanco-absoluto/03-blanco-absoluto-grosor20mm.jpg',
        '/images/gallery/cuarzo-premium/blanco-absoluto/04-blanco-absoluto-macro-textura.jpg',
        '/images/gallery/cuarzo-premium/blanco-absoluto/05-blanco-absoluto-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '20mm',
      caracteristicas: ['Alta durabilidad', 'Resistente a manchas'],
      descripcion: 'Cuarzo blanco puro y uniforme',
      aplicaciones: ['Cocinas', 'Baños', 'Barras'],
      disponible: true
    },
    {
      id: 'cz-004',
      nombre: 'Calacatta Blanco',
      categoria: 'Cuarzo Premium',
      imagen: '/images/gallery/cuarzo-premium/calacatta-blanco/05-calacatta-blanco-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/cuarzo-premium/calacatta-blanco/01-calacatta-blanco-principal.jpg',
        '/images/gallery/cuarzo-premium/calacatta-blanco/02-calacatta-blanco-angulo45.jpg',
        '/images/gallery/cuarzo-premium/calacatta-blanco/03-calacatta-blanco-grosor20mm.jpg',
        '/images/gallery/cuarzo-premium/calacatta-blanco/04-calacatta-blanco-macro-textura.jpg',
        '/images/gallery/cuarzo-premium/calacatta-blanco/05-calacatta-blanco-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '20mm',
      caracteristicas: ['Alta durabilidad', 'Resistente a manchas'],
      descripcion: 'Cuarzo estilo Calacatta con vetas grises elegantes',
      aplicaciones: ['Cocinas', 'Baños', 'Barras'],
      disponible: true
    },
    {
      id: 'cz-005',
      nombre: 'Calacatta Negro Imperial',
      categoria: 'Cuarzo Premium',
      imagen: '/images/gallery/cuarzo-premium/calacatta-negro-imperial/05-calacatta-negro-imperial-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/cuarzo-premium/calacatta-negro-imperial/01-calacatta-negro-imperial-principal.jpg',
        '/images/gallery/cuarzo-premium/calacatta-negro-imperial/02-calacatta-negro-imperial-angulo45.jpg',
        '/images/gallery/cuarzo-premium/calacatta-negro-imperial/03-calacatta-negro-imperial-grosor20mm.jpg',
        '/images/gallery/cuarzo-premium/calacatta-negro-imperial/04-calacatta-negro-imperial-macro-textura.jpg',
        '/images/gallery/cuarzo-premium/calacatta-negro-imperial/05-calacatta-negro-imperial-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '20mm',
      caracteristicas: ['Alta durabilidad', 'Resistente a manchas'],
      descripcion: 'Cuarzo premium estilo Calacatta con vetas dramáticas sobre fondo oscuro',
      aplicaciones: ['Cocinas', 'Baños', 'Barras'],
      disponible: true
    }
  ] as ProductoBase[],
  
  porcelanato: [
    {
      id: 'pc-001',
      nombre: 'Perla',
      categoria: 'Porcelanato',
      imagen: '/images/gallery/porcelanato/perla/05-perla-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/porcelanato/perla/01-perla-principal.jpg',
        '/images/gallery/porcelanato/perla/02-perla-angulo45.jpg',
        '/images/gallery/porcelanato/perla/03-perla-grosor9mm.jpg',
        '/images/gallery/porcelanato/perla/04-perla-macro-textura.jpg',
        '/images/gallery/porcelanato/perla/05-perla-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '9mm',
      caracteristicas: ['Alta resistencia', 'Fácil mantenimiento', 'Bajo mantenimiento'],
      descripcion: 'Porcelanato premium en tono perla con acabado elegante',
      aplicaciones: ['Pisos', 'Muros', 'Baños', 'Exteriores'],
      disponible: true
    },
    {
      id: 'pc-002',
      nombre: 'Zara',
      categoria: 'Porcelanato',
      imagen: '/images/gallery/porcelanato/zara/05-zara-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/porcelanato/zara/01-zara-principal.jpg',
        '/images/gallery/porcelanato/zara/02-zara-angulo45.jpg',
        '/images/gallery/porcelanato/zara/03-zara-grosor9mm.jpg',
        '/images/gallery/porcelanato/zara/04-zara-macro-textura.jpg',
        '/images/gallery/porcelanato/zara/05-zara-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '9mm',
      caracteristicas: ['Alta resistencia', 'Fácil mantenimiento', 'Elegante'],
      descripcion: 'Porcelanato elegante con diseño moderno',
      aplicaciones: ['Pisos', 'Muros', 'Fachadas', 'Comerciales'],
      disponible: true
    },
    {
      id: 'pc-003',
      nombre: 'Dorado',
      categoria: 'Porcelanato',
      imagen: '/images/gallery/porcelanato/dorado/05-dorado-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/porcelanato/dorado/01-dorado-principal.jpg',
        '/images/gallery/porcelanato/dorado/02-dorado-angulo45.jpg',
        '/images/gallery/porcelanato/dorado/03-dorado-grosor9mm.jpg',
        '/images/gallery/porcelanato/dorado/04-dorado-macro-textura.jpg',
        '/images/gallery/porcelanato/dorado/05-dorado-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '9mm',
      caracteristicas: ['Alta resistencia', 'Fácil mantenimiento', 'Tonos cálidos'],
      descripcion: 'Porcelanato con tonos dorados y vetas elegantes',
      aplicaciones: ['Pisos', 'Muros', 'Baños', 'Comerciales'],
      disponible: true
    },
    {
      id: 'pc-004',
      nombre: 'Florence Beige',
      categoria: 'Porcelanato',
      imagen: '/images/gallery/porcelanato/florence-beige/05-florence-beige-ambiente-showroom.jpg',
      galeria: [
        '/images/gallery/porcelanato/florence-beige/01-florence-beige-principal.jpg',
        '/images/gallery/porcelanato/florence-beige/02-florence-beige-angulo45.jpg',
        '/images/gallery/porcelanato/florence-beige/03-florence-beige-grosor9mm.jpg',
        '/images/gallery/porcelanato/florence-beige/04-florence-beige-macro-textura.jpg',
        '/images/gallery/porcelanato/florence-beige/05-florence-beige-ambiente-showroom.jpg'
      ],
      medida: 'Consultar',
      acabado: 'Pulido',
      grosor: '9mm',
      caracteristicas: ['Alta resistencia', 'Fácil mantenimiento', 'Clásico'],
      descripcion: 'Porcelanato beige estilo Florence con acabado premium',
      aplicaciones: ['Pisos', 'Muros', 'Baños', 'Exteriores'],
      disponible: true
    }
  ] as ProductoBase[],
  
  piedraNatural: [
    {
      id: 'pn-001',
      nombre: 'Negro Querétaro',
      categoria: 'Piedra Natural',
      imagen: '/images/products/piedra-natural/negro-queretaro.jpg',
      medida: 'Variable',
      acabado: 'Natural/Pulido',
      grosor: 'Variable',
      caracteristicas: ['100% natural', 'Pieza única', 'Resistente'],
      descripcion: 'Piedra natural negra de cantera de Querétaro con vetas blancas',
      aplicaciones: ['Fachadas', 'Muros', 'Pisos', 'Elementos decorativos'],
      disponible: true
    },
    {
      id: 'pn-002',
      nombre: 'Blanco Cristal',
      categoria: 'Piedra Natural',
      imagen: '/images/products/piedra-natural/blanco-cristal.jpg',
      medida: 'Variable',
      acabado: 'Natural/Pulido',
      grosor: 'Variable',
      caracteristicas: ['100% natural', 'Pieza única', 'Luminoso'],
      descripcion: 'Piedra natural blanca cristalina con sutiles vetas grises',
      aplicaciones: ['Fachadas', 'Muros', 'Pisos', 'Elementos decorativos'],
      disponible: true
    },
    {
      id: 'pn-003',
      nombre: 'Beige Maya',
      categoria: 'Piedra Natural',
      imagen: '/images/products/piedra-natural/beige-maya.jpg',
      medida: 'Variable',
      acabado: 'Natural/Pulido',
      grosor: 'Variable',
      caracteristicas: ['100% natural', 'Pieza única', 'Tonos cálidos'],
      descripcion: 'Piedra natural beige con vetas marrones y fósiles',
      aplicaciones: ['Fachadas', 'Muros', 'Pisos', 'Exteriores'],
      disponible: true
    },
    {
      id: 'pn-004',
      nombre: 'Crema Córdoba',
      categoria: 'Piedra Natural',
      imagen: '/images/products/piedra-natural/crema-cordoba.jpg',
      medida: 'Variable',
      acabado: 'Natural/Pulido',
      grosor: 'Variable',
      caracteristicas: ['100% natural', 'Pieza única', 'Elegante'],
      descripcion: 'Piedra natural color crema con textura orgánica elegante',
      aplicaciones: ['Fachadas', 'Muros', 'Pisos', 'Elementos arquitectónicos'],
      disponible: true
    }
  ] as ProductoBase[]
};

// Helper para obtener todos los productos
export const getAllProducts = (): ProductoBase[] => {
  return [
    ...productosData.piedraSinterizada,
    ...productosData.cuarzo,
    ...productosData.porcelanato,
    ...productosData.piedraNatural
  ];
};

// Helper para obtener productos por categoría
export const getProductsByCategory = (categoria: string): ProductoBase[] => {
  switch (categoria.toLowerCase()) {
    case 'piedra sinterizada':
      return productosData.piedraSinterizada;
    case 'cuarzo':
      return productosData.cuarzo;
    case 'porcelanato':
      return productosData.porcelanato;
    case 'piedra natural':
      return productosData.piedraNatural;
    default:
      return getAllProducts();
  }
};

// Opciones de filtro
export const finishOptions = ["Todos", "Pulido", "Mate-Natural", "Natural"];
export const applicationOptions = ["Todas", "Cocinas", "Baños", "Pisos", "Muros", "Barras", "Fachadas"];
export const categoryOptions = ["Todas", "Piedra Sinterizada", "Cuarzo", "Porcelanato", "Piedra Natural"];
