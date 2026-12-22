import type { StaticImageData } from 'next/image';

import jimnyHeroImg from '@/src/assets/images/jimny_hero_studio_1797947599434.jpg';
import jimnySideRedImg from '@/src/assets/images/jimny_360_side_red_1797948275448.jpg';
import jimnyFrontRedImg from '@/src/assets/images/jimny_360_front_red_1797948280149.jpg';
import jimnyRear34RedImg from '@/src/assets/images/jimny_360_rear_34_red_1797948281989.jpg';
import jimnyRearRedImg from '@/src/assets/images/jimny_360_rear_red_1797948280488.jpg';
import grandVitaraHeroImg from '@/src/assets/images/grand_vitara_studio_1797947601810.jpg';
import grandVitaraFrontRedImg from '@/src/assets/images/grand_vitara_front_red_1797949151868.jpg';
import grandVitaraSideRedImg from '@/src/assets/images/grand_vitara_side_red_1797948281345.jpg';
import grandVitaraRear34RedImg from '@/src/assets/images/grand_vitara_rear_34_red_1797949152217.jpg';
import grandVitaraRearRedImg from '@/src/assets/images/grand_vitara_rear_red_1797949152130.jpg';
import fronxHeroImg from '@/src/assets/images/fronx_studio_1797947602521.jpg';
import fronxFrontRedImg from '@/src/assets/images/fronx_front_red_1797949154150.jpg';
import fronxSideRedImg from '@/src/assets/images/fronx_side_red_1797948282484.jpg';
import fronxRear34RedImg from '@/src/assets/images/fronx_rear_34_red_1797949152116.jpg';
import fronxRearRedImg from '@/src/assets/images/fronx_rear_red_1797949154175.jpg';
import wheelPackImg from '@/src/assets/images/accessory_wheel_pack_1797947600417.jpg';
import roofRackImg from '@/src/assets/images/accessory_roof_rack_1797947601555.jpg';
import skidPlateImg from '@/src/assets/images/accessory_skid_plate_1797947601095.jpg';

export type ModelKey = 'jimny' | 'grand-vitara' | 'fronx';

export type ViewMode = 'hero' | 'front' | 'side' | 'back' | 'spin360';

export interface StudioPlate {
  id: string;
  angleDeg: number;
  label: string;
  caption: string;
  image: StaticImageData;
  imageAlt: string;
  /** True when the source photo uses high-chroma Sizzling Red paint for lossless multi-color recoloring */
  isRecolorable: boolean;
  /** True to mirror horizontally for symmetric orbital continuity */
  mirrorX?: boolean;
}

export interface VehicleMetric {
  val: string;
  lbl: string;
}

export interface VehicleTrim {
  id: string;
  name: string;
  transmission: string;
  price: number;
}

export interface SpecBlock {
  code: string;
  title: string;
  rows: Array<[string, string]>;
}

export interface VehicleModel {
  key: ModelKey;
  tabLabel: string;
  name: string;
  chassis: string;
  badge: string;
  image: StaticImageData;
  imageAlt: string;
  caption: string;
  /** Native paint color of the default 3/4 hero studio plate */
  heroNativeColor: string;
  /** True if the hero 3/4 plate itself supports lossless crimson-chroma paint recoloring */
  heroIsRecolorable: boolean;
  frontPlate: StudioPlate;
  sidePlate: StudioPlate;
  rearPlate: StudioPlate;
  spin360Plates: StudioPlate[];
  desc: string;
  metrics: [VehicleMetric, VehicleMetric, VehicleMetric];
  trims: VehicleTrim[];
  defaultTrim: string;
  defaultColor: string;
  specs: SpecBlock[];
}

export interface PaintFinish {
  name: string;
  hex: string;
  swatchClass: string;
  note: string;
}

export interface AccessoryItem {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  image: StaticImageData | null;
  imageAlt: string;
  desc: string;
  specs: Array<[string, string]>;
  compatibleWith: ModelKey[];
}

