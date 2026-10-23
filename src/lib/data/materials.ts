import type { IconName } from '@/components/icons/Icon';

export type MaterialInfo = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  apiMaterial: string;
  color: string;
  icon: IconName;
  encyclopedia: {
    what: string;
    howToRecognize: string;
    recyclable: string;
    degradation: string;
    howToRecycle: string;
    whatIsMade: string;
  };
};

const MATERIALS: Record<string, MaterialInfo> = {
  pilas: {
    slug: 'pilas',
    title: 'Pilas y baterías',
    shortTitle: 'Pilas',
    description: 'Puntos para reciclar pilas y baterías en Bogotá.',
    apiMaterial: 'Pilas',
    color: 'violet',
    icon: 'lucide:battery',
    encyclopedia: {
      what: 'Las pilas y baterías contienen metales pesados y químicos que contaminan suelos y agua si se desechan en la basura común.',
      howToRecognize:
        'Dispositivos cilíndricos o planos que almacenan energía: AA, AAA, de botón, de celular o de vehículo.',
      recyclable:
        'Sí. Deben llevarse a puntos ecológicos especializados; nunca al contenedor verde.',
      degradation:
        'Pueden tardar entre 100 y 1.000 años en degradarse, liberando sustancias tóxicas.',
      howToRecycle:
        'Guárdalas en un recipiente seguro y llévalas a un punto ecológico autorizado.',
      whatIsMade:
        'Metales recuperables (zinc, níquel, litio, plomo) y nuevas pilas o componentes industriales.',
    },
  },
  plastico: {
    slug: 'plastico',
    title: 'Plástico',
    shortTitle: 'Plástico',
    description: 'Dónde llevar botellas PET y otros plásticos reciclables en Bogotá.',
    apiMaterial: 'Plástico',
    color: 'blue',
    icon: 'lucide:recycle',
    encyclopedia: {
      what: 'El plástico es un polímero sintético muy usado en envases, bolsas y productos de un solo uso.',
      howToRecognize:
        'Busca el símbolo de reciclaje con un número del 1 al 7. El PET (1) es el más común en botellas.',
      recyclable:
        'Depende del tipo. PET y HDPE suelen ser reciclables; otros requieren puntos especializados.',
      degradation: 'Una botella PET puede tardar entre 100 y 500 años en degradarse.',
      howToRecycle:
        'Enjuaga, aplasta y deposita en el contenedor azul o llévalo a un punto ecológico.',
      whatIsMade:
        'Nuevas botellas, fibras textiles, muebles y materiales de construcción.',
    },
  },
  papel: {
    slug: 'papel',
    title: 'Papel y cartón',
    shortTitle: 'Papel',
    description: 'Dónde reciclar papel, cartón y empaques en Bogotá.',
    apiMaterial: 'Papel',
    color: 'amber',
    icon: 'lucide:file-text',
    encyclopedia: {
      what: 'El papel y cartón provienen de fibras de celulosa y son los residuos reciclables más comunes en hogares.',
      howToRecognize:
        'Periódicos, cajas de cartón, cuadernos, empaques de papel (sin capa plástica).',
      recyclable:
        'Sí, siempre que estén limpios y secos. Evita papel con grasa o plastificado.',
      degradation:
        'Entre 2 y 6 meses en condiciones naturales; mucho más rápido que el plástico.',
      howToRecycle:
        'Dobla las cajas, retira cinta adhesiva y deposita en contenedor blanco o punto ecológico.',
      whatIsMade: 'Nuevo papel, cartón corrugado, empaques y material de embalaje.',
    },
  },
  carton: {
    slug: 'carton',
    title: 'Cartón',
    shortTitle: 'Cartón',
    description: 'Centros de acopio de cartón y empaques en Bogotá.',
    apiMaterial: 'Cartón',
    color: 'orange',
    icon: 'lucide:package',
    encyclopedia: {
      what: 'Material fabricado con capas de papel prensado, muy usado en empaques y cajas de envío.',
      howToRecognize: 'Cajas de cereal, de electrodomésticos, tubos de papel higiénico.',
      recyclable: 'Sí. Debe estar limpio y sin restos de comida.',
      degradation: 'Aproximadamente 2 meses en condiciones húmedas.',
      howToRecycle:
        'Aplasta las cajas para ahorrar espacio y deposítalas en contenedor blanco.',
      whatIsMade: 'Nuevo cartón corrugado, tableros y material de embalaje.',
    },
  },
  vidrio: {
    slug: 'vidrio',
    title: 'Vidrio',
    shortTitle: 'Vidrio',
    description: 'Puntos de reciclaje de vidrio en Bogotá.',
    apiMaterial: 'Vidrio',
    color: 'emerald',
    icon: 'lucide:bottle-wine',
    encyclopedia: {
      what: 'Material inorgánico hecho de sílice fundida, usado en botellas, frascos y ventanas.',
      howToRecognize: 'Botellas de vidrio, frascos de conservas, envases de bebidas.',
      recyclable: 'Sí, el vidrio se puede reciclar infinitamente sin perder calidad.',
      degradation: 'Más de 4.000 años en un vertedero; no se biodegrada.',
      howToRecycle:
        'Enjuaga, retira tapas metálicas y deposita en contenedor verde o punto ecológico.',
      whatIsMade: 'Nuevas botellas, frascos, fibra de vidrio y material de construcción.',
    },
  },
  electronicos: {
    slug: 'electronicos',
    title: 'Electrónicos',
    shortTitle: 'Electrónicos',
    description: 'Dónde reciclar equipos electrónicos y RAEE en Bogotá.',
    apiMaterial: 'Electrónicos',
    color: 'red',
    icon: 'lucide:laptop',
    encyclopedia: {
      what: 'Residuos de aparatos eléctricos y electrónicos (RAEE): celulares, computadores, cables.',
      howToRecognize:
        'Cualquier dispositivo con batería, cable o placa electrónica que ya no funciona.',
      recyclable:
        'Sí, en puntos especializados. Contienen metales preciosos recuperables.',
      degradation:
        'Los componentes electrónicos no se biodegradan y liberan metales pesados.',
      howToRecycle:
        'No los tires a la basura. Llévalos a un punto ecológico o programa de recolección.',
      whatIsMade:
        'Metales recuperados, plásticos reciclados y componentes reutilizables.',
    },
  },
  aceite: {
    slug: 'aceite',
    title: 'Aceite usado',
    shortTitle: 'Aceite',
    description: 'Centros de recolección de aceite de cocina usado en Bogotá.',
    apiMaterial: 'Aceite',
    color: 'yellow',
    icon: 'lucide:barrel',
    encyclopedia: {
      what: 'Aceite vegetal usado en cocina que no debe verterse al desagüe ni mezclarse con basura común.',
      howToRecognize:
        'Aceite de freír o cocinar que ya no es reutilizable, oscuro y con residuos.',
      recyclable:
        'Sí, se transforma en biodiesel, jabones y otros productos industriales.',
      degradation: 'Un litro de aceite contamina hasta 1.000 litros de agua.',
      howToRecycle:
        'Enfría, guarda en botella plástica cerrada y llévalo a un punto de recolección.',
      whatIsMade: 'Biodiesel, jabón industrial y lubricantes.',
    },
  },
};

export const MATERIAL_LIST = Object.values(MATERIALS);

export const MATERIAL_SLUGS = Object.keys(MATERIALS);

export function getMaterial(slug: string): MaterialInfo | undefined {
  return MATERIALS[slug];
}
