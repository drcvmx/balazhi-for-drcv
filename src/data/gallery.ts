// Imágenes de Piedra Sinterizada
import psBanoPandaWhite from "/images/gallery/piedra-sinterizada/ps-bano-panda-white.jpg";
import psBanoVanityGris from "/images/gallery/piedra-sinterizada/ps-bano-vanity-gris.jpg";
import psCocinaIslaCal from "/images/gallery/piedra-sinterizada/ps-cocina-isla-calacatta.jpg";
import psCocinaOscura from "/images/gallery/piedra-sinterizada/ps-cocina-oscura.png";
import psEscaleraLobby from "/images/gallery/piedra-sinterizada/ps-escalera-lobby.jpg";
import psEscaleraPanda from "/images/gallery/piedra-sinterizada/ps-escalera-panda.jpg";
import psRecamaraCal from "/images/gallery/piedra-sinterizada/ps-recamara-calacatta.jpg";
import psRecamaraMuro from "/images/gallery/piedra-sinterizada/ps-recamara-muro.jpg";
import psRecepcionBeige from "/images/gallery/piedra-sinterizada/ps-recepcion-beige.jpg";
import psSalaJuntas from "/images/gallery/piedra-sinterizada/ps-sala-juntas.jpg";

// Imágenes de Cuarzo
import cuarzoIslaCalacatta from "/images/gallery/cuarzo/cuarzo-isla-calacatta-blanco.jpg";
import cuarzoIslaNegro from "/images/gallery/cuarzo/cuarzo-isla-negro-vetas.jpg";
import cuarzoBacksplash from "/images/gallery/cuarzo/cuarzo-cubierta-backsplash.jpg";
import cuarzoCubiertaTarja from "/images/gallery/cuarzo/cuarzo-cubierta-blanco-tarja.jpg";
import cuarzoIslaWaterfall from "/images/gallery/cuarzo/cuarzo-isla-waterfall.jpg";
import cuarzoTexturaCalacatta from "/images/gallery/cuarzo/cuarzo-textura-calacatta.jpg";
import cuarzoTexturaVetas from "/images/gallery/cuarzo/cuarzo-textura-vetas.jpg";
import cuarzoCocinaMod from "/images/gallery/cuarzo/cuarzo-cocina-moderna-blanca.jpg";
import cuarzoNegroWaterfall from "/images/gallery/cuarzo/cuarzo-isla-negro-waterfall.jpg";
import cuarzoIslaParrilla from "/images/gallery/cuarzo/cuarzo-isla-parrilla.jpg";

// Imágenes de Porcelanato
import porcSalaPiso from "/images/gallery/porcelanato/porcelanato-sala-piso-blanco.jpg";
import porcSalaEscalera from "/images/gallery/porcelanato/porcelanato-sala-escalera.jpg";
import porcBoutiqueGris from "/images/gallery/porcelanato/porcelanato-boutique-gris.jpg";
import porcBanoTina from "/images/gallery/porcelanato/porcelanato-bano-negro-tina.jpg";
import porcBanoDorado1 from "/images/gallery/porcelanato/porcelanato-bano-dorado-1.jpg";
import porcBanoDorado2 from "/images/gallery/porcelanato/porcelanato-bano-dorado-2.jpg";
import porcLobbyCal from "/images/gallery/porcelanato/porcelanato-lobby-calacatta.jpg";

// Imágenes de Tarjas
import tarjaBlancaSubmontar from "/images/gallery/tarjas-hyst/tarja-blanca-submontar.png";
import tarjaNegraCocina from "/images/gallery/tarjas-hyst/tarja-negra-cocina.png";
import tarjaBlancaGrifo from "/images/gallery/tarjas-hyst/tarja-blanca-grifo-dorado.png";
import tarjaNegraAmbiente from "/images/gallery/tarjas-hyst/tarja-negra-ambiente.png";
import tarjaModelo7946g from "/images/gallery/tarjas-hyst/tarja-modelo-7946g-negra.jpg";
import tarjaModelo6845g from "/images/gallery/tarjas-hyst/tarja-modelo-6845g-blanca.jpg";