export interface SavedBuildRecord {
  id: string;
  refCode: string;
  type: 'saved' | 'reservation';
  createdAt: string;
  modelKey: ModelKey;
  modelName: string;
  trimId: string;
  trimName: string;
  color: string;
  addonIds: string[];
  addonNames: string[];
  basePrice: number;
  addonsTotal: number;
  grandTotal: number;
  customer?: {
    fullName: string;
    phone: string;
    email: string;
    studioCity: string;
  };
}

export const BOOKING_TOKEN_AMOUNT = 11000;

export const PAINT_FINISHES: PaintFinish[] = [
  {
    name: 'Pearl Arctic White',
    hex: '#FFFFFF',
    swatchClass: 'bg-surface-lowest',
    note: 'Standard',
  },
  {
    name: 'Bluish Black',
    hex: '#1B1B1E',
    swatchClass: 'bg-primary-container',
    note: 'Metallic',
  },
  {
    name: 'Granite Gray',
    hex: '#47464B',
    swatchClass: 'bg-on-surface-variant',
    note: 'Metallic',
  },
  {
    name: 'Sizzling Red',
    hex: '#B90E15',
    swatchClass: 'bg-secondary',
    note: 'Dual Coat',
  },
];

export const NEXA_STUDIOS: string[] = [
  'New Delhi — Connaught Place',
  'Gurugram — Golf Course Road',
  'Mumbai — Lower Parel',
  'Bengaluru — Indiranagar',
  'Hyderabad — Jubilee Hills',
  'Pune — Baner',
  'Chennai — Anna Nagar',
  'Ahmedabad — SG Highway',
];

