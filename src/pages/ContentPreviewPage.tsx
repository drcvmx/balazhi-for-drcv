import { useState } from "react";
import { Helmet } from "react-helmet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, Copy, Check, Lightbulb, FileImage, Target, Users, TrendingUp, Megaphone, Gift, Heart, Sparkles, Sun, Leaf, ShoppingBag, Award, PartyPopper, DollarSign, MessageSquare, UserPlus, Instagram, Search, Globe, Phone, Mail, Building2, User, ArrowRight, CircleDot, Facebook, Send, Clock, CheckCheck, Link2, Music2 } from "lucide-react";
import { motion } from "framer-motion";
import logoBalazhi from "@/assets/logo-balazhi.png";

type MenuSection = "estrategia" | "contenido" | "paidMedia" | "crmMensajes" | "crmLeads";

const menuItems = [
  { id: "estrategia" as MenuSection, label: "ESTRATEGIA", icon: Lightbulb },
  { id: "contenido" as MenuSection, label: "CONTENIDO", icon: FileImage },
  { id: "paidMedia" as MenuSection, label: "PAID MEDIA", icon: DollarSign },
  { id: "crmMensajes" as MenuSection, label: "CRM (MENSAJES)", icon: MessageSquare },
  { id: "crmLeads" as MenuSection, label: "CRM LEADS", icon: UserPlus },
];

// Communication Plan Data for 2026
interface CommunicationItem {
  id: string;
  title: string;
  description: string;
  objective: string;
  channels: string[];
  contentTypes: string[];
  kpis: string[];
  status: "planificado" | "en-curso" | "completado";
}

interface MonthPlan {
  id: string;
  month: string;
  theme: string;
  icon: React.ElementType;
  items: CommunicationItem[];
}

const communicationPlan2026: MonthPlan[] = [
  {
    id: "enero",
    month: "Enero",
    theme: "Año Nuevo, Proyectos Nuevos",
    icon: PartyPopper,
    items: [
      {
        id: "ene-1",
        title: "Campaña Año Nuevo",
        description: "Lanzamiento de mensaje de bienvenida 2026 y presentación de novedades del catálogo.",
        objective: "Generar awareness y posicionar la marca como líder en innovación.",
        channels: ["Instagram", "Facebook", "LinkedIn", "Email"],
        contentTypes: ["Historias", "Feed 4:5", "Newsletter"],
        kpis: ["Alcance +30%", "Engagement 5%", "Leads 50"],
        status: "planificado",
      },
      {
        id: "ene-2",
        title: "Guía de Tendencias 2026",
        description: "Contenido educativo sobre tendencias en materiales y diseño de interiores.",
        objective: "Posicionar como expertos y generar leads cualificados.",
        channels: ["Blog", "LinkedIn", "Pinterest"],
        contentTypes: ["Artículo", "Carrusel", "Infografía"],
        kpis: ["Descargas 200", "Shares 100", "Tiempo lectura 4min"],
        status: "planificado",
      },
    ],
  },
  {
    id: "febrero",
    month: "Febrero",
    theme: "San Valentín & Hogares con Amor",
    icon: Heart,
    items: [
      {
        id: "feb-1",
        title: "Campaña San Valentín",
        description: "Contenido emocional enfocado en crear espacios que enamoran.",
        objective: "Conectar emocionalmente y aumentar engagement.",
        channels: ["Instagram", "TikTok", "Facebook"],
        contentTypes: ["Reels", "Historias", "UGC"],
        kpis: ["Engagement 8%", "Shares 500", "Saves 300"],
        status: "planificado",
      },
      {
        id: "feb-2",
        title: "Promoción Parejas Arquitectos",
        description: "Descuentos especiales para proyectos de pareja o despachos.",
        objective: "Incrementar ventas B2B y fidelización.",
        channels: ["Email", "LinkedIn", "WhatsApp Business"],
        contentTypes: ["Email", "Post", "Flyer Digital"],
        kpis: ["Conversión 3%", "Revenue +15%", "Nuevos clientes 20"],
        status: "planificado",
      },
    ],
  },
  {
    id: "marzo",
    month: "Marzo",
    theme: "Expo CIHAC Preparación",
    icon: Target,
    items: [
      {
        id: "mar-1",
        title: "Pre-Expo CIHAC",
        description: "Contenido de anticipación para la expo, invitaciones y sneak peeks.",
        objective: "Maximizar asistencia al stand y generar citas.",
        channels: ["Email", "LinkedIn", "Instagram"],
        contentTypes: ["Invitaciones", "Countdown", "Behind Scenes"],
        kpis: ["Registros 300", "Citas agendadas 50", "Alcance 100K"],
        status: "planificado",
      },
      {
        id: "mar-2",
        title: "Día de la Mujer",
        description: "Homenaje a mujeres arquitectas y diseñadoras que trabajan con Balazhi.",
        objective: "RSE y conexión con comunidad profesional femenina.",
        channels: ["Instagram", "LinkedIn", "Blog"],
        contentTypes: ["Testimoniales", "Video", "Artículo"],
        kpis: ["Engagement 10%", "Menciones 200", "PR pickups 5"],
        status: "planificado",
      },
    ],
  },
  {
    id: "abril",
    month: "Abril",
    theme: "Primavera & Renovación",
    icon: Sparkles,
    items: [
      {
        id: "abr-1",
        title: "Campaña Primavera",
        description: "Renovación de espacios con la llegada de la primavera.",
        objective: "Impulsar proyectos de remodelación residencial.",
        channels: ["Instagram", "Pinterest", "Google Ads"],
        contentTypes: ["Inspiración", "Before/After", "Tips"],
        kpis: ["Leads 80", "CTR 4%", "Cotizaciones 40"],
        status: "planificado",
      },
      {
        id: "abr-2",
        title: "Webinar Tendencias",
        description: "Evento online sobre tendencias en cocinas y baños 2026.",
        objective: "Educación y generación de leads cualificados.",
        channels: ["Zoom", "LinkedIn", "Email"],
        contentTypes: ["Webinar", "Replay", "Slides"],
        kpis: ["Asistentes 150", "Leads 100", "NPS 8.5"],
        status: "planificado",
      },
    ],
  },
  {
    id: "mayo",
    month: "Mayo",
    theme: "Día de las Madres",
    icon: Gift,
    items: [
      {
        id: "may-1",
        title: "Campaña Día de las Madres",
        description: "Cocinas de ensueño para mamá: promoción especial en cuarzos.",
        objective: "Incrementar ventas estacionales y awareness.",
        channels: ["Meta Ads", "Google Ads", "Email"],
        contentTypes: ["Ads", "Landing Page", "Email Sequence"],
        kpis: ["ROAS 4x", "Ventas +25%", "Leads 120"],
        status: "planificado",
      },
      {
        id: "may-2",
        title: "Testimoniales Madres Arquitectas",
        description: "Serie de contenido con madres profesionales del diseño.",
        objective: "Humanizar la marca y generar conexión.",
        channels: ["Instagram", "YouTube", "TikTok"],
        contentTypes: ["Video Series", "Reels", "Podcast"],
        kpis: ["Views 50K", "Engagement 7%", "Shares 400"],
        status: "planificado",
      },
    ],
  },
  {
    id: "junio",
    month: "Junio",
    theme: "Día del Padre & Mid-Year",
    icon: Users,
    items: [
      {
        id: "jun-1",
        title: "Campaña Día del Padre",
        description: "Proyectos de terrazas y áreas de asador con piedra sinterizada.",
        objective: "Expandir uso de productos a exteriores.",
        channels: ["Instagram", "Facebook", "YouTube"],
        contentTypes: ["Video", "Carrusel", "Tutorial"],
        kpis: ["Engagement 6%", "Leads exteriores 60", "Ventas +20%"],
        status: "planificado",
      },
      {
        id: "jun-2",
        title: "Reporte Mid-Year",
        description: "Análisis de resultados Q1-Q2 y ajustes estratégicos.",
        objective: "Optimización de estrategia para H2.",
        channels: ["Interno", "LinkedIn"],
        contentTypes: ["Reporte", "Infografía", "Post"],
        kpis: ["KPIs cumplidos 80%", "ROI general 3.5x"],
        status: "planificado",
      },
    ],
  },
  {
    id: "julio",
    month: "Julio",
    theme: "Verano & Proyectos de Vacaciones",
    icon: Sun,
    items: [
      {
        id: "jul-1",
        title: "Campaña Verano",
        description: "Proyectos de casas de playa y fin de semana con materiales resistentes.",
        objective: "Captar proyectos de segunda residencia.",
        channels: ["Instagram", "Pinterest", "Arquitectos Partners"],
        contentTypes: ["Inspiración", "Casos de Éxito", "Guía"],
        kpis: ["Leads premium 40", "Proyectos cerrados 10"],
        status: "planificado",
      },
      {
        id: "jul-2",
        title: "Programa Referidos",
        description: "Lanzamiento de programa de referidos para arquitectos.",
        objective: "Crecimiento orgánico y fidelización.",
        channels: ["Email", "WhatsApp", "Landing"],
        contentTypes: ["Programa", "Email Sequence", "Flyer"],
        kpis: ["Arquitectos inscritos 100", "Referidos 50"],
        status: "planificado",
      },
    ],
  },
  {
    id: "agosto",
    month: "Agosto",
    theme: "Back to Business",
    icon: TrendingUp,
    items: [
      {
        id: "ago-1",
        title: "Regreso a Proyectos",
        description: "Campaña para retomar proyectos post-vacaciones.",
        objective: "Reactivar pipeline de ventas.",
        channels: ["Email", "LinkedIn", "Retargeting"],
        contentTypes: ["Email", "Ads", "Contenido"],
        kpis: ["Reactivación 30%", "Leads retomados 80"],
        status: "planificado",
      },
      {
        id: "ago-2",
        title: "Nuevo Catálogo Digital",
        description: "Lanzamiento de catálogo interactivo 2026-2027.",
        objective: "Herramienta de ventas y branding.",
        channels: ["Web", "Email", "Showroom"],
        contentTypes: ["Catálogo Digital", "Video Launch", "Email"],
        kpis: ["Descargas 500", "Tiempo interacción 5min"],
        status: "planificado",
      },
    ],
  },
  {
    id: "septiembre",
    month: "Septiembre",
    theme: "Fiestas Patrias & Orgullo Mexicano",
    icon: Award,
    items: [
      {
        id: "sep-1",
        title: "Campaña Fiestas Patrias",
        description: "Orgullo mexicano: piedra natural de cantera mexicana.",
        objective: "Posicionar línea de piedra natural nacional.",
        channels: ["Instagram", "TikTok", "Radio"],
        contentTypes: ["Video", "Historias", "Spot"],
        kpis: ["Alcance 200K", "Ventas piedra natural +40%"],
        status: "planificado",
      },
      {
        id: "sep-2",
        title: "Expo Arquine",
        description: "Participación y contenido para Expo Arquine.",
        objective: "Networking y leads B2B premium.",
        channels: ["LinkedIn", "Instagram", "Email"],
        contentTypes: ["Cobertura", "Networking", "Follow-up"],
        kpis: ["Contactos 200", "Citas 30", "Proyectos 5"],
        status: "planificado",
      },
    ],
  },
  {
    id: "octubre",
    month: "Octubre",
    theme: "Día de Muertos & Tradición",
    icon: Leaf,
    items: [
      {
        id: "oct-1",
        title: "Campaña Día de Muertos",
        description: "Contenido cultural celebrando tradiciones mexicanas.",
        objective: "Conexión cultural y engagement.",
        channels: ["Instagram", "TikTok", "Showroom"],
        contentTypes: ["Decoración", "Video", "Evento"],
        kpis: ["Engagement 12%", "UGC 100", "Visitas showroom +50%"],
        status: "planificado",
      },
      {
        id: "oct-2",
        title: "Pre-Black Friday",
        description: "Calentamiento para promociones de fin de año.",
        objective: "Crear expectativa y lista de espera.",
        channels: ["Email", "WhatsApp", "Instagram"],
        contentTypes: ["Teaser", "Countdown", "Early Access"],
        kpis: ["Lista espera 500", "Open rate 45%"],
        status: "planificado",
      },
    ],
  },
  {
    id: "noviembre",
    month: "Noviembre",
    theme: "El Buen Fin & Black Friday",
    icon: ShoppingBag,
    items: [
      {
        id: "nov-1",
        title: "El Buen Fin",
        description: "Promociones especiales en toda la gama de productos.",
        objective: "Maximizar ventas estacionales.",
        channels: ["Todos los canales", "Paid Media", "Showroom"],
        contentTypes: ["Promociones", "Ads", "Email Blast"],
        kpis: ["Revenue +50%", "ROAS 5x", "Nuevos clientes 100"],
        status: "planificado",
      },
      {
        id: "nov-2",
        title: "Black Friday Arquitectos",
        description: "Ofertas exclusivas para profesionales.",
        objective: "Fidelización y volumen B2B.",
        channels: ["Email", "LinkedIn", "WhatsApp"],
        contentTypes: ["Ofertas B2B", "Landing Exclusiva"],
        kpis: ["Ventas B2B +60%", "Pedidos grandes 20"],
        status: "planificado",
      },
    ],
  },
  {
    id: "diciembre",
    month: "Diciembre",
    theme: "Navidad & Cierre de Año",
    icon: Gift,
    items: [
      {
        id: "dic-1",
        title: "Campaña Navideña",
        description: "Contenido festivo y agradecimiento a clientes y partners.",
        objective: "Cierre emotivo y fidelización.",
        channels: ["Instagram", "Email", "WhatsApp"],
        contentTypes: ["Mensaje Navideño", "Video", "Gift Guide"],
        kpis: ["Engagement 15%", "Respuestas 200", "NPS 9"],
        status: "planificado",
      },
      {
        id: "dic-2",
        title: "Reporte Anual & Preview 2027",
        description: "Resumen de logros 2026 y anticipación del próximo año.",
        objective: "Transparencia y expectativa para 2027.",
        channels: ["LinkedIn", "Email", "Blog"],
        contentTypes: ["Reporte", "Infografía", "Video"],
        kpis: ["Shares 300", "Engagement 10%", "Suscriptores +200"],
        status: "planificado",
      },
    ],
  },
];