// Nuevas imágenes de galería general
import cocinaMarmolMadera from "/images/gallery/cocina-marmol-madera.jpg";
import salaPorcelanatoTravertino from "/images/gallery/sala-porcelanato-travertino.jpg";
import mesaCentroMarmolNegro from "/images/gallery/mesa-centro-marmol-negro.jpg";
import islaCalacattaGold from "/images/gallery/isla-calacatta-gold.jpg";
import mesaComedorNegroDorado from "/images/gallery/mesa-comedor-negro-dorado.jpg";
import fachadaPiedraSinterizada from "/images/gallery/fachada-piedra-sinterizada.png";
import comedorMarmolBlanco from "/images/gallery/comedor-marmol-blanco.jpg";
import mesaRedondaPatagonia from "/images/gallery/mesa-redonda-patagonia.jpg";
import islaNegroMarquinaEstufa from "/images/gallery/isla-negro-marquina-estufa.jpg";
import cocinaBacksplashOscuro from "/images/gallery/cocina-backsplash-oscuro.jpg";
import lavaboPiedraGris from "/images/gallery/lavabo-piedra-gris.jpg";
import cocinaIslaGrisMate from "/images/gallery/cocina-isla-gris-mate.jpg";
import cocinaCalacattaMadera from "/images/gallery/cocina-calacatta-madera.jpg";
import salaChimeneaMarmol from "/images/gallery/sala-chimenea-marmol.png";
import cocinaIslaBeigeModerna from "/images/gallery/cocina-isla-beige-moderna.png";
import cocinaGrisEmperador from "/images/gallery/cocina-gris-emperador.jpg";
import cocinaLateralNegro from "/images/gallery/cocina-lateral-negro.jpg";
import muroExteriorGrafito from "/images/gallery/muro-exterior-grafito.jpg";

// Imágenes de Mármol Natural
import marmolGrisVetasRosa from "/images/gallery/marmol/marmol-gris-vetas-rosa.jpg";
import marmolNegroVetasBlancas from "/images/gallery/marmol/marmol-negro-vetas-blancas.jpg";
import cocinaGranitoGris from "/images/gallery/marmol/cocina-granito-gris.jpg";
import placasMarmolTransporte from "/images/gallery/marmol/placas-marmol-transporte.jpg";
import bloquesMarmolGris from "/images/gallery/marmol/bloques-marmol-gris.jpg";
import bloqueMarmolCantera from "/images/gallery/marmol/bloque-marmol-cantera.jpg";
import placaMarmolNegroShowroom from "/images/gallery/marmol/placa-marmol-negro-showroom.jpg";
import travertinoBeigeP from "/images/gallery/marmol/travertino-beige-placa.jpg";
import marmolGrisClaroP from "/images/gallery/marmol/marmol-gris-claro-placa.jpg";

export type ProjectCategory = "all" | "piedra-sinterizada" | "cuarzo" | "porcelanato" | "tarjas" | "marmol";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  stoneModel: string;
  application: string;
  image: string;
  aspectRatio: "portrait" | "landscape" | "square";
  description: string;
  specs: {
    material: string;
    finish: string;
    area: string;
  };
}