export const MODELS: Record<ModelKey, VehicleModel> = {
  jimny: {
    key: 'jimny',
    tabLabel: 'Jimny 4x4',
    name: 'Jimny AllGrip Pro',
    chassis: 'CHASSIS · JB74W-5DR',
    badge: 'JIMNY 5-DOOR · ALLGRIP PRO',
    image: jimnyHeroImg,
    imageAlt: 'Maruti Suzuki Jimny AllGrip Pro five-door SUV three-quarter front studio view',
    caption: 'STUDIO PLATE 01 · 3/4 FRONT ELEVATION',
    heroNativeColor: 'Pearl Arctic White',
    heroIsRecolorable: false,
    frontPlate: {
      id: 'jimny-front',
      angleDeg: 0,
      label: 'Front',
      caption: 'STUDIO PLATE 02 · 0° FRONT ELEVATION',
      image: jimnyFrontRedImg,
      imageAlt: 'Maruti Suzuki Jimny AllGrip Pro straight front elevation studio view',
      isRecolorable: true,
    },
    sidePlate: {
      id: 'jimny-side-left',
      angleDeg: 270,
      label: 'Side View',
      caption: 'STUDIO PLATE 03 · 90° SIDE ELEVATION',
      image: jimnySideRedImg,
      imageAlt: 'Maruti Suzuki Jimny AllGrip Pro pure side profile studio view',
      isRecolorable: true,
    },
    rearPlate: {
      id: 'jimny-rear',
      angleDeg: 180,
      label: 'Back',
      caption: 'STUDIO PLATE 04 · 180° REAR ELEVATION',
      image: jimnyRearRedImg,
      imageAlt: 'Maruti Suzuki Jimny AllGrip Pro straight rear elevation studio view',
      isRecolorable: true,
    },
    spin360Plates: [
      {
        id: 'jimny-front',
        angleDeg: 0,
        label: 'Front',
        caption: '360° ORBIT · 0° FRONT ELEVATION',
        image: jimnyFrontRedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro front elevation view',
        isRecolorable: true,
      },
      {
        id: 'jimny-side-right',
        angleDeg: 60,
        label: 'Side Right',
        caption: '360° ORBIT · 60° SIDE PROFILE (R)',
        image: jimnySideRedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro right side profile view',
        isRecolorable: true,
        mirrorX: true,
      },
      {
        id: 'jimny-rear-34-right',
        angleDeg: 120,
        label: 'Rear 3/4 R',
        caption: '360° ORBIT · 120° REAR QUARTER (R)',
        image: jimnyRear34RedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro rear three-quarter right view',
        isRecolorable: true,
      },
      {
        id: 'jimny-rear',
        angleDeg: 180,
        label: 'Rear',
        caption: '360° ORBIT · 180° REAR ELEVATION',
        image: jimnyRearRedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro rear elevation view',
        isRecolorable: true,
      },
      {
        id: 'jimny-rear-34-left',
        angleDeg: 240,
        label: 'Rear 3/4 L',
        caption: '360° ORBIT · 240° REAR QUARTER (L)',
        image: jimnyRear34RedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro rear three-quarter left view',
        isRecolorable: true,
        mirrorX: true,
      },
      {
        id: 'jimny-side-left',
        angleDeg: 300,
        label: 'Side Left',
        caption: '360° ORBIT · 300° SIDE PROFILE (L)',
        image: jimnySideRedImg,
        imageAlt: 'Maruti Suzuki Jimny AllGrip Pro left side profile view',
        isRecolorable: true,
      },
    ],
    desc: 'Five-door ladder-frame 4x4 hardware engineered with a low-range transfer case, 3-link rigid axle suspension, and modular factory mounting points.',
    metrics: [
      { val: '1,462 CC', lbl: 'K15B Inline-4' },
      { val: '104.8 PS', lbl: '6,000 RPM' },
      { val: '210 MM', lbl: 'Clearance' },
    ],
    trims: [
      { id: 'zeta-mt', name: 'Zeta 5MT 4x4', transmission: '5-Speed Manual', price: 1269000 },
      { id: 'alpha-mt', name: 'Alpha 5MT 4x4', transmission: '5-Speed Manual', price: 1356000 },
      { id: 'zeta-at', name: 'Zeta 4AT 4x4', transmission: '4-Speed Auto', price: 1375000 },
      { id: 'alpha-at', name: 'Alpha 4AT Dual', transmission: '4-Speed Auto', price: 1477000 },
    ],
    defaultTrim: 'alpha-at',
    defaultColor: 'Pearl Arctic White',
    specs: [
      {
        code: 'SPEC 01',
        title: 'Powertrain & Gearbox',
        rows: [
          ['Engine', '1,462 cc K15B'],
          ['Max Output', '104.8 PS @ 6,000'],
          ['Peak Torque', '134.2 Nm @ 4,000'],
          ['Mileage (ARAI)', '16.39 km/l'],
        ],
      },
      {
        code: 'SPEC 02',
        title: 'Chassis & Driveline',
        rows: [
          ['Frame', 'Ladder Frame'],
          ['Drivetrain', 'AllGrip Pro 4WD'],
          ['Transfer Case', '2H / 4H / 4L'],
          ['Axle Type', '3-Link Rigid'],
        ],
      },
      {
        code: 'SPEC 03',
        title: 'Off-Road Geometry',
        rows: [
          ['Clearance', '210 mm'],
          ['Approach', '36 deg'],
          ['Breakover', '24 deg'],
          ['Departure', '47 deg'],
        ],
      },
      {
        code: 'SPEC 04',
        title: 'Safety & Cockpit',
        rows: [
          ['Airbags', '6 Standard'],
          ['Traction', 'Brake LSD + ESP'],
          ['Display', '9" SmartPlay Pro+'],
          ['Headlamps', 'LED + Washer'],
        ],
      },
    ],
  },
  'grand-vitara': {
    key: 'grand-vitara',
    tabLabel: 'Grand Vitara',
    name: 'Grand Vitara Hybrid',
    chassis: 'CHASSIS · YFG-HEV',
    badge: 'GRAND VITARA · INTELLIGENT ELECTRIC HYBRID',
    image: grandVitaraHeroImg,
    imageAlt: 'Maruti Suzuki Grand Vitara Hybrid mid-size SUV three-quarter front studio view',
    caption: 'STUDIO PLATE 02 · STRONG HYBRID SPEC',
    heroNativeColor: 'Granite Gray',
    heroIsRecolorable: false,
    frontPlate: {
      id: 'gv-front',
      angleDeg: 0,
      label: 'Front',
      caption: 'STUDIO PLATE 02 · 0° FRONT ELEVATION',
      image: grandVitaraFrontRedImg,
      imageAlt: 'Maruti Suzuki Grand Vitara Hybrid straight front elevation studio view',
      isRecolorable: true,
    },
    sidePlate: {
      id: 'gv-side-right',
      angleDeg: 90,
      label: 'Side View',
      caption: 'STUDIO PLATE 03 · 90° SIDE ELEVATION',
      image: grandVitaraSideRedImg,
      imageAlt: 'Maruti Suzuki Grand Vitara Hybrid pure side profile studio view',
      isRecolorable: true,
    },
    rearPlate: {
      id: 'gv-rear',
      angleDeg: 180,
      label: 'Back',
      caption: 'STUDIO PLATE 04 · 180° REAR ELEVATION',
      image: grandVitaraRearRedImg,
      imageAlt: 'Maruti Suzuki Grand Vitara Hybrid straight rear elevation studio view',
      isRecolorable: true,
    },
    spin360Plates: [
      {
        id: 'gv-front',
        angleDeg: 0,
        label: 'Front',
        caption: '360° ORBIT · 0° FRONT ELEVATION',
        image: grandVitaraFrontRedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid front elevation view',
        isRecolorable: true,
      },
      {
        id: 'gv-side-right',
        angleDeg: 60,
        label: 'Side Right',
        caption: '360° ORBIT · 60° SIDE PROFILE (R)',
        image: grandVitaraSideRedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid right side profile view',
        isRecolorable: true,
      },
      {
        id: 'gv-rear-34-right',
        angleDeg: 120,
        label: 'Rear 3/4 R',
        caption: '360° ORBIT · 120° REAR QUARTER (R)',
        image: grandVitaraRear34RedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid rear three-quarter right view',
        isRecolorable: true,
      },
      {
        id: 'gv-rear',
        angleDeg: 180,
        label: 'Back',
        caption: '360° ORBIT · 180° REAR ELEVATION',
        image: grandVitaraRearRedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid rear elevation view',
        isRecolorable: true,
      },
      {
        id: 'gv-rear-34-left',
        angleDeg: 240,
        label: 'Rear 3/4 L',
        caption: '360° ORBIT · 240° REAR QUARTER (L)',
        image: grandVitaraRear34RedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid rear three-quarter left view',
        isRecolorable: true,
        mirrorX: true,
      },
      {
        id: 'gv-side-left',
        angleDeg: 300,
        label: 'Side Left',
        caption: '360° ORBIT · 300° SIDE PROFILE (L)',
        image: grandVitaraSideRedImg,
        imageAlt: 'Maruti Suzuki Grand Vitara Hybrid left side profile view',
        isRecolorable: true,
        mirrorX: true,
      },
    ],
    desc: 'Mid-size architectural SUV combining Atkinson-cycle e-CVT strong hybrid propulsion with optional AllGrip Select AWD capability.',
    metrics: [
      { val: '1,490 CC', lbl: 'M15D Hybrid' },
      { val: '115.5 PS', lbl: 'Combined Output' },
      { val: '27.97 KM/L', lbl: 'ARAI Efficiency' },
    ],
    trims: [
      { id: 'delta-mt', name: 'Delta Smart Hybrid', transmission: '5-Speed Manual', price: 1210000 },
      { id: 'zeta-at', name: 'Zeta+ e-CVT', transmission: 'e-CVT Auto', price: 1799000 },
      { id: 'alpha-awd', name: 'Alpha AllGrip AWD', transmission: '5-Speed AWD', price: 1691000 },
      { id: 'alpha-hev', name: 'Alpha+ e-CVT Dual', transmission: 'e-CVT Auto', price: 1977000 },
    ],
    defaultTrim: 'alpha-hev',
    defaultColor: 'Granite Gray',
    specs: [
      {
        code: 'SPEC 01',
        title: 'Hybrid Powertrain',
        rows: [
          ['Engine', '1,490 cc 3-Cyl'],
          ['Battery', '177.6V Li-Ion'],
          ['Transmission', 'e-CVT Automatic'],
          ['Mileage (ARAI)', '27.97 km/l'],
        ],
      },
      {
        code: 'SPEC 02',
        title: 'Chassis & Dynamics',
        rows: [
          ['Platform', 'Global C-Platform'],
          ['Drive Modes', 'EV / Eco / Power'],
          ['Brakes', 'All-Wheel Disc'],
          ['Wheelbase', '2,600 mm'],
        ],
      },
      {
        code: 'SPEC 03',
        title: 'Dimensions & Capacity',
        rows: [
          ['Length', '4,345 mm'],
          ['Clearance', '210 mm'],
          ['Boot Space', '373 Litres'],
          ['Fuel Tank', '45 Litres'],
        ],
      },
      {
        code: 'SPEC 04',
        title: 'Cockpit & Telemetry',
        rows: [
          ['Cluster', '7" Digital HUD'],
          ['Camera', '360° Surround'],
          ['Seating', 'Ventilated Front'],
          ['Airbags', '6 Standard'],
        ],
      },
    ],
  },
  fronx: {
    key: 'fronx',
    tabLabel: 'FRONX Turbo',
    name: 'FRONX 1.0L Turbo',
    chassis: 'CHASSIS · YTB-BOOSTERJET',
    badge: 'FRONX · 1.0L BOOSTERJET TURBO',
    image: fronxHeroImg,
    imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo coupe-crossover three-quarter front studio view',
    caption: 'STUDIO PLATE 03 · TURBO COUPE CROSSOVER',
    heroNativeColor: 'Sizzling Red',
    heroIsRecolorable: true,
    frontPlate: {
      id: 'fronx-front',
      angleDeg: 0,
      label: 'Front',
      caption: 'STUDIO PLATE 02 · 0° FRONT ELEVATION',
      image: fronxFrontRedImg,
      imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo straight front elevation studio view',
      isRecolorable: true,
    },
    sidePlate: {
      id: 'fronx-side-left',
      angleDeg: 270,
      label: 'Side View',
      caption: 'STUDIO PLATE 03 · 90° SIDE ELEVATION',
      image: fronxSideRedImg,
      imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo pure side profile studio view',
      isRecolorable: true,
    },
    rearPlate: {
      id: 'fronx-rear',
      angleDeg: 180,
      label: 'Back',
      caption: 'STUDIO PLATE 04 · 180° REAR ELEVATION',
      image: fronxRearRedImg,
      imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo straight rear elevation studio view',
      isRecolorable: true,
    },
    spin360Plates: [
      {
        id: 'fronx-front',
        angleDeg: 0,
        label: 'Front',
        caption: '360° ORBIT · 0° FRONT ELEVATION',
        image: fronxFrontRedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo front elevation view',
        isRecolorable: true,
      },
      {
        id: 'fronx-side-r',
        angleDeg: 60,
        label: 'Side Right',
        caption: '360° ORBIT · 60° SIDE PROFILE (R)',
        image: fronxSideRedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo right side profile view',
        isRecolorable: true,
        mirrorX: true,
      },
      {
        id: 'fronx-rear-34-r',
        angleDeg: 120,
        label: 'Rear 3/4 R',
        caption: '360° ORBIT · 120° REAR QUARTER (R)',
        image: fronxRear34RedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo rear three-quarter right view',
        isRecolorable: true,
      },
      {
        id: 'fronx-rear',
        angleDeg: 180,
        label: 'Back',
        caption: '360° ORBIT · 180° REAR ELEVATION',
        image: fronxRearRedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo rear elevation view',
        isRecolorable: true,
      },
      {
        id: 'fronx-rear-34-l',
        angleDeg: 240,
        label: 'Rear 3/4 L',
        caption: '360° ORBIT · 240° REAR QUARTER (L)',
        image: fronxRear34RedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo rear three-quarter left view',
        isRecolorable: true,
        mirrorX: true,
      },
      {
        id: 'fronx-side-l',
        angleDeg: 300,
        label: 'Side Left',
        caption: '360° ORBIT · 300° SIDE PROFILE (L)',
        image: fronxSideRedImg,
        imageAlt: 'Maruti Suzuki FRONX 1.0L Turbo left side profile view',
        isRecolorable: true,
      },
    ],
    desc: 'Compact aerodynamic coupe-crossover powered by a direct-injection 1.0L Boosterjet turbo engine with paddle-shift 6-speed automatic.',
    metrics: [
      { val: '998 CC', lbl: 'K10C Boosterjet' },
      { val: '100.0 PS', lbl: '5,500 RPM' },
      { val: '147.6 NM', lbl: '2,000 RPM' },
    ],
    trims: [
      { id: 'delta-plus-t', name: 'Delta+ 1.0 Turbo MT', transmission: '5-Speed Manual', price: 972000 },
      { id: 'zeta-t-mt', name: 'Zeta 1.0 Turbo MT', transmission: '5-Speed Manual', price: 1055000 },
      { id: 'alpha-t-mt', name: 'Alpha 1.0 Turbo MT', transmission: '5-Speed Manual', price: 1147000 },
      { id: 'alpha-t-at', name: 'Alpha 1.0 Turbo 6AT', transmission: '6-Speed Auto', price: 1208000 },
    ],
    defaultTrim: 'alpha-t-at',
    defaultColor: 'Sizzling Red',
    specs: [
      {
        code: 'SPEC 01',
        title: 'Boosterjet Engine',
        rows: [
          ['Engine', '998 cc Turbo'],
          ['Max Output', '100.0 PS @ 5,500'],
          ['Peak Torque', '147.6 Nm'],
          ['Mileage (ARAI)', '20.01 km/l'],
        ],
      },
      {
        code: 'SPEC 02',
        title: 'Drivetrain & Chassis',
        rows: [
          ['Gearbox', '6-Speed AT + Paddles'],
          ['Platform', 'HEARTECT'],
          ['Front Susp.', 'MacPherson Strut'],
          ['Turning Rad.', '4.9 m'],
        ],
      },
      {
        code: 'SPEC 03',
        title: 'Dimensions & Weight',
        rows: [
          ['Length', '3,995 mm'],
          ['Width', '1,765 mm'],
          ['Clearance', '190 mm'],
          ['Boot Space', '308 Litres'],
        ],
      },
      {
        code: 'SPEC 04',
        title: 'Safety & Tech',
        rows: [
          ['Airbags', '6 Standard'],
          ['HUD', 'Pop-Up Color HUD'],
          ['Display', '9" SmartPlay Pro+'],
          ['Charger', 'Wireless Qi'],
        ],
      },
    ],
  },
};