// Paid Media Data for 2026
type PlatformType = "meta" | "google" | "tiktok";

interface PaidMediaCampaign {
  id: string;
  name: string;
  objective: string;
  platform: PlatformType;
  budget: number;
  duration: string;
  targeting: string[];
  adFormats: string[];
  metrics: {
    impressions: string;
    clicks: string;
    ctr: string;
    cpc: string;
    conversions: string;
    roas: string;
  };
  status: "activo" | "pausado" | "programado" | "finalizado";
}

interface QuarterPlan {
  id: string;
  quarter: string;
  label: string;
  totalBudget: number;
  campaigns: PaidMediaCampaign[];
}

const platformConfig: Record<PlatformType, { label: string; color: string; bgColor: string }> = {
  meta: { label: "Meta Ads", color: "text-blue-400", bgColor: "bg-blue-500/20" },
  google: { label: "Google Ads", color: "text-red-400", bgColor: "bg-red-500/20" },
  tiktok: { label: "TikTok Ads", color: "text-pink-400", bgColor: "bg-pink-500/20" },
};

const campaignStatusConfig: Record<PaidMediaCampaign["status"], { label: string; className: string }> = {
  activo: { label: "Activo", className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  pausado: { label: "Pausado", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  programado: { label: "Programado", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  finalizado: { label: "Finalizado", className: "bg-muted text-muted-foreground border-border" },
};

const paidMediaPlan2026: QuarterPlan[] = [
  {
    id: "q1",
    quarter: "Q1",
    label: "Enero - Marzo",
    totalBudget: 45000,
    campaigns: [
      {
        id: "pm-q1-1",
        name: "Awareness Año Nuevo",
        objective: "Posicionamiento de marca y alcance masivo para iniciar el año.",
        platform: "meta",
        budget: 15000,
        duration: "Ene 1 - Ene 31",
        targeting: ["Arquitectos 30-55", "Diseñadores de interiores", "CDMX, MTY, GDL"],
        adFormats: ["Video 15s", "Carrusel", "Stories"],
        metrics: { impressions: "500K", clicks: "15K", ctr: "3%", cpc: "$1.00", conversions: "150", roas: "4x" },
        status: "programado",
      },
      {
        id: "pm-q1-2",
        name: "Search Cuarzo Premium",
        objective: "Captar búsquedas de alta intención para cuarzo premium.",
        platform: "google",
        budget: 12000,
        duration: "Ene 15 - Mar 31",
        targeting: ["Keywords: cuarzo premium, encimeras cuarzo", "México"],
        adFormats: ["Search Ads", "Display Remarketing"],
        metrics: { impressions: "200K", clicks: "8K", ctr: "4%", cpc: "$1.50", conversions: "80", roas: "5x" },
        status: "programado",
      },
      {
        id: "pm-q1-3",
        name: "TikTok Tendencias 2026",
        objective: "Alcanzar audiencia joven y generar awareness viral.",
        platform: "tiktok",
        budget: 8000,
        duration: "Feb 1 - Mar 15",
        targeting: ["25-45 años", "Intereses: diseño, hogar, arquitectura"],
        adFormats: ["In-Feed Video", "Spark Ads"],
        metrics: { impressions: "1M", clicks: "30K", ctr: "3%", cpc: "$0.27", conversions: "60", roas: "3x" },
        status: "programado",
      },
      {
        id: "pm-q1-4",
        name: "Pre-CIHAC Lead Gen",
        objective: "Generar registros y citas para expo CIHAC.",
        platform: "meta",
        budget: 10000,
        duration: "Mar 1 - Mar 20",
        targeting: ["Profesionales construcción", "Lookalike clientes"],
        adFormats: ["Lead Ads", "Conversión Landing"],
        metrics: { impressions: "300K", clicks: "9K", ctr: "3%", cpc: "$1.11", conversions: "200", roas: "6x" },
        status: "programado",
      },
    ],
  },
  {
    id: "q2",
    quarter: "Q2",
    label: "Abril - Junio",
    totalBudget: 52000,
    campaigns: [
      {
        id: "pm-q2-1",
        name: "Día de las Madres",
        objective: "Campaña estacional para impulsar ventas residenciales.",
        platform: "meta",
        budget: 18000,
        duration: "Abr 20 - May 10",
        targeting: ["Mujeres 30-55", "Intereses: hogar, remodelación"],
        adFormats: ["Video emocional", "Carrusel productos", "Stories"],
        metrics: { impressions: "600K", clicks: "18K", ctr: "3%", cpc: "$1.00", conversions: "180", roas: "5x" },
        status: "programado",
      },
      {
        id: "pm-q2-2",
        name: "Performance Max Piedra",
        objective: "Maximizar conversiones en toda la red de Google.",
        platform: "google",
        budget: 15000,
        duration: "Abr 1 - Jun 30",
        targeting: ["Señales audiencia: arquitectos, remodelación"],
        adFormats: ["Performance Max", "YouTube Ads"],
        metrics: { impressions: "400K", clicks: "12K", ctr: "3%", cpc: "$1.25", conversions: "120", roas: "4.5x" },
        status: "programado",
      },
      {
        id: "pm-q2-3",
        name: "Día del Padre Exteriores",
        objective: "Promover línea de exteriores y terrazas.",
        platform: "meta",
        budget: 12000,
        duration: "Jun 1 - Jun 20",
        targeting: ["Hombres 35-55", "Intereses: BBQ, terrazas, jardín"],
        adFormats: ["Video lifestyle", "Carrusel"],
        metrics: { impressions: "400K", clicks: "12K", ctr: "3%", cpc: "$1.00", conversions: "100", roas: "4x" },
        status: "programado",
      },
      {
        id: "pm-q2-4",
        name: "TikTok Before/After",
        objective: "Contenido viral de transformaciones.",
        platform: "tiktok",
        budget: 7000,
        duration: "May 1 - Jun 15",
        targeting: ["25-40 años", "Home improvement enthusiasts"],
        adFormats: ["Spark Ads", "Branded Content"],
        metrics: { impressions: "800K", clicks: "24K", ctr: "3%", cpc: "$0.29", conversions: "50", roas: "3.5x" },
        status: "programado",
      },
    ],
  },
  {
    id: "q3",
    quarter: "Q3",
    label: "Julio - Septiembre",
    totalBudget: 40000,
    campaigns: [
      {
        id: "pm-q3-1",
        name: "Casas de Verano",
        objective: "Captar proyectos de segunda residencia.",
        platform: "meta",
        budget: 12000,
        duration: "Jul 1 - Ago 15",
        targeting: ["Alto poder adquisitivo", "Intereses: viajes, playa"],
        adFormats: ["Video aspiracional", "Collection Ads"],
        metrics: { impressions: "350K", clicks: "10K", ctr: "2.9%", cpc: "$1.20", conversions: "70", roas: "5x" },
        status: "programado",
      },
      {
        id: "pm-q3-2",
        name: "B2B Arquitectos",
        objective: "Generación de leads profesionales.",
        platform: "google",
        budget: 10000,
        duration: "Jul 15 - Sep 30",
        targeting: ["Keywords B2B: proveedor piedra, mayorista"],
        adFormats: ["Search Ads", "Display B2B"],
        metrics: { impressions: "150K", clicks: "5K", ctr: "3.3%", cpc: "$2.00", conversions: "50", roas: "6x" },
        status: "programado",
      },
      {
        id: "pm-q3-3",
        name: "Fiestas Patrias",
        objective: "Promocionar piedra natural mexicana.",
        platform: "meta",
        budget: 10000,
        duration: "Sep 1 - Sep 20",
        targeting: ["Patriotas", "Intereses: cultura mexicana"],
        adFormats: ["Video cultural", "Stories"],
        metrics: { impressions: "400K", clicks: "12K", ctr: "3%", cpc: "$0.83", conversions: "90", roas: "4x" },
        status: "programado",
      },
      {
        id: "pm-q3-4",
        name: "TikTok Tips Diseño",
        objective: "Educación y engagement con audiencia joven.",
        platform: "tiktok",
        budget: 8000,
        duration: "Ago 1 - Sep 30",
        targeting: ["20-35 años", "DIY, diseño interior"],
        adFormats: ["In-Feed educativo", "Hashtag Challenge"],
        metrics: { impressions: "900K", clicks: "27K", ctr: "3%", cpc: "$0.30", conversions: "45", roas: "3x" },
        status: "programado",
      },
    ],
  },
  {
    id: "q4",
    quarter: "Q4",
    label: "Octubre - Diciembre",
    totalBudget: 68000,
    campaigns: [
      {
        id: "pm-q4-1",
        name: "El Buen Fin",
        objective: "Maximizar ventas en temporada alta.",
        platform: "meta",
        budget: 25000,
        duration: "Nov 10 - Nov 20",
        targeting: ["Remarketing", "Lookalike compradores", "Broad"],
        adFormats: ["Video promo", "Carrusel ofertas", "Stories urgencia"],
        metrics: { impressions: "1M", clicks: "35K", ctr: "3.5%", cpc: "$0.71", conversions: "350", roas: "6x" },
        status: "programado",
      },
      {
        id: "pm-q4-2",
        name: "Google Shopping Q4",
        objective: "Captar búsquedas de compra directa.",
        platform: "google",
        budget: 18000,
        duration: "Oct 15 - Dic 31",
        targeting: ["Shopping campaigns", "Keywords transaccionales"],
        adFormats: ["Shopping Ads", "Search Branded"],
        metrics: { impressions: "300K", clicks: "10K", ctr: "3.3%", cpc: "$1.80", conversions: "100", roas: "5.5x" },
        status: "programado",
      },
      {
        id: "pm-q4-3",
        name: "Black Friday Pro",
        objective: "Ofertas exclusivas para profesionales.",
        platform: "meta",
        budget: 12000,
        duration: "Nov 20 - Nov 30",
        targeting: ["Arquitectos", "Diseñadores", "Contratistas"],
        adFormats: ["Lead Ads B2B", "Messenger"],
        metrics: { impressions: "250K", clicks: "8K", ctr: "3.2%", cpc: "$1.50", conversions: "80", roas: "7x" },
        status: "programado",
      },
      {
        id: "pm-q4-4",
        name: "Navidad Awareness",
        objective: "Cierre de año y branding festivo.",
        platform: "meta",
        budget: 8000,
        duration: "Dic 10 - Dic 25",
        targeting: ["Audiencia amplia", "Remarketing anual"],
        adFormats: ["Video festivo", "Stories"],
        metrics: { impressions: "400K", clicks: "12K", ctr: "3%", cpc: "$0.67", conversions: "60", roas: "4x" },
        status: "programado",
      },
      {
        id: "pm-q4-5",
        name: "TikTok Holiday",
        objective: "Contenido viral navideño.",
        platform: "tiktok",
        budget: 5000,
        duration: "Dic 1 - Dic 24",
        targeting: ["Broad", "Festive content lovers"],
        adFormats: ["Spark Ads festivos"],
        metrics: { impressions: "600K", clicks: "18K", ctr: "3%", cpc: "$0.28", conversions: "30", roas: "3x" },
        status: "programado",
      },
    ],
  },
];

// CRM Leads Data
type LeadStatus = "nuevo" | "contactado" | "calificado" | "propuesta" | "negociacion" | "cerrado" | "perdido";
type LeadSource = "meta" | "google" | "instagram" | "referido" | "showroom" | "website" | "whatsapp";

interface Lead {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  value: number;
  product: string;
  createdAt: string;
  lastContact: string;
  notes?: string;
}

const leadStatusConfig: Record<LeadStatus, { label: string; className: string; order: number }> = {
  nuevo: { label: "Nuevo", className: "bg-blue-500/20 text-blue-400 border-blue-500/30", order: 1 },
  contactado: { label: "Contactado", className: "bg-purple-500/20 text-purple-400 border-purple-500/30", order: 2 },
  calificado: { label: "Calificado", className: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30", order: 3 },
  propuesta: { label: "Propuesta", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30", order: 4 },
  negociacion: { label: "Negociación", className: "bg-orange-500/20 text-orange-400 border-orange-500/30", order: 5 },
  cerrado: { label: "Cerrado", className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", order: 6 },
  perdido: { label: "Perdido", className: "bg-red-500/20 text-red-400 border-red-500/30", order: 7 },
};

const leadSourceConfig: Record<LeadSource, { label: string; icon: React.ElementType; color: string }> = {
  meta: { label: "Meta Ads", icon: Target, color: "text-blue-400" },
  google: { label: "Google Ads", icon: Search, color: "text-red-400" },
  instagram: { label: "Instagram", icon: Instagram, color: "text-pink-400" },
  referido: { label: "Referido", icon: Users, color: "text-emerald-400" },
  showroom: { label: "Showroom", icon: Building2, color: "text-amber-400" },
  website: { label: "Website", icon: Globe, color: "text-cyan-400" },
  whatsapp: { label: "WhatsApp", icon: Phone, color: "text-green-400" },
};

const leadsData: Lead[] = [
  { id: "l1", name: "Arq. Roberto Mendoza", company: "Mendoza Arquitectos", email: "roberto@mendozaarq.com", phone: "+52 55 1234 5678", source: "meta", status: "propuesta", value: 185000, product: "Piedra Sinterizada Calacatta", createdAt: "2024-12-01", lastContact: "2024-12-14", notes: "Proyecto residencial de lujo en Polanco" },
  { id: "l2", name: "María García", company: "Interiores MG", email: "maria@interiores.mx", phone: "+52 55 2345 6789", source: "google", status: "calificado", value: 95000, product: "Cuarzo Premium Blanco", createdAt: "2024-12-03", lastContact: "2024-12-12" },
  { id: "l3", name: "Carlos Hernández", email: "carlos.hdz@gmail.com", phone: "+52 55 3456 7890", source: "instagram", status: "nuevo", value: 45000, product: "Porcelanato", createdAt: "2024-12-15", lastContact: "2024-12-15" },
  { id: "l4", name: "Arq. Ana Martínez", company: "Studio AM", email: "ana@studioam.mx", phone: "+52 33 1234 5678", source: "referido", status: "negociacion", value: 320000, product: "Piedra Natural Mármol", createdAt: "2024-11-20", lastContact: "2024-12-13", notes: "Hotel boutique en GDL - 500m²" },
  { id: "l5", name: "Fernando López", company: "Constructora López", email: "flopez@constructora.mx", phone: "+52 81 2345 6789", source: "showroom", status: "cerrado", value: 275000, product: "Cuarzo Calacatta Negro", createdAt: "2024-11-15", lastContact: "2024-12-10" },
  { id: "l6", name: "Patricia Ruiz", email: "patricia.ruiz@hotmail.com", phone: "+52 55 4567 8901", source: "website", status: "contactado", value: 65000, product: "Piedra Sinterizada", createdAt: "2024-12-08", lastContact: "2024-12-11" },
  { id: "l7", name: "Arq. David Sánchez", company: "DS Arquitectura", email: "david@dsarq.com", phone: "+52 55 5678 9012", source: "meta", status: "propuesta", value: 150000, product: "Cuarzo Premium", createdAt: "2024-12-05", lastContact: "2024-12-14" },
  { id: "l8", name: "Laura Torres", email: "laura.torres@outlook.com", phone: "+52 55 6789 0123", source: "whatsapp", status: "nuevo", value: 38000, product: "Porcelanato Premium", createdAt: "2024-12-14", lastContact: "2024-12-14" },
  { id: "l9", name: "Ing. Miguel Ángel Reyes", company: "Grupo Inmobiliario MR", email: "miguel@grupomr.mx", phone: "+52 55 7890 1234", source: "google", status: "calificado", value: 420000, product: "Piedra Sinterizada + Cuarzo", createdAt: "2024-12-02", lastContact: "2024-12-13", notes: "Desarrollo de 12 departamentos" },
  { id: "l10", name: "Sofía Vargas", company: "Cocinas Integrales SV", email: "sofia@cocinassv.mx", phone: "+52 33 3456 7890", source: "instagram", status: "contactado", value: 55000, product: "Cuarzo Blanco Andromeda", createdAt: "2024-12-10", lastContact: "2024-12-12" },
  { id: "l11", name: "Arq. Jorge Ramírez", company: "JR Diseño", email: "jorge@jrdiseno.mx", phone: "+52 55 8901 2345", source: "referido", status: "cerrado", value: 198000, product: "Piedra Natural Premium", createdAt: "2024-11-25", lastContact: "2024-12-08" },
  { id: "l12", name: "Elena Castro", email: "elena.castro@gmail.com", phone: "+52 55 9012 3456", source: "meta", status: "perdido", value: 72000, product: "Cuarzo Premium", createdAt: "2024-11-18", lastContact: "2024-12-05", notes: "Eligió competencia por precio" },
];

// Funnel metrics calculation
const funnelStages: LeadStatus[] = ["nuevo", "contactado", "calificado", "propuesta", "negociacion", "cerrado"];

// CRM Messages Data
type MessagePlatform = "whatsapp" | "facebook" | "instagram" | "tiktok" | "email";

interface MessagePlatformConfig {
  id: MessagePlatform;
  name: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  connected: boolean;
  unreadCount: number;
}

interface Conversation {
  id: string;
  platform: MessagePlatform;
  contactName: string;
  contactAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: boolean;
  messages: {
    id: string;
    content: string;
    sender: "contact" | "business";
    time: string;
    read: boolean;
  }[];
}

const messagingPlatforms: MessagePlatformConfig[] = [
  { id: "whatsapp", name: "WhatsApp Business", icon: Phone, color: "text-green-500", bgColor: "bg-green-500/20", connected: true, unreadCount: 5 },
  { id: "facebook", name: "Facebook Messenger", icon: Facebook, color: "text-blue-500", bgColor: "bg-blue-500/20", connected: false, unreadCount: 0 },
  { id: "instagram", name: "Instagram DMs", icon: Instagram, color: "text-pink-500", bgColor: "bg-pink-500/20", connected: true, unreadCount: 3 },
  { id: "tiktok", name: "TikTok Messages", icon: Music2, color: "text-slate-100", bgColor: "bg-slate-500/20", connected: false, unreadCount: 0 },
  { id: "email", name: "Email", icon: Mail, color: "text-amber-500", bgColor: "bg-amber-500/20", connected: true, unreadCount: 8 },
];

const conversationsData: Conversation[] = [
  {
    id: "c1",
    platform: "whatsapp",
    contactName: "Arq. Roberto Mendoza",
    lastMessage: "Perfecto, entonces nos vemos el jueves en el showroom",
    lastMessageTime: "Hace 5 min",
    unread: true,
    messages: [
      { id: "m1", content: "Hola, buenas tardes. Estoy interesado en el cuarzo Calacatta para un proyecto residencial", sender: "contact", time: "14:30", read: true },
      { id: "m2", content: "¡Hola Roberto! Con gusto te atendemos. ¿Qué dimensiones necesitas?", sender: "business", time: "14:32", read: true },
      { id: "m3", content: "Son aproximadamente 15m² para una cocina integral", sender: "contact", time: "14:35", read: true },
      { id: "m4", content: "Excelente. Te invito a visitar nuestro showroom para que veas las muestras en persona. ¿Te parece el jueves?", sender: "business", time: "14:38", read: true },
      { id: "m5", content: "Perfecto, entonces nos vemos el jueves en el showroom", sender: "contact", time: "14:40", read: false },
    ],
  },
  {
    id: "c2",
    platform: "instagram",
    contactName: "María García Interiores",
    lastMessage: "¿Tienen disponible el Alpine White en 20mm?",
    lastMessageTime: "Hace 15 min",
    unread: true,
    messages: [
      { id: "m1", content: "¡Hola! Vi su publicación del Alpine White, es hermoso 😍", sender: "contact", time: "13:20", read: true },
      { id: "m2", content: "¡Gracias María! Es una de nuestras piezas más elegantes", sender: "business", time: "13:25", read: true },
      { id: "m3", content: "¿Tienen disponible el Alpine White en 20mm?", sender: "contact", time: "13:45", read: false },
    ],
  },
  {
    id: "c3",
    platform: "whatsapp",
    contactName: "Carlos Hernández",
    lastMessage: "Gracias por la cotización, la revisaré con mi esposa",
    lastMessageTime: "Hace 1 hora",
    unread: false,
    messages: [
      { id: "m1", content: "Buenos días, quisiera cotizar porcelanato para mi sala", sender: "contact", time: "10:00", read: true },
      { id: "m2", content: "Buenos días Carlos. Con gusto. ¿Cuántos m² aproximadamente?", sender: "business", time: "10:05", read: true },
      { id: "m3", content: "Son 45m² incluyendo comedor", sender: "contact", time: "10:08", read: true },
      { id: "m4", content: "Te envío la cotización por este medio. Incluye instalación.", sender: "business", time: "10:30", read: true },
      { id: "m5", content: "Gracias por la cotización, la revisaré con mi esposa", sender: "contact", time: "11:00", read: true },
    ],
  },
  {
    id: "c4",
    platform: "email",
    contactName: "Constructora López SA",
    lastMessage: "Re: Cotización proyecto Torres del Valle - Adjunto especificaciones",
    lastMessageTime: "Hace 2 horas",
    unread: true,
    messages: [
      { id: "m1", content: "Asunto: Solicitud de cotización proyecto Torres del Valle\n\nEstimados,\n\nSolicito cotización para 2,500m² de piedra sinterizada para fachadas.", sender: "contact", time: "08:30", read: true },
      { id: "m2", content: "Re: Solicitud de cotización proyecto Torres del Valle\n\nEstimado Ing. López,\n\nGracias por contactarnos. Para brindarle la mejor propuesta necesitamos las especificaciones técnicas.", sender: "business", time: "09:00", read: true },
      { id: "m3", content: "Re: Cotización proyecto Torres del Valle - Adjunto especificaciones", sender: "contact", time: "11:30", read: false },
    ],
  },
  {
    id: "c5",
    platform: "instagram",
    contactName: "diseño.interior.mx",
    lastMessage: "¿Hacen envíos a Guadalajara?",
    lastMessageTime: "Hace 3 horas",
    unread: true,
    messages: [
      { id: "m1", content: "¿Hacen envíos a Guadalajara?", sender: "contact", time: "10:00", read: false },
    ],
  },
  {
    id: "c6",
    platform: "whatsapp",
    contactName: "Arq. Ana Martínez",
    lastMessage: "El cliente aprobó la propuesta. Procedemos con el pedido",
    lastMessageTime: "Ayer",
    unread: false,
    messages: [
      { id: "m1", content: "El cliente aprobó la propuesta. Procedemos con el pedido", sender: "contact", time: "Ayer 18:30", read: true },
    ],
  },
  {
    id: "c7",
    platform: "email",
    contactName: "Hotel Boutique Condesa",
    lastMessage: "Re: Propuesta de materiales para lobby",
    lastMessageTime: "Ayer",
    unread: false,
    messages: [
      { id: "m1", content: "Re: Propuesta de materiales para lobby", sender: "contact", time: "Ayer 15:00", read: true },
    ],
  },
];

type ContentStatus = "pendiente" | "revisado" | "aprobado";

interface ContentCard {
  id: string;
  copy: string;
  imageUrl: string;
  format: string;
  dimensions: string;
  aspectRatio: string;
  publishDate: string;
  status: ContentStatus;
}

const statusConfig: Record<ContentStatus, { label: string; className: string }> = {
  pendiente: { label: "Pendiente", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  revisado: { label: "Revisado", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  aprobado: { label: "Aprobado", className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
};

const contentData: Record<string, ContentCard[]> = {
  historias: [
    {
      id: "h1",
      copy: "EL SELLO DEL EXPERTO.\n\nDescubra por qué los líderes en arquitectura confían en Balazhi Stone para sus proyectos.",
      imageUrl: "/images/content-preview/historias/01-sello-experto.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "16 Dic 2024",
      status: "aprobado",
    },
    {
      id: "h2",
      copy: "ARQUITECTURA DE MÁXIMO NIVEL.\n\nEl material estratégico detrás de los proyectos más ambiciosos. Calidad, diseño y durabilidad.",
      imageUrl: "/images/content-preview/historias/02-arquitectura-maximo-nivel.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "17 Dic 2024",
      status: "aprobado",
    },
    {
      id: "h3",
      copy: "LA NATURALEZA PERFECCIONADA.\n\nVetas únicas. Materiales técnicos de lujo que hacen de cada proyecto una obra exclusiva.",
      imageUrl: "/images/content-preview/historias/03-naturaleza-perfeccionada.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "18 Dic 2024",
      status: "aprobado",
    },
    {
      id: "h4",
      copy: "LA AUTORIDAD DEL MATERIAL.\n\nEl estándar de excelencia técnica y lujo que demandan los proyectos icónicos de México.",
      imageUrl: "/images/content-preview/historias/04-autoridad-material.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "19 Dic 2024",
      status: "revisado",
    },
    {
      id: "h5",
      copy: "EL CENTRO DE LA OBRA MAESTRA.\n\nNuestros cuarzos se diseñan para la precisión estética y la vida útil de 50 años.",
      imageUrl: "/images/content-preview/historias/05-centro-obra-maestra.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "20 Dic 2024",
      status: "revisado",
    },
    {
      id: "h6",
      copy: "INGENIERÍA DE PRECISIÓN.\n\nLa piedra que resiste arañazos, calor y manchas. Belleza técnica para el largo plazo.",
      imageUrl: "/images/content-preview/historias/06-ingenieria-precision.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "22 Dic 2024",
      status: "revisado",
    },
    {
      id: "h7",
      copy: "LA IMPRESIÓN DEL PRIMER PASO.\n\nLos materiales Balazhi definen el lujo. Eleve proyectos comerciales a clase mundial.",
      imageUrl: "/images/content-preview/historias/07-impresion-primer-paso.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "24 Dic 2024",
      status: "pendiente",
    },
    {
      id: "h8",
      copy: "DISEÑO SIN LÍMITES.\n\nPorcelanato y piedra sinterizada para proyectos que exigen elegancia moderna y rendimiento técnico.",
      imageUrl: "/images/content-preview/historias/08-diseno-sin-limites.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "26 Dic 2024",
      status: "pendiente",
    },
    {
      id: "h9",
      copy: "LA ASESORÍA QUE TRANSFORMA.\n\nNuestros expertos elevan su visión con materiales de alto rendimiento.",
      imageUrl: "/images/content-preview/historias/09-asesoria-transforma.png",
      format: "Historia",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "27 Dic 2024",
      status: "pendiente",
    },
  ],
  feed: [
    {
      id: "f1",
      copy: "50 AÑOS DE BELLEZA INTACTA.\n\nCuarzo Premium Balazhi: la superficie que no envejece. Resistencia excepcional para proyectos de por vida.\n\n#BalazhiStone #CuarzoPremium #Durabilidad",
      imageUrl: "/images/content-preview/feed/01-50-anos-belleza.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "16 Dic 2024",
      status: "aprobado",
    },
    {
      id: "f2",
      copy: "LA AUTORIDAD DEL MATERIAL.\n\nEl estándar de excelencia técnica y lujo que demandan los proyectos icónicos de México.\n\n#BalazhiStone #AutoridadEnMateriales #ArquitecturaPremium",
      imageUrl: "/images/content-preview/feed/02-autoridad-material.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "17 Dic 2024",
      status: "aprobado",
    },
    {
      id: "f3",
      copy: "DONDE LA VIDA SUCEDE.\n\nCocinas que cuentan historias. Superficies que resisten el día a día con elegancia atemporal.\n\n#BalazhiStone #CocinasDeEnsueño #Lifestyle",
      imageUrl: "/images/content-preview/feed/03-donde-vida-sucede.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "18 Dic 2024",
      status: "aprobado",
    },
    {
      id: "f4",
      copy: "SANTUARIO PERSONAL.\n\nBaños que elevan cada momento. Piedra sinterizada para espacios de bienestar absoluto.\n\n#BalazhiStone #BañosDeLujo #Bienestar",
      imageUrl: "/images/content-preview/feed/04-santuario-personal.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "19 Dic 2024",
      status: "revisado",
    },
    {
      id: "f5",
      copy: "FUNCIÓN Y FORMA.\n\nDonde la ingeniería encuentra al diseño. Superficies técnicas con acabados de galería.\n\n#BalazhiStone #DiseñoTécnico #ArquitecturaModerna",
      imageUrl: "/images/content-preview/feed/05-funcion-forma.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "20 Dic 2024",
      status: "revisado",
    },
    {
      id: "f6",
      copy: "LA PRIMERA IMPRESIÓN.\n\nLos materiales Balazhi definen el lujo desde el primer paso. Eleva proyectos comerciales a clase mundial.\n\n#BalazhiStone #LobbysDeLujo #ProyectosComerciales",
      imageUrl: "/images/content-preview/feed/06-primera-impresion.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "22 Dic 2024",
      status: "revisado",
    },
    {
      id: "f7",
      copy: "DISEÑO SIN FRONTERAS.\n\nPorcelanato y piedra sinterizada para proyectos que exigen elegancia moderna y rendimiento técnico.\n\n#BalazhiStone #DiseñoSinLímites #InnovaciónEnPiedra",
      imageUrl: "/images/content-preview/feed/07-diseno-sin-fronteras.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "24 Dic 2024",
      status: "pendiente",
    },
    {
      id: "f8",
      copy: "ASESORÍA QUE TRANSFORMA.\n\nNuestros expertos elevan su visión con materiales de alto rendimiento. Consultoría especializada para cada proyecto.\n\n#BalazhiStone #AsesoríaExperta #TransformaTuEspacio",
      imageUrl: "/images/content-preview/feed/08-asesoria-transforma.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "26 Dic 2024",
      status: "pendiente",
    },
    {
      id: "f9",
      copy: "COMIENZA HOY.\n\nTu proyecto merece los mejores materiales. Agenda tu visita al showroom y descubre la colección completa.\n\n📍 Visítanos en CDMX\n\n#BalazhiStone #ComienzaHoy #Showroom",
      imageUrl: "/images/content-preview/feed/09-comienza-hoy.png",
      format: "Feed",
      dimensions: "1080x1350",
      aspectRatio: "4/5",
      publishDate: "27 Dic 2024",
      status: "pendiente",
    },
  ],
  post: [
    {
      id: "p1",
      copy: "50 AÑOS DE CONFIANZA.\n\nNuestra garantía de durabilidad respalda cada proyecto de vanguardia en México.\n\n#BalazhiStone #Durabilidad #Confianza",
      imageUrl: "/images/content-preview/post/01-50-anos-confianza.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "16 Dic 2024",
      status: "aprobado",
    },
    {
      id: "p2",
      copy: "LA ELECCIÓN DEL VISIONARIO.\n\nDescubra por qué los arquitectos líderes eligen nuestra ingeniería de precisión para sus obras maestras.\n\n#BalazhiStone #Arquitectura #Visionario",
      imageUrl: "/images/content-preview/post/02-eleccion-visionario.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "17 Dic 2024",
      status: "aprobado",
    },
    {
      id: "p3",
      copy: "DISEÑANDO ESPACIOS EXTRAORDINARIOS.\n\nEl material es el punto de partida. Acceda a la colección que inspira la élite arquitectónica.\n\n#BalazhiStone #DiseñoDeInteriores #Arquitectura",
      imageUrl: "/images/content-preview/post/03-espacios-extraordinarios.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "18 Dic 2024",
      status: "aprobado",
    },
    {
      id: "p4",
      copy: "EL PODER DEL MATERIAL CORRECTO.\n\nTransforme espacios comunes en obras maestras: +300 acabados de alta ingeniería esperan su firma.\n\n#BalazhiStone #MaterialesPremium #Transformación",
      imageUrl: "/images/content-preview/post/04-poder-material.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "19 Dic 2024",
      status: "revisado",
    },
    {
      id: "p5",
      copy: "LA CURADURÍA DEL CUARZO.\n\nMás de 50 opciones disponibles. Encuentre el tono exacto para su diseño exclusivo.\n\n#BalazhiStone #CuarzoPremium #Colección",
      imageUrl: "/images/content-preview/post/05-curaduria-cuarzo.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "20 Dic 2024",
      status: "revisado",
    },
    {
      id: "p6",
      copy: "EL TONO DE UN LUJO ATEMPORAL.\n\nEl material que define proyectos: precisión y estética para la obra que perdura.\n\n#BalazhiStone #LujoAtemporal #Elegancia",
      imageUrl: "/images/content-preview/post/06-lujo-atemporal.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "22 Dic 2024",
      status: "revisado",
    },
    {
      id: "p7",
      copy: "EL MATERIAL CUENTA LA HISTORIA.\n\nInspire proyectos que perduren. Seleccione la excelencia técnica que honra su visión.\n\n#BalazhiStone #MaterialesDeLujo #Historia",
      imageUrl: "/images/content-preview/post/07-material-historia.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "24 Dic 2024",
      status: "pendiente",
    },
    {
      id: "p8",
      copy: "LA TEXTURA DE LA EXCELENCIA.\n\nEl acabado técnico que exigen los proyectos de élite. Vea la precisión en cada detalle.\n\n#BalazhiStone #Textura #Excelencia",
      imageUrl: "/images/content-preview/post/08-textura-excelencia.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "26 Dic 2024",
      status: "pendiente",
    },
    {
      id: "p9",
      copy: "EL TALLER DEL ARQUITECTO.\n\nEl punto de encuentro para materiales premium. Visita nuestro showroom de diseño.\n\n📍 CDMX\n\n#BalazhiStone #Showroom #Arquitectos",
      imageUrl: "/images/content-preview/post/09-taller-arquitecto.png",
      format: "Post",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "27 Dic 2024",
      status: "pendiente",
    },
  ],
  adsMeta: [
    {
      id: "am1",
      copy: "SUPERFICIES QUE DEFINEN PROYECTOS.\n\nPiedra sinterizada premium para arquitectos y diseñadores que no aceptan menos.\n\n✓ Garantía extendida\n✓ Asesoría especializada\n✓ Stock inmediato\n\n→ Solicita cotización",
      imageUrl: "/images/products/piedra-sinterizada/calacatta-belly.jpg",
      format: "Ads Meta - Cuadrado",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "16 Dic 2024",
      status: "aprobado",
    },
    {
      id: "am2",
      copy: "TU COCINA MERECE CUARZO PREMIUM.\n\n🎁 Promoción especial diciembre\n📍 Showroom CDMX\n\nCotiza sin compromiso →",
      imageUrl: "/images/products/cuarzo/cuarzo-blanco-andromeda.jpg",
      format: "Ads Meta - Horizontal",
      dimensions: "1200x628",
      aspectRatio: "1200/628",
      publishDate: "19 Dic 2024",
      status: "revisado",
    },
    {
      id: "am3",
      copy: "PIEDRA SINTERIZADA\n\nLa superficie que tu proyecto necesita.\n\nResistente · Elegante · Eterna\n\nVisítanos →",
      imageUrl: "/images/products/piedra-sinterizada/panda-white.jpg",
      format: "Ads Meta - Cuadrado",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "22 Dic 2024",
      status: "pendiente",
    },
    {
      id: "am4",
      copy: "PARA ARQUITECTOS Y DISEÑADORES.\n\nLínea profesional de materiales premium.\n\nPrecios especiales en proyectos comerciales.\n\nContacta a nuestro equipo →",
      imageUrl: "/images/products/piedra-natural/negro-queretaro.jpg",
      format: "Ads Meta - Horizontal",
      dimensions: "1200x628",
      aspectRatio: "1200/628",
      publishDate: "26 Dic 2024",
      status: "pendiente",
    },
    {
      id: "am5",
      copy: "PORCELANATO IMPORTADO\n\nDiseños exclusivos. Acabados impecables.\n\nTransforma tu espacio hoy.\n\n→ Ver colección",
      imageUrl: "/images/products/porcelanato/porcelanato-aristo-rey.jpg",
      format: "Ads Meta - Cuadrado",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "28 Dic 2024",
      status: "pendiente",
    },
  ],
  ugcRemarketing: [
    {
      id: "ugc1",
      copy: "\"Mi cocina nunca se había visto tan elegante. El cuarzo Calacatta superó todas mis expectativas.\"\n\n— María G., Polanco CDMX\n\n¿Tú también quieres transformar tu espacio?\n\n#TestimonioReal #BalazhiStone",
      imageUrl: "/images/products/cuarzo/cuarzo-calacatta.jpg",
      format: "UGC Vertical",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "17 Dic 2024",
      status: "aprobado",
    },
    {
      id: "ugc2",
      copy: "\"La instalación fue impecable y el resultado, espectacular. 100% recomendado.\"\n\n— Arq. Roberto Sánchez, Guadalajara\n\nConfía en los expertos en superficies premium.\n\n#Arquitectura #BalazhiStone",
      imageUrl: "/images/products/piedra-sinterizada/alpine-white.jpg",
      format: "UGC Cuadrado",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "20 Dic 2024",
      status: "revisado",
    },
    {
      id: "ugc3",
      copy: "\"Después de 3 años, mi porcelanato sigue como el primer día. La mejor inversión para mi hogar.\"\n\n— Carlos Mendoza, Monterrey\n\nCalidad que perdura.\n\n#BalazhiStone #ClientesFelices",
      imageUrl: "/images/products/porcelanato/porcelanato-aristo-rey.jpg",
      format: "UGC Vertical",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "23 Dic 2024",
      status: "pendiente",
    },
    {
      id: "ugc4",
      copy: "\"El equipo de Balazhi nos asesoró en cada paso. Profesionalismo de primer nivel.\"\n\n— Despacho Arquitectura Vertical\n\nProyectos que hablan por sí solos.\n\n#BalazhiStone #ArquitecturaMexicana",
      imageUrl: "/images/products/piedra-sinterizada/calacatta-gold.jpg",
      format: "UGC Cuadrado",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "26 Dic 2024",
      status: "pendiente",
    },
  ],
  tiktoks: [
    {
      id: "tt1",
      copy: "POV: Cuando descubres que la piedra sinterizada es prácticamente INDESTRUCTIBLE 🤯\n\n#BalazhiStone #PiedraSinterizada #HomeDesign #TikTokMexico",
      imageUrl: "/images/products/piedra-sinterizada/calacatta-gold.jpg",
      format: "TikTok",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "18 Dic 2024",
      status: "aprobado",
    },
    {
      id: "tt2",
      copy: "La diferencia entre cuarzo COMÚN y cuarzo PREMIUM ✨\n\n(El resultado te va a sorprender)\n\n#CuarzoPremium #BalazhiStone #Cocinas #TikTokMexico",
      imageUrl: "/images/products/cuarzo/cuarzo-negra-andromeda.jpg",
      format: "TikTok",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "21 Dic 2024",
      status: "revisado",
    },
    {
      id: "tt3",
      copy: "TRANSFORMACIÓN DE COCINA 🏠➡️✨\n\nAntes vs Después con piedra sinterizada que te dejará sin palabras\n\n#Remodelacion #BalazhiStone #HomeTransformation",
      imageUrl: "/images/products/piedra-sinterizada/panda-white.jpg",
      format: "TikTok",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "24 Dic 2024",
      status: "pendiente",
    },
    {
      id: "tt4",
      copy: "3 razones por las que los ARQUITECTOS prefieren la piedra sinterizada 👷‍♂️\n\n#ArquitecturaMexicana #BalazhiStone #Tips #MaterialesPremium",
      imageUrl: "/images/products/piedra-sinterizada/alpine-white.jpg",
      format: "TikTok",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "27 Dic 2024",
      status: "pendiente",
    },
    {
      id: "tt5",
      copy: "El secreto de las cocinas MÁS LUJOSAS de México 🇲🇽\n\n(No es lo que piensas)\n\n#Lujo #BalazhiStone #CocinasDeEnsueño",
      imageUrl: "/images/products/cuarzo/cuarzo-calacatta.jpg",
      format: "TikTok",
      dimensions: "1080x1920",
      aspectRatio: "9/16",
      publishDate: "29 Dic 2024",
      status: "pendiente",
    },
  ],
  googleAds: [
    {
      id: "ga1",
      copy: "Piedra Sinterizada Premium | Balazhi Stone\nSuperficies de alta gama para proyectos exclusivos. Stock disponible. Cotiza ahora.",
      imageUrl: "/images/products/piedra-sinterizada/calacatta-belly.jpg",
      format: "Google Display - Landscape",
      dimensions: "1200x628",
      aspectRatio: "1200/628",
      publishDate: "16 Dic 2024",
      status: "aprobado",
    },
    {
      id: "ga2",
      copy: "Cuarzo Premium México | Showroom CDMX\nCalidad europea con disponibilidad inmediata. Asesoría sin costo.",
      imageUrl: "/images/products/cuarzo/cuarzo-calacatta-imperial.jpg",
      format: "Google Display - Square",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "19 Dic 2024",
      status: "revisado",
    },
    {
      id: "ga3",
      copy: "Porcelanato Importado | Balazhi Stone\nDiseños exclusivos para espacios extraordinarios. Envío a toda la República.",
      imageUrl: "/images/products/porcelanato/porcelanato-saint-laurent.jpg",
      format: "Google Display - Landscape",
      dimensions: "1200x628",
      aspectRatio: "1200/628",
      publishDate: "22 Dic 2024",
      status: "pendiente",
    },
    {
      id: "ga4",
      copy: "Piedra Natural Mexicana | Calidad Premium\nBelleza auténtica para tus proyectos. Visita nuestro showroom.",
      imageUrl: "/images/products/piedra-natural/beige-maya.jpg",
      format: "Google Display - Square",
      dimensions: "1080x1080",
      aspectRatio: "1/1",
      publishDate: "25 Dic 2024",
      status: "pendiente",
    },
    {
      id: "ga5",
      copy: "Superficies para Arquitectos | Balazhi Stone\nMateriales premium para proyectos de alto nivel. Precios especiales B2B.",
      imageUrl: "/images/products/piedra-sinterizada/alpine-white.jpg",
      format: "Google Display - Landscape",
      dimensions: "1200x628",
      aspectRatio: "1200/628",
      publishDate: "28 Dic 2024",
      status: "pendiente",
    },
  ],
};

const tabs = [
  { id: "historias", label: "Historias", format: "9:16", soon: false },
  { id: "feed", label: "Feed", format: "4:5", soon: false },
  { id: "post", label: "Post", format: "1:1", soon: false },
  { id: "adsMeta", label: "Ads Meta", format: "Multi", soon: true },
  { id: "ugcRemarketing", label: "UGC Remarketing", format: "Multi", soon: true },
  { id: "tiktoks", label: "Tiktoks", format: "9:16", soon: true },
  { id: "googleAds", label: "Google Ads", format: "Multi", soon: true },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-2 right-2 p-2 bg-secondary/80 hover:bg-secondary rounded-md transition-colors"
      title="Copiar texto"
    >
      {copied ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
  );
}

function ContentCardComponent({ card, index }: { card: ContentCard; index: number }) {
  const status = statusConfig[card.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      {/* Copy Section */}
      <div className="relative bg-card border border-border rounded-t-lg p-4 mb-0">
        <p className="text-sm text-foreground/90 whitespace-pre-line pr-10 leading-relaxed">
          {card.copy}
        </p>
        <CopyButton text={card.copy} />
      </div>

      {/* Mockup Preview */}
      <div className="bg-secondary/50 border-x border-border p-4">
        <div
          className="relative mx-auto overflow-hidden rounded-lg bg-charcoal shadow-elegant group-hover:shadow-gold transition-shadow duration-300"
          style={{
            aspectRatio: card.aspectRatio,
            maxWidth: card.aspectRatio === "9/16" ? "200px" : card.aspectRatio === "4/5" ? "260px" : "320px",
          }}
        >
          <img
            src={card.imageUrl}
            alt={card.format}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs text-muted-foreground">
            {card.dimensions}
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-3">{card.format}</p>
      </div>

      {/* Footer Section */}
      <div className="bg-card border border-border rounded-b-lg p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{card.publishDate}</span>
        </div>
        <Badge className={`${status.className} border`}>{status.label}</Badge>
      </div>
    </motion.div>
  );
}

const planStatusConfig: Record<CommunicationItem["status"], { label: string; className: string }> = {
  planificado: { label: "Planificado", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  "en-curso": { label: "En Curso", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  completado: { label: "Completado", className: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
};

function CommunicationCard({ item, index }: { item: CommunicationItem; index: number }) {
  const status = planStatusConfig[item.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-foreground">{item.title}</h3>
          <Badge className={`${status.className} border text-xs`}>{status.label}</Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
        
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <Target className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <p className="text-xs text-foreground/80">{item.objective}</p>
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {item.channels.map((channel) => (
              <span key={channel} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                {channel}
              </span>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-1.5">
            {item.contentTypes.map((type) => (
              <span key={type} className="px-2 py-0.5 bg-secondary text-muted-foreground text-xs rounded-full">
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="border-t border-border bg-secondary/30 px-5 py-3">
        <p className="text-xs text-muted-foreground mb-1.5 font-medium">KPIs Objetivo</p>
        <div className="flex flex-wrap gap-2">
          {item.kpis.map((kpi) => (
            <span key={kpi} className="flex items-center gap-1 text-xs text-foreground/80">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
              {kpi}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Paid Media Campaign Card Component
function PaidMediaCard({ campaign, index }: { campaign: PaidMediaCampaign; index: number }) {
  const platform = platformConfig[campaign.platform];
  const status = campaignStatusConfig[campaign.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${platform.bgColor} ${platform.color}`}>
              {platform.label}
            </span>
            <Badge className={`${status.className} border text-xs`}>{status.label}</Badge>
          </div>
          <span className="text-lg font-semibold text-primary">${campaign.budget.toLocaleString()}</span>
        </div>
        
        <h3 className="font-semibold text-foreground mb-2">{campaign.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{campaign.objective}</p>
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
          <Calendar className="w-3.5 h-3.5" />
          <span>{campaign.duration}</span>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground mb-1.5 font-medium">Targeting</p>
            <div className="flex flex-wrap gap-1.5">
              {campaign.targeting.map((target) => (
                <span key={target} className="px-2 py-0.5 bg-secondary text-muted-foreground text-xs rounded-full">
                  {target}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <p className="text-xs text-muted-foreground mb-1.5 font-medium">Formatos</p>
            <div className="flex flex-wrap gap-1.5">
              {campaign.adFormats.map((format) => (
                <span key={format} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                  {format}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border bg-secondary/30 px-5 py-3">
        <p className="text-xs text-muted-foreground mb-2 font-medium">Métricas Objetivo</p>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Impresiones</p>
            <p className="text-sm font-medium text-foreground">{campaign.metrics.impressions}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">CTR</p>
            <p className="text-sm font-medium text-foreground">{campaign.metrics.ctr}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">ROAS</p>
            <p className="text-sm font-medium text-emerald-400">{campaign.metrics.roas}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ContentPreviewPage() {
  const [activeTab, setActiveTab] = useState("historias");
  const [activeSection, setActiveSection] = useState<MenuSection>("contenido");
  const [activeMonth, setActiveMonth] = useState("enero");
  const [activeQuarter, setActiveQuarter] = useState("q1");

  return (
    <>
      <Helmet>
        <title>Content Preview | Balazhi Stone</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Welcome Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container-custom section-padding pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <img 
                src={logoBalazhi} 
                alt="Balazhi Stone" 
                className="h-16 md:h-20 lg:h-24 mx-auto mb-8 object-contain"
              />
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6">
                Bienvenido{" "}
                <span className="text-gradient-gold font-medium">Jaime</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Te regalamos unas muestras de contenido, para generar más{" "}
                <span className="text-foreground font-medium">awareness</span> en lo que resta de este mes de diciembre{" "}
                <span className="text-primary">:)</span>
              </p>
              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* Menu Section */}
        <section className="container-custom px-4 md:px-8 pb-8">
          <div className="flex justify-center gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Content based on active section */}
        {activeSection === "estrategia" && (
          <section className="container-custom px-4 md:px-8 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-light mb-2">
                  Plan de Comunicación <span className="text-primary font-medium">2026</span>
                </h2>
                <p className="text-muted-foreground">Estrategia mensual de contenido y campañas</p>
              </div>

              <Tabs value={activeMonth} onValueChange={setActiveMonth} className="w-full">
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm py-4 -mx-4 px-4 md:-mx-8 md:px-8">
                  <TabsList className="w-full h-auto flex-wrap gap-1.5 bg-secondary/50 p-2 rounded-lg">
                    {communicationPlan2026.map((monthPlan) => (
                      <TabsTrigger
                        key={monthPlan.id}
                        value={monthPlan.id}
                        className="flex items-center gap-1.5 min-w-[80px] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-3 py-2 rounded-md transition-all text-sm"
                      >
                        <monthPlan.icon className="w-4 h-4" />
                        <span className="hidden sm:inline">{monthPlan.month}</span>
                        <span className="sm:hidden">{monthPlan.month.slice(0, 3)}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {communicationPlan2026.map((monthPlan) => (
                  <TabsContent key={monthPlan.id} value={monthPlan.id} className="mt-8">
                    <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-lg border border-primary/20">
                      <div className="flex items-center gap-3">
                        <monthPlan.icon className="w-8 h-8 text-primary" />
                        <div>
                          <h3 className="font-semibold text-lg">{monthPlan.month} 2026</h3>
                          <p className="text-muted-foreground text-sm">{monthPlan.theme}</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {monthPlan.items.map((item, index) => (
                        <CommunicationCard key={item.id} item={item} index={index} />
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </motion.div>
          </section>
        )}

        {activeSection === "contenido" && (
          <section className="container-custom px-4 md:px-8 pb-20">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm py-4 -mx-4 px-4 md:-mx-8 md:px-8">
                <TabsList className="w-full h-auto flex-wrap gap-2 bg-secondary/50 p-2 rounded-lg">
                  {tabs.map((tab) => (
                    <TabsTrigger
                      key={tab.id}
                      value={tab.id}
                      className="flex-1 min-w-[120px] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-2.5 rounded-md transition-all"
                    >
                      <span className="font-medium">{tab.label}</span>
                      <span className="ml-2 text-xs opacity-70">({tab.format})</span>
                      {tab.soon && (
                        <Badge variant="outline" className="ml-2 text-[10px] px-1.5 py-0 bg-primary/10 text-primary border-primary/30">
                          Soon
                        </Badge>
                      )}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contentData[tab.id]?.map((card, index) => (
                      <ContentCardComponent key={card.id} card={card} index={index} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>
        )}

        {activeSection === "paidMedia" && (
          <section className="container-custom px-4 md:px-8 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-light mb-2">
                  Plan de Paid Media <span className="text-primary font-medium">2026</span>
                </h2>
                <p className="text-muted-foreground">Estrategia de inversión publicitaria por trimestre</p>
              </div>

              {/* Budget Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border rounded-xl p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Presupuesto Anual</p>
                  <p className="text-2xl font-semibold text-primary">$205,000</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Meta Ads</p>
                  <p className="text-xl font-semibold text-blue-400">$122,000</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Google Ads</p>
                  <p className="text-xl font-semibold text-red-400">$55,000</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">TikTok Ads</p>
                  <p className="text-xl font-semibold text-pink-400">$28,000</p>
                </div>
              </div>

              <Tabs value={activeQuarter} onValueChange={setActiveQuarter} className="w-full">
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm py-4 -mx-4 px-4 md:-mx-8 md:px-8">
                  <TabsList className="w-full h-auto flex gap-2 bg-secondary/50 p-2 rounded-lg">
                    {paidMediaPlan2026.map((quarterPlan) => (
                      <TabsTrigger
                        key={quarterPlan.id}
                        value={quarterPlan.id}
                        className="flex-1 flex flex-col items-center gap-0.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-3 rounded-md transition-all"
                      >
                        <span className="font-bold text-lg">{quarterPlan.quarter}</span>
                        <span className="text-xs opacity-70">{quarterPlan.label}</span>
                        <span className="text-xs font-medium">${quarterPlan.totalBudget.toLocaleString()}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {paidMediaPlan2026.map((quarterPlan) => (
                  <TabsContent key={quarterPlan.id} value={quarterPlan.id} className="mt-8">
                    <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-transparent rounded-lg border border-primary/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <DollarSign className="w-8 h-8 text-primary" />
                          <div>
                            <h3 className="font-semibold text-lg">{quarterPlan.quarter} 2026 - {quarterPlan.label}</h3>
                            <p className="text-muted-foreground text-sm">{quarterPlan.campaigns.length} campañas activas</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Presupuesto Total</p>
                          <p className="text-2xl font-bold text-primary">${quarterPlan.totalBudget.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {quarterPlan.campaigns.map((campaign, index) => (
                        <PaidMediaCard key={campaign.id} campaign={campaign} index={index} />
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </motion.div>
          </section>
        )}

        {activeSection === "crmMensajes" && (
          <section className="container-custom px-4 md:px-8 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-light mb-2">
                  Bandeja de <span className="text-primary font-medium">Mensajes</span>
                </h2>
                <p className="text-muted-foreground">Gestiona todas tus conversaciones desde un solo lugar</p>
              </div>

              {/* Platform Cards */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                {messagingPlatforms.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <div
                      key={platform.id}
                      className={`relative bg-card border rounded-xl p-4 transition-all ${
                        platform.connected 
                          ? "border-border hover:border-primary/50 cursor-pointer" 
                          : "border-dashed border-border/50"
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`w-12 h-12 rounded-full ${platform.bgColor} flex items-center justify-center mb-3`}>
                          <Icon className={`w-6 h-6 ${platform.color}`} />
                        </div>
                        <p className="font-medium text-sm mb-1">{platform.name}</p>
                        {platform.connected ? (
                          <>
                            <div className="flex items-center gap-1 text-xs text-emerald-400">
                              <CheckCheck className="w-3 h-3" />
                              <span>Conectado</span>
                            </div>
                            {platform.unreadCount > 0 && (
                              <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                                {platform.unreadCount}
                              </div>
                            )}
                          </>
                        ) : (
                          <button className="mt-2 flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs rounded-lg transition-colors">
                            <Link2 className="w-3 h-3" />
                            <span>Conectar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Unified Inbox */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conversations List */}
                <div className="lg:col-span-1 bg-card border border-border rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-border">
                    <h3 className="font-semibold flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      Conversaciones
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {conversationsData.filter(c => c.unread).length} sin leer
                    </p>
                  </div>
                  <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
                    {conversationsData.map((conv) => {
                      const platform = messagingPlatforms.find(p => p.id === conv.platform);
                      const Icon = platform?.icon || MessageSquare;
                      return (
                        <div
                          key={conv.id}
                          className={`p-4 hover:bg-secondary/50 cursor-pointer transition-colors ${
                            conv.unread ? "bg-primary/5" : ""
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-full ${platform?.bgColor} flex items-center justify-center shrink-0`}>
                              <Icon className={`w-5 h-5 ${platform?.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <p className={`font-medium text-sm truncate ${conv.unread ? "text-foreground" : "text-muted-foreground"}`}>
                                  {conv.contactName}
                                </p>
                                <span className="text-xs text-muted-foreground shrink-0 ml-2">{conv.lastMessageTime}</span>
                              </div>
                              <p className={`text-xs truncate ${conv.unread ? "text-foreground" : "text-muted-foreground"}`}>
                                {conv.lastMessage}
                              </p>
                            </div>
                            {conv.unread && (
                              <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Chat View */}
                <div className="lg:col-span-2 bg-card border border-border rounded-xl overflow-hidden flex flex-col">
                  {/* Chat Header */}
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                        <Phone className="w-5 h-5 text-green-500" />
                      </div>
                      <div>
                        <p className="font-medium">Arq. Roberto Mendoza</p>
                        <p className="text-xs text-muted-foreground">WhatsApp Business</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Lead Activo</Badge>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[350px] bg-secondary/20">
                    {conversationsData[0].messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "business" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-2xl ${
                            msg.sender === "business"
                              ? "bg-primary text-primary-foreground rounded-br-md"
                              : "bg-card border border-border rounded-bl-md"
                          }`}
                        >
                          <p className="text-sm">{msg.content}</p>
                          <div className={`flex items-center justify-end gap-1 mt-1 ${
                            msg.sender === "business" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}>
                            <span className="text-xs">{msg.time}</span>
                            {msg.sender === "business" && (
                              <CheckCheck className={`w-3 h-3 ${msg.read ? "text-blue-400" : ""}`} />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        placeholder="Escribe un mensaje..."
                        className="flex-1 bg-secondary/50 border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <button className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connect Platforms CTA */}
              <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-secondary/50 rounded-xl border border-primary/20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold mb-1">Conecta más plataformas</h3>
                    <p className="text-sm text-muted-foreground">
                      Centraliza todas tus conversaciones de Facebook Messenger y TikTok en un solo lugar.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                      <Facebook className="w-4 h-4" />
                      <span className="text-sm font-medium">Conectar Facebook</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors">
                      <Music2 className="w-4 h-4" />
                      <span className="text-sm font-medium">Conectar TikTok</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        )}

        {activeSection === "crmLeads" && (
          <section className="container-custom px-4 md:px-8 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-light mb-2">
                  Dashboard de <span className="text-primary font-medium">Leads</span>
                </h2>
                <p className="text-muted-foreground">Seguimiento y conversión de prospectos</p>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Total Leads</p>
                  <p className="text-3xl font-bold text-foreground">{leadsData.length}</p>
                  <p className="text-xs text-emerald-400 mt-1">+8 este mes</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Pipeline Value</p>
                  <p className="text-2xl font-bold text-primary">${(leadsData.reduce((acc, l) => acc + l.value, 0) / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-muted-foreground mt-1">MXN</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Cerrados</p>
                  <p className="text-3xl font-bold text-emerald-400">{leadsData.filter(l => l.status === "cerrado").length}</p>
                  <p className="text-xs text-muted-foreground mt-1">${(leadsData.filter(l => l.status === "cerrado").reduce((acc, l) => acc + l.value, 0) / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Tasa Conversión</p>
                  <p className="text-3xl font-bold text-foreground">{((leadsData.filter(l => l.status === "cerrado").length / leadsData.length) * 100).toFixed(0)}%</p>
                  <p className="text-xs text-emerald-400 mt-1">+5% vs mes anterior</p>
                </div>
              </div>

              {/* Funnel Visualization */}
              <div className="bg-card border border-border rounded-xl p-6 mb-8">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Funnel de Ventas
                </h3>
                <div className="space-y-3">
                  {funnelStages.map((stage, index) => {
                    const count = leadsData.filter(l => l.status === stage).length;
                    const value = leadsData.filter(l => l.status === stage).reduce((acc, l) => acc + l.value, 0);
                    const maxCount = Math.max(...funnelStages.map(s => leadsData.filter(l => l.status === s).length));
                    const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
                    const config = leadStatusConfig[stage];
                    
                    return (
                      <div key={stage} className="flex items-center gap-4">
                        <div className="w-24 text-sm">
                          <Badge className={`${config.className} border text-xs`}>{config.label}</Badge>
                        </div>
                        <div className="flex-1">
                          <div className="h-8 bg-secondary/50 rounded-lg overflow-hidden relative">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                              className={`h-full ${config.className.replace('/20', '/40')} rounded-lg`}
                            />
                            <div className="absolute inset-0 flex items-center justify-between px-3">
                              <span className="text-sm font-medium">{count} leads</span>
                              <span className="text-sm text-muted-foreground">${(value / 1000).toFixed(0)}K</span>
                            </div>
                          </div>
                        </div>
                        {index < funnelStages.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Source Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Leads por Origen
                  </h3>
                  <div className="space-y-3">
                    {(Object.keys(leadSourceConfig) as LeadSource[]).map((source) => {
                      const count = leadsData.filter(l => l.source === source).length;
                      const config = leadSourceConfig[source];
                      const Icon = config.icon;
                      
                      return (
                        <div key={source} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icon className={`w-4 h-4 ${config.color}`} />
                            <span className="text-sm">{config.label}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                              <div
                                className={`h-full ${config.color.replace('text-', 'bg-')}`}
                                style={{ width: `${(count / leadsData.length) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium w-8 text-right">{count}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-primary" />
                    Valor por Origen
                  </h3>
                  <div className="space-y-3">
                    {(Object.keys(leadSourceConfig) as LeadSource[])
                      .map(source => ({
                        source,
                        value: leadsData.filter(l => l.source === source).reduce((acc, l) => acc + l.value, 0)
                      }))
                      .sort((a, b) => b.value - a.value)
                      .map(({ source, value }) => {
                        const config = leadSourceConfig[source];
                        const Icon = config.icon;
                        const maxValue = Math.max(...(Object.keys(leadSourceConfig) as LeadSource[]).map(s => 
                          leadsData.filter(l => l.source === s).reduce((acc, l) => acc + l.value, 0)
                        ));
                        
                        return (
                          <div key={source} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Icon className={`w-4 h-4 ${config.color}`} />
                              <span className="text-sm">{config.label}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-secondary rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${config.color.replace('text-', 'bg-')}`}
                                  style={{ width: `${(value / maxValue) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium w-16 text-right">${(value / 1000).toFixed(0)}K</span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>

              {/* Recent Leads Table */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Leads Recientes
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-secondary/50">
                      <tr>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Lead</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Origen</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Producto</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Valor</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Status</th>
                        <th className="text-left text-xs font-medium text-muted-foreground p-3">Último Contacto</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leadsData.slice(0, 8).map((lead) => {
                        const sourceConfig = leadSourceConfig[lead.source];
                        const statusConf = leadStatusConfig[lead.status];
                        const SourceIcon = sourceConfig.icon;
                        
                        return (
                          <tr key={lead.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                            <td className="p-3">
                              <div>
                                <p className="font-medium text-sm">{lead.name}</p>
                                {lead.company && <p className="text-xs text-muted-foreground">{lead.company}</p>}
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-1.5">
                                <SourceIcon className={`w-3.5 h-3.5 ${sourceConfig.color}`} />
                                <span className="text-xs">{sourceConfig.label}</span>
                              </div>
                            </td>
                            <td className="p-3 text-sm text-muted-foreground max-w-[150px] truncate">{lead.product}</td>
                            <td className="p-3 text-sm font-medium">${(lead.value / 1000).toFixed(0)}K</td>
                            <td className="p-3">
                              <Badge className={`${statusConf.className} border text-xs`}>{statusConf.label}</Badge>
                            </td>
                            <td className="p-3 text-xs text-muted-foreground">{lead.lastContact}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          </section>
        )}

        <footer className="border-t border-border py-8">
          <div className="container-custom px-4 text-center">
            <p className="text-sm text-muted-foreground">
              Contenido exclusivo para revisión interna •{" "}
              <span className="text-primary">Balazhi Stone</span> © 2024
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