export const projects: Project[] = [
  // ============ PIEDRA SINTERIZADA ============
  {
    id: "ps-bano-panda-1",
    title: "Baño Principal Panda White",
    category: "piedra-sinterizada",
    stoneModel: "Panda White",
    application: "Muros y Piso",
    image: psBanoPandaWhite,
    aspectRatio: "landscape",
    description: "Baño principal revestido en Panda White, creando un ambiente sereno con las vetas gris oscuro sobre fondo blanco.",
    specs: { material: "Panda White", finish: "Pulido", area: "24 m²" },
  },
  {
    id: "ps-bano-vanity-1",
    title: "Vanity Contemporáneo",
    category: "piedra-sinterizada",
    stoneModel: "Gris Premium",
    application: "Vanity",
    image: psBanoVanityGris,
    aspectRatio: "landscape",
    description: "Mueble de baño con cubierta y respaldo en piedra sinterizada gris, diseño minimalista con iluminación perimetral.",
    specs: { material: "Gris Premium", finish: "Mate", area: "6 m²" },
  },
  {
    id: "ps-cocina-isla-1",
    title: "Isla Cocina Calacatta",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Borghini",
    application: "Isla Central",
    image: psCocinaIslaCal,
    aspectRatio: "landscape",
    description: "Isla de cocina con cubierta waterfall en Calacatta Borghini, punto focal del espacio con vetas doradas.",
    specs: { material: "Calacatta Borghini", finish: "Pulido", area: "10 m²" },
  },
  {
    id: "ps-cocina-oscura-1",
    title: "Cocina Negro Marquina",
    category: "piedra-sinterizada",
    stoneModel: "Negro Marquina",
    application: "Cubierta y Backsplash",
    image: psCocinaOscura,
    aspectRatio: "landscape",
    description: "Cocina de diseño con cubierta oscura y vetas blancas, contraste sofisticado con gabinetes oscuros.",
    specs: { material: "Negro Marquina", finish: "Satinado", area: "14 m²" },
  },
  {
    id: "ps-escalera-lobby-1",
    title: "Lobby Escaleras Premium",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Gold",
    application: "Escaleras y Muros",
    image: psEscaleraLobby,
    aspectRatio: "portrait",
    description: "Escalera y revestimiento de lobby en Calacatta Gold, diseño book-match para continuidad visual impactante.",
    specs: { material: "Calacatta Gold", finish: "Pulido", area: "45 m²" },
  },
  {
    id: "ps-escalera-panda-1",
    title: "Escalera Residencial",
    category: "piedra-sinterizada",
    stoneModel: "Panda White",
    application: "Escaleras",
    image: psEscaleraPanda,
    aspectRatio: "portrait",
    description: "Escalera con huellas y muros en Panda White, elegancia atemporal con barandal de cristal.",
    specs: { material: "Panda White", finish: "Pulido", area: "28 m²" },
  },
  {
    id: "ps-recamara-cal-1",
    title: "Recámara Principal",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Belly",
    application: "Muro Cabecera",
    image: psRecamaraCal,
    aspectRatio: "landscape",
    description: "Muro de cabecera en Calacatta Belly con iluminación indirecta, creando un ambiente de hotel boutique.",
    specs: { material: "Calacatta Belly", finish: "Natural", area: "12 m²" },
  },
  {
    id: "ps-recamara-muro-1",
    title: "Muro Accent Recámara",
    category: "piedra-sinterizada",
    stoneModel: "Alpine White",
    application: "Muro Focal",
    image: psRecamaraMuro,
    aspectRatio: "landscape",
    description: "Muro focal en recámara con piedra sinterizada de piso a techo, minimalismo sofisticado.",
    specs: { material: "Alpine White", finish: "Mate", area: "15 m²" },
  },
  {
    id: "ps-recepcion-1",
    title: "Recepción Corporativa",
    category: "piedra-sinterizada",
    stoneModel: "Beige Premium",
    application: "Mostrador",
    image: psRecepcionBeige,
    aspectRatio: "landscape",
    description: "Mostrador de recepción en tonos beige con acabado premium, proyecta profesionalismo y calidez.",
    specs: { material: "Beige Premium", finish: "Satinado", area: "8 m²" },
  },
  {
    id: "ps-sala-juntas-1",
    title: "Sala de Juntas",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Gold",
    application: "Muro y Credenza",
    image: psSalaJuntas,
    aspectRatio: "landscape",
    description: "Sala de juntas ejecutiva con muro y credenza en Calacatta Gold, ambiente de alta dirección.",
    specs: { material: "Calacatta Gold", finish: "Pulido", area: "20 m²" },
  },

  // ============ CUARZO ============
  {
    id: "cuarzo-isla-cal-1",
    title: "Isla Calacatta Blanco",
    category: "cuarzo",
    stoneModel: "Calacatta Blanco",
    application: "Isla Cocina",
    image: cuarzoIslaCalacatta,
    aspectRatio: "landscape",
    description: "Isla central de cocina en cuarzo Calacatta Blanco con vetas suaves, elegancia contemporánea.",
    specs: { material: "Calacatta Blanco", finish: "Pulido", area: "6 m²" },
  },
  {
    id: "cuarzo-isla-negro-1",
    title: "Cubierta Negro Vetas",
    category: "cuarzo",
    stoneModel: "Negro Andromeda",
    application: "Cubierta",
    image: cuarzoIslaNegro,
    aspectRatio: "landscape",
    description: "Cubierta de cocina en cuarzo negro con vetas blancas dramáticas, contraste sofisticado.",
    specs: { material: "Negro Andromeda", finish: "Pulido", area: "8 m²" },
  },
  {
    id: "cuarzo-backsplash-1",
    title: "Backsplash Integral",
    category: "cuarzo",
    stoneModel: "Blanco Absoluto",
    application: "Backsplash",
    image: cuarzoBacksplash,
    aspectRatio: "landscape",
    description: "Cubierta y backsplash continuo en cuarzo blanco, limpieza visual y fácil mantenimiento.",
    specs: { material: "Blanco Absoluto", finish: "Pulido", area: "10 m²" },
  },
  {
    id: "cuarzo-cubierta-tarja-1",
    title: "Cubierta con Tarja",
    category: "cuarzo",
    stoneModel: "Blanco Andromeda",
    application: "Cubierta Cocina",
    image: cuarzoCubiertaTarja,
    aspectRatio: "landscape",
    description: "Cubierta blanca con tarja submontar, diseño limpio y funcional para cocina moderna.",
    specs: { material: "Blanco Andromeda", finish: "Pulido", area: "5 m²" },
  },
  {
    id: "cuarzo-waterfall-1",
    title: "Isla Waterfall",
    category: "cuarzo",
    stoneModel: "Calacatta Imperial",
    application: "Isla Waterfall",
    image: cuarzoIslaWaterfall,
    aspectRatio: "landscape",
    description: "Isla con diseño waterfall en cuarzo Calacatta, efecto cascada en ambos lados para mayor impacto.",
    specs: { material: "Calacatta Imperial", finish: "Pulido", area: "9 m²" },
  },
  {
    id: "cuarzo-textura-1",
    title: "Textura Calacatta Premium",
    category: "cuarzo",
    stoneModel: "Calacatta Premium",
    application: "Cubierta",
    image: cuarzoTexturaCalacatta,
    aspectRatio: "square",
    description: "Detalle de la textura y vetas del cuarzo Calacatta Premium, calidad insuperable.",
    specs: { material: "Calacatta Premium", finish: "Pulido", area: "N/A" },
  },
  {
    id: "cuarzo-textura-vetas-1",
    title: "Vetas Naturales",
    category: "cuarzo",
    stoneModel: "Cuarzo Vetado",
    application: "Muestra",
    image: cuarzoTexturaVetas,
    aspectRatio: "square",
    description: "Detalle de las vetas naturales en cuarzo premium, cada pieza es única.",
    specs: { material: "Cuarzo Vetado", finish: "Pulido", area: "N/A" },
  },
  {
    id: "cuarzo-cocina-mod-1",
    title: "Cocina Moderna Blanca",
    category: "cuarzo",
    stoneModel: "Blanco Puro",
    application: "Cubierta Completa",
    image: cuarzoCocinaMod,
    aspectRatio: "landscape",
    description: "Cocina completa con cubierta y backsplash en cuarzo blanco puro, diseño minimalista europeo.",
    specs: { material: "Blanco Puro", finish: "Pulido", area: "12 m²" },
  },
  {
    id: "cuarzo-negro-waterfall-1",
    title: "Negro Waterfall",
    category: "cuarzo",
    stoneModel: "Negro Imperial",
    application: "Isla Waterfall",
    image: cuarzoNegroWaterfall,
    aspectRatio: "landscape",
    description: "Isla waterfall en cuarzo negro con vetas blancas, drama y elegancia en cada detalle.",
    specs: { material: "Negro Imperial", finish: "Pulido", area: "8 m²" },
  },
  {
    id: "cuarzo-parrilla-1",
    title: "Isla con Parrilla",
    category: "cuarzo",
    stoneModel: "Calacatta Blanco",
    application: "Isla Cocina",
    image: cuarzoIslaParrilla,
    aspectRatio: "landscape",
    description: "Isla de cocina con parrilla integrada y cubierta en cuarzo Calacatta, funcionalidad premium.",
    specs: { material: "Calacatta Blanco", finish: "Pulido", area: "7 m²" },
  },

  // ============ PORCELANATO ============
  {
    id: "porc-sala-piso-1",
    title: "Sala Piso Blanco",
    category: "porcelanato",
    stoneModel: "Porcelanato Blanco",
    application: "Piso",
    image: porcSalaPiso,
    aspectRatio: "landscape",
    description: "Sala principal con piso de porcelanato blanco gran formato, amplitud visual y luminosidad.",
    specs: { material: "Porcelanato Blanco", finish: "Pulido", area: "65 m²" },
  },
  {
    id: "porc-sala-escalera-1",
    title: "Sala y Escalera",
    category: "porcelanato",
    stoneModel: "Porcelanato Premium",
    application: "Piso y Escalera",
    image: porcSalaEscalera,
    aspectRatio: "portrait",
    description: "Espacio integrado con porcelanato continuo en piso y escalera, fluidez arquitectónica.",
    specs: { material: "Porcelanato Premium", finish: "Satinado", area: "85 m²" },
  },
  {
    id: "porc-boutique-1",
    title: "Boutique Gris",
    category: "porcelanato",
    stoneModel: "Porcelanato Gris",
    application: "Piso Comercial",
    image: porcBoutiqueGris,
    aspectRatio: "landscape",
    description: "Local comercial con piso de porcelanato gris, resistencia y elegancia para alto tráfico.",
    specs: { material: "Porcelanato Gris", finish: "Mate", area: "120 m²" },
  },
  {
    id: "porc-bano-tina-1",
    title: "Baño Negro Tina",
    category: "porcelanato",
    stoneModel: "Porcelanato Negro",
    application: "Muros y Piso",
    image: porcBanoTina,
    aspectRatio: "portrait",
    description: "Baño de diseño con porcelanato negro brillante, ambiente dramático con tina exenta.",
    specs: { material: "Porcelanato Negro", finish: "Brillante", area: "28 m²" },
  },
  {
    id: "porc-bano-dorado-1",
    title: "Baño Dorado Lujo",
    category: "porcelanato",
    stoneModel: "Porcelanato Dorado",
    application: "Muros",
    image: porcBanoDorado1,
    aspectRatio: "portrait",
    description: "Baño lujoso con acentos dorados y porcelanato mármol, opulencia sofisticada.",
    specs: { material: "Porcelanato Dorado", finish: "Brillante", area: "22 m²" },
  },
  {
    id: "porc-bano-dorado-2",
    title: "Vanity Dorado",
    category: "porcelanato",
    stoneModel: "Porcelanato Calacatta",
    application: "Vanity y Muros",
    image: porcBanoDorado2,
    aspectRatio: "portrait",
    description: "Vanity con revestimiento en porcelanato Calacatta y accesorios dorados, elegancia atemporal.",
    specs: { material: "Porcelanato Calacatta", finish: "Pulido", area: "18 m²" },
  },
  {
    id: "porc-lobby-cal-1",
    title: "Lobby Calacatta",
    category: "porcelanato",
    stoneModel: "Porcelanato Calacatta",
    application: "Piso Lobby",
    image: porcLobbyCal,
    aspectRatio: "landscape",
    description: "Lobby residencial con piso de porcelanato Calacatta gran formato, primera impresión impactante.",
    specs: { material: "Porcelanato Calacatta", finish: "Pulido", area: "95 m²" },
  },

  // ============ TARJAS HYST ============
  {
    id: "tarja-blanca-1",
    title: "Tarja Blanca Submontar",
    category: "tarjas",
    stoneModel: "HYST 6845G",
    application: "Cocina",
    image: tarjaBlancaSubmontar,
    aspectRatio: "landscape",
    description: "Tarja HYST blanca con instalación submontar, diseño limpio que se integra perfectamente con la cubierta.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "N/A" },
  },
  {
    id: "tarja-negra-cocina-1",
    title: "Tarja Negra Cocina",
    category: "tarjas",
    stoneModel: "HYST 7946G",
    application: "Cocina",
    image: tarjaNegraCocina,
    aspectRatio: "landscape",
    description: "Tarja HYST negra en ambiente de cocina, elegancia oscura con resistencia superior.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "N/A" },
  },
  {
    id: "tarja-blanca-grifo-1",
    title: "Tarja con Grifo Dorado",
    category: "tarjas",
    stoneModel: "HYST 6845G",
    application: "Cocina",
    image: tarjaBlancaGrifo,
    aspectRatio: "landscape",
    description: "Tarja blanca HYST combinada con grifo dorado, mezcla perfecta de funcionalidad y lujo.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "N/A" },
  },
  {
    id: "tarja-negra-amb-1",
    title: "Tarja Negra Ambiente",
    category: "tarjas",
    stoneModel: "HYST Serie Negra",
    application: "Cocina Premium",
    image: tarjaNegraAmbiente,
    aspectRatio: "landscape",
    description: "Vista de ambiente con tarja negra HYST, integración perfecta en cocina de diseño.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "N/A" },
  },
  {
    id: "tarja-7946g-1",
    title: "Modelo 7946G Negra",
    category: "tarjas",
    stoneModel: "HYST 7946G",
    application: "Cocina",
    image: tarjaModelo7946g,
    aspectRatio: "landscape",
    description: "Tarja HYST modelo 7946G en negro, doble tina con escurridor integrado.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "79x46 cm" },
  },
  {
    id: "tarja-6845g-1",
    title: "Modelo 6845G Blanca",
    category: "tarjas",
    stoneModel: "HYST 6845G",
    application: "Cocina",
    image: tarjaModelo6845g,
    aspectRatio: "landscape",
    description: "Tarja HYST modelo 6845G en blanco, diseño compacto ideal para cualquier cocina.",
    specs: { material: "Granito Compuesto", finish: "Mate", area: "68x45 cm" },
  },

  // ============ NUEVOS PROYECTOS GALERÍA GENERAL ============
  {
    id: "cocina-marmol-madera-1",
    title: "Cocina Mármol y Madera",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Viola",
    application: "Isla y Backsplash",
    image: cocinaMarmolMadera,
    aspectRatio: "portrait",
    description: "Cocina de diseño con isla y backsplash en mármol Calacatta Viola, combinada con gabinetes de madera natural.",
    specs: { material: "Calacatta Viola", finish: "Pulido", area: "18 m²" },
  },
  {
    id: "sala-travertino-1",
    title: "Sala Travertino Moderno",
    category: "porcelanato",
    stoneModel: "Travertino Premium",
    application: "Piso y Muros",
    image: salaPorcelanatoTravertino,
    aspectRatio: "landscape",
    description: "Sala contemporánea con porcelanato travertino de piso a techo, ambiente cálido y sofisticado.",
    specs: { material: "Travertino Premium", finish: "Natural", area: "75 m²" },
  },
  {
    id: "mesa-centro-negra-1",
    title: "Mesa de Centro Mármol Negro",
    category: "piedra-sinterizada",
    stoneModel: "Negro Marquina",
    application: "Mobiliario",
    image: mesaCentroMarmolNegro,
    aspectRatio: "square",
    description: "Mesa de centro en mármol negro con diseño escultural, pieza de arte funcional para sala.",
    specs: { material: "Negro Marquina", finish: "Pulido", area: "1.5 m²" },
  },
  {
    id: "isla-calacatta-gold-1",
    title: "Isla Calacatta Gold Premium",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Gold",
    application: "Isla Central",
    image: islaCalacattaGold,
    aspectRatio: "landscape",
    description: "Isla de cocina monumental en Calacatta Gold con vetas doradas, punto focal del espacio gourmet.",
    specs: { material: "Calacatta Gold", finish: "Pulido", area: "12 m²" },
  },
  {
    id: "mesa-comedor-negro-1",
    title: "Mesa Comedor Negro Laurent",
    category: "piedra-sinterizada",
    stoneModel: "Negro Laurent",
    application: "Mesa Comedor",
    image: mesaComedorNegroDorado,
    aspectRatio: "landscape",
    description: "Mesa de comedor en piedra sinterizada negra con vetas doradas, elegancia para reuniones memorables.",
    specs: { material: "Negro Laurent", finish: "Pulido", area: "4 m²" },
  },
  {
    id: "fachada-ps-1",
    title: "Fachada Piedra Sinterizada",
    category: "piedra-sinterizada",
    stoneModel: "Pietra Grey",
    application: "Fachada Exterior",
    image: fachadaPiedraSinterizada,
    aspectRatio: "landscape",
    description: "Fachada arquitectónica en piedra sinterizada con diseño book-match, resistencia y estética exterior.",
    specs: { material: "Pietra Grey", finish: "Natural", area: "45 m²" },
  },
  {
    id: "comedor-marmol-blanco-1",
    title: "Comedor Mesa Mármol Blanco",
    category: "piedra-sinterizada",
    stoneModel: "Statuario",
    application: "Mesa Comedor",
    image: comedorMarmolBlanco,
    aspectRatio: "portrait",
    description: "Mesa de comedor ovalada en mármol Statuario con cocina integrada, diseño europeo contemporáneo.",
    specs: { material: "Statuario", finish: "Pulido", area: "3 m²" },
  },
  {
    id: "mesa-redonda-patagonia-1",
    title: "Mesa Redonda Patagonia",
    category: "piedra-sinterizada",
    stoneModel: "Patagonia",
    application: "Mesa Comedor",
    image: mesaRedondaPatagonia,
    aspectRatio: "square",
    description: "Mesa redonda en piedra Patagonia con vetas dramáticas, pieza central para comedor exclusivo.",
    specs: { material: "Patagonia", finish: "Pulido", area: "2.5 m²" },
  },
  {
    id: "isla-negro-estufa-1",
    title: "Isla Negro con Estufa",
    category: "cuarzo",
    stoneModel: "Negro Marquina",
    application: "Isla con Estufa",
    image: islaNegroMarquinaEstufa,
    aspectRatio: "portrait",
    description: "Isla de cocina en cuarzo negro con estufa integrada, diseño waterfall impactante.",
    specs: { material: "Negro Marquina", finish: "Mate", area: "6 m²" },
  },
  {
    id: "cocina-backsplash-oscuro-1",
    title: "Cocina Backsplash Oscuro",
    category: "piedra-sinterizada",
    stoneModel: "Grafite",
    application: "Cubierta y Backsplash",
    image: cocinaBacksplashOscuro,
    aspectRatio: "portrait",
    description: "Cocina moderna con cubierta y backsplash en piedra sinterizada oscura, contraste con madera natural.",
    specs: { material: "Grafite", finish: "Satinado", area: "10 m²" },
  },
  {
    id: "lavabo-piedra-gris-1",
    title: "Lavabo Piedra Gris",
    category: "piedra-sinterizada",
    stoneModel: "Pietra Grey",
    application: "Lavabo Integral",
    image: lavaboPiedraGris,
    aspectRatio: "portrait",
    description: "Lavabo integral tallado en piedra gris con vetas blancas, diseño minimalista con grifo de techo.",
    specs: { material: "Pietra Grey", finish: "Pulido", area: "0.5 m²" },
  },
  {
    id: "cocina-isla-gris-mate-1",
    title: "Cocina Isla Gris Mate",
    category: "piedra-sinterizada",
    stoneModel: "Grafite Mate",
    application: "Isla Central",
    image: cocinaIslaGrisMate,
    aspectRatio: "portrait",
    description: "Cocina moderna con isla central en piedra sinterizada gris mate, estufa integrada y diseño minimalista.",
    specs: { material: "Grafite Mate", finish: "Mate", area: "8 m²" },
  },
  {
    id: "cocina-calacatta-madera-1",
    title: "Cocina Calacatta y Madera",
    category: "piedra-sinterizada",
    stoneModel: "Calacatta Oro",
    application: "Backsplash",
    image: cocinaCalacattaMadera,
    aspectRatio: "landscape",
    description: "Cocina con backsplash en Calacatta Oro combinado con gabinetes de madera, estilo cálido y elegante.",
    specs: { material: "Calacatta Oro", finish: "Pulido", area: "6 m²" },
  },
  {
    id: "sala-chimenea-marmol-1",
    title: "Sala con Chimenea Mármol",
    category: "porcelanato",
    stoneModel: "Fior di Bosco",
    application: "Muro Chimenea",
    image: salaChimeneaMarmol,
    aspectRatio: "landscape",
    description: "Sala de estar con muro de chimenea en porcelanato gris, diseño contemporáneo con estantería integrada.",
    specs: { material: "Fior di Bosco", finish: "Pulido", area: "18 m²" },
  },
  {
    id: "cocina-isla-beige-1",
    title: "Cocina Isla Beige Moderna",
    category: "cuarzo",
    stoneModel: "Crema Marfil",
    application: "Isla y Backsplash",
    image: cocinaIslaBeigeModerna,
    aspectRatio: "square",
    description: "Cocina abierta con isla waterfall en cuarzo beige, combinación perfecta con madera clara y negro.",
    specs: { material: "Crema Marfil", finish: "Pulido", area: "14 m²" },
  },
  {
    id: "cocina-gris-emperador-1",
    title: "Cocina Gris Emperador",
    category: "piedra-sinterizada",
    stoneModel: "Gris Emperador",
    application: "Cubierta y Backsplash",
    image: cocinaGrisEmperador,
    aspectRatio: "portrait",
    description: "Cocina con cubierta y backsplash continuo en Gris Emperador, grifo de cobre como acento de lujo.",
    specs: { material: "Gris Emperador", finish: "Pulido", area: "8 m²" },
  },
  {
    id: "cocina-lateral-negro-1",
    title: "Cocina Lateral Negro Mate",
    category: "piedra-sinterizada",
    stoneModel: "Negro Mate",
    application: "Lateral y Cubierta",
    image: cocinaLateralNegro,
    aspectRatio: "portrait",
    description: "Detalle de cocina con lateral waterfall en piedra sinterizada negra mate, estilo industrial moderno.",
    specs: { material: "Negro Mate", finish: "Mate", area: "4 m²" },
  },
  {
    id: "muro-exterior-grafito-1",
    title: "Muro Exterior Grafito",
    category: "piedra-sinterizada",
    stoneModel: "Grafito Premium",
    application: "Muro Exterior",
    image: muroExteriorGrafito,
    aspectRatio: "portrait",
    description: "Muro de acento exterior en piedra sinterizada grafito, resistencia y elegancia para fachadas.",
    specs: { material: "Grafito Premium", finish: "Natural", area: "12 m²" },
  },

  // ============ MÁRMOL NATURAL ============
  {
    id: "marmol-gris-rosa-1",
    title: "Mármol Gris con Vetas Rosa",
    category: "marmol",
    stoneModel: "Gris Rosa",
    application: "Textura Placa",
    image: marmolGrisVetasRosa,
    aspectRatio: "landscape",
    description: "Placa de mármol gris con delicadas vetas rosa y blancas, textura natural única.",
    specs: { material: "Mármol Gris Rosa", finish: "Pulido", area: "N/A" },
  },
  {
    id: "marmol-negro-vetas-1",
    title: "Mármol Negro Vetas Blancas",
    category: "marmol",
    stoneModel: "Negro Marquina",
    application: "Textura Placa",
    image: marmolNegroVetasBlancas,
    aspectRatio: "landscape",
    description: "Elegante mármol negro con vetas blancas pronunciadas, ideal para espacios sofisticados.",
    specs: { material: "Negro Marquina", finish: "Pulido", area: "N/A" },
  },
  {
    id: "marmol-cocina-granito-1",
    title: "Cubierta Granito Gris",
    category: "marmol",
    stoneModel: "Granito Gris",
    application: "Cubierta Cocina",
    image: cocinaGranitoGris,
    aspectRatio: "landscape",
    description: "Cubierta de cocina en granito gris con tarja integrada, resistencia y belleza natural.",
    specs: { material: "Granito Gris", finish: "Pulido", area: "6 m²" },
  },
  {
    id: "marmol-placas-transporte-1",
    title: "Placas de Mármol en Transporte",
    category: "marmol",
    stoneModel: "Mármoles Varios",
    application: "Almacén y Logística",
    image: placasMarmolTransporte,
    aspectRatio: "landscape",
    description: "Placas de mármol de alta calidad listas para envío, variedad de tonos y vetas.",
    specs: { material: "Mármol Premium", finish: "Sin procesar", area: "N/A" },
  },
  {
    id: "marmol-bloques-gris-1",
    title: "Bloques de Mármol Gris",
    category: "marmol",
    stoneModel: "Mármol Gris",
    application: "Materia Prima",
    image: bloquesMarmolGris,
    aspectRatio: "square",
    description: "Bloques de mármol gris en almacén, listos para corte y procesamiento.",
    specs: { material: "Mármol Gris", finish: "Natural", area: "N/A" },
  },
  {
    id: "marmol-bloque-cantera-1",
    title: "Bloque en Cantera",
    category: "marmol",
    stoneModel: "Mármol Blanco",
    application: "Extracción Cantera",
    image: bloqueMarmolCantera,
    aspectRatio: "landscape",
    description: "Bloque de mármol blanco recién extraído de cantera, vetas naturales únicas.",
    specs: { material: "Mármol Blanco", finish: "Natural", area: "N/A" },
  },
  {
    id: "marmol-negro-showroom-1",
    title: "Placa Negro en Showroom",
    category: "marmol",
    stoneModel: "Negro Marquina Premium",
    application: "Exhibición Showroom",
    image: placaMarmolNegroShowroom,
    aspectRatio: "landscape",
    description: "Placa completa de mármol negro con vetas blancas dramáticas en exhibición.",
    specs: { material: "Negro Marquina Premium", finish: "Pulido", area: "5.12 m²" },
  },
  {
    id: "marmol-travertino-beige-1",
    title: "Travertino Beige",
    category: "marmol",
    stoneModel: "Travertino",
    application: "Placa en Almacén",
    image: travertinoBeigeP,
    aspectRatio: "portrait",
    description: "Placa de travertino beige con vetas horizontales naturales, calidez mediterránea.",
    specs: { material: "Travertino Beige", finish: "Natural", area: "N/A" },
  },
  {
    id: "marmol-gris-claro-1",
    title: "Mármol Gris Claro",
    category: "marmol",
    stoneModel: "Gris Claro Premium",
    application: "Placa Lista",
    image: marmolGrisClaroP,
    aspectRatio: "landscape",
    description: "Placa de mármol gris claro con suaves vetas, versatilidad para múltiples aplicaciones.",
    specs: { material: "Gris Claro Premium", finish: "Pulido", area: "N/A" },
  },
];

export const categories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "piedra-sinterizada", label: "Piedra Sinterizada" },
  { id: "cuarzo", label: "Cuarzo" },
  { id: "porcelanato", label: "Porcelanato" },
  { id: "tarjas", label: "Tarjas HYST" },
  { id: "marmol", label: "Mármol Natural" },
];