export const MODEL_ORDER: ModelKey[] = ['jimny', 'grand-vitara', 'fronx'];

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: 'wheel-pack',
    code: 'MOD-01',
    name: '15" Matte-Black Forged Alloy + A/T Set',
    category: 'Wheel Hardware',
    price: 64000,
    image: wheelPackImg,
    imageAlt: '15-inch matte-black flow-formed forged alloy wheel with all-terrain tire',
    desc: 'Set of 5 flow-formed matte-black alloys wrapped in 215/75 R15 all-terrain tread.',
    specs: [
      ['Quantity', 'Set of 5'],
      ['Tire Spec', '215/75 R15 A/T'],
      ['Finish', 'Satin Matte Black'],
    ],
    compatibleWith: ['jimny', 'grand-vitara', 'fronx'],
  },
  {
    id: 'roof-rack',
    code: 'MOD-02',
    name: 'Expedition Aluminum Roof Rack',
    category: 'Cargo System',
    price: 28500,
    image: roofRackImg,
    imageAlt: 'Powder-coated matte-black extruded aluminum expedition roof rack tray',
    desc: 'Powder-coated extruded aluminum tray rated for 50 kg dynamic roof load.',
    specs: [
      ['Material', '6063-T6 Alloy'],
      ['Dynamic Load', '50 kg rated'],
      ['Mounting', 'OEM Rail Clamp'],
    ],
    compatibleWith: ['jimny', 'grand-vitara', 'fronx'],
  },
  {
    id: 'skid-plate',
    code: 'MOD-03',
    name: '4mm Stamped Underbody Skid Plate',
    category: 'Underbody Armor',
    price: 14200,
    image: skidPlateImg,
    imageAlt: '4mm stamped brushed steel underbody skid plate with crimson recovery tow hooks',
    desc: 'Heavy-gauge stamped steel sump and transfer-case guard with recovery points.',
    specs: [
      ['Thickness', '4.0 mm Steel'],
      ['Coverage', 'Sump + T-Case'],
      ['Warranty', '3-Year OEM'],
    ],
    compatibleWith: ['jimny', 'grand-vitara'],
  },
  {
    id: 'snorkel-kit',
    code: 'MOD-04',
    name: 'Raised Air-Intake Snorkel Assembly',
    category: 'Induction & Wading',
    price: 18900,
    image: null,
    imageAlt: 'Raised air-intake snorkel kit technical specification',
    desc: 'UV-stabilized LLDPE intake raising clean-air induction height by 620 mm.',
    specs: [
      ['Material', 'UV-LLDPE'],
      ['Intake Lift', '+620 mm'],
      ['Sealing', 'Hydro-Lock Flange'],
    ],
    compatibleWith: ['jimny'],
  },
  {
    id: 'cabin-liners',
    code: 'MOD-05',
    name: 'All-Weather 3D TPE Cabin & Boot Liners',
    category: 'Interior Protection',
    price: 6400,
    image: null,
    imageAlt: 'Laser-scanned 3D TPE cabin and boot liner set specification',
    desc: 'Laser-scanned high-wall floor trays with retention clips and washable finish.',
    specs: [
      ['Material', 'Recyclable TPE'],
      ['Edge Wall', '38 mm Raised'],
      ['Fitment', 'Laser-Scanned 5-Pc'],
    ],
    compatibleWith: ['jimny', 'grand-vitara', 'fronx'],
  },
  {
    id: 'led-aux',
    code: 'MOD-06',
    name: 'Auxiliary IP68 LED Spot Lamp Pair',
    category: 'Auxiliary Lighting',
    price: 16800,
    image: null,
    imageAlt: 'Auxiliary IP68 LED spot lamp pair specification',
    desc: '4,800-lumen sealed beam auxiliary lamps with factory-loomed cockpit switch.',
    specs: [
      ['Output', '4,800 Lumens'],
      ['Ingress Rating', 'IP68 Sealed'],
      ['Harness', 'OEM Loomed Relay'],
    ],
    compatibleWith: ['jimny', 'grand-vitara', 'fronx'],
  },
];

export function formatINR(num: number): string {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

export function formatLakh(num: number): string {
  return '₹' + (num / 100000).toFixed(2) + ' L';
}

export function formatLakhCompact(num: number): string {
  return '₹' + (num / 100000).toFixed(2) + 'L';
}

export function generateBookingRef(prefix: 'MS-NEXA' | 'MS-SPEC' = 'MS-NEXA'): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${num}`;
}
