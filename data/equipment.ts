// src/data/equipment.ts

export type Equipment = {
  id: number; // used in URL /infra/:id
  title: string;

  // list view fields
  image: string;
  category: string;
  subcategory: string;
  detail: string;
  organization: string;
  quickTags: string[]; // "TOP EQUIPMENTS", "DIGITAL TRANSFORMATION", "ENTITIES"

  // detail view fields
  manufacturer: string;
  model: string;
  location: string;
  description: string;
  tags: string[]; // detailed tags shown as pills
};

export const EQUIPMENT: Equipment[] = [
  {
    id: 1,
    title: "Fast Falling Weight Deflectometer",
    image: "/fast-falling-weight-deflectometer.jpg",
    category: "Infrastructure",
    subcategory: "Transportation",
    detail: "Traffic Analysis",
    organization: "Dynatest FWD",
    quickTags: ["TOP EQUIPMENTS"],
    manufacturer: "Dynatest",
    model: "FWD Dynatest",
    location: "Various infrastructure sites",
    description:
      "The Fast Falling Weight Deflectometer is designed for measuring pavement surface deflections to assess bearing capacity and structural condition. It enables rapid testing procedures and allows measurement over a wide load range.",
    tags: ["Pavement Testing", "Traffic Analysis", "Infrastructure Monitoring"],
  },
  {
    id: 2,
    title: "Gas-Liquid Permeability Analyzer",
    image: "/gas-liquid-permeability-analyzer.jpg",
    category: "Materials Characterisation",
    subcategory: "Gas Permeability",
    detail: "Gas Absorption Measurement",
    organization: "3P Instruments",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "3P Instruments",
    model: "Gas Permeability Analyzer",
    location: "Testing Laboratories",
    description:
      "The gas permeability analyzer is used to determine gas permeability in materials such as polymers, ceramics, and metals. It provides critical data for assessing the suitability of materials in various applications.",
    tags: ["Permeability", "Gas Absorption", "Polymer Testing"],
  },
  {
    id: 3,
    title: "ICP-OES Spectrometer",
    image: "/icp-oes-spectrometer.jpg",
    category: "Laboratory Equipment",
    subcategory: "Elemental Analysis",
    detail: "Plasma Spectrometry",
    organization: "Perkin Elmer",
    quickTags: ["TOP EQUIPMENTS"],
    manufacturer: "Perkin Elmer",
    model: "ICP-OES 2000 Max",
    location: "Chemical Analysis Lab",
    description:
      "Inductively Coupled Plasma Optical Emission Spectrometer (ICP-OES) designed for trace element concentration measurements. Suitable for environmental, water, and industrial testing applications.",
    tags: ["Elemental Analysis", "Trace Elements", "Plasma Spectrometry"],
  },
  {
    id: 4,
    title: "FT-IR Spectrometer",
    image: "/ft-ir-spectrometer.jpg",
    category: "Laboratory Equipment",
    subcategory: "Chemical Analysis",
    detail: "Infrared Spectroscopy",
    organization: "Bruker",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Bruker",
    model: "LUMOS II FT-IR",
    location: "Laboratory B",
    description:
      "The FT-IR spectrometer is a fully automated system for high-precision chemical analysis. It offers a wide range of capabilities for material characterization, including ATR, transmission, and reflection modes.",
    tags: ["Infrared Spectroscopy", "Chemical Identification", "Material Analysis"],
  },
  {
    id: 5,
    title: "X-Ray Diffraction Analyzer",
    image: "/x-ray-diffraction-analyzer.jpg",
    category: "Materials Characterisation",
    subcategory: "Crystallography",
    detail: "XRD",
    organization: "Rigaku",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Rigaku",
    model: "SmartLab SE",
    location: "Materials Science Lab",
    description:
      "X-ray diffraction analyzer for identifying crystalline materials and determining their internal structure using X-ray diffraction. Suitable for research in crystallography and material science.",
    tags: ["XRD", "Crystallography", "Material Science"],
  },
  {
    id: 6,
    title: "UV-VIS Spectrometer",
    image: "/uv-vis-spectrometer.jpg",
    category: "Laboratory Equipment",
    subcategory: "Optical Analysis",
    detail: "Spectroscopy",
    organization: "Shimadzu",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Shimadzu",
    model: "UV-1900i",
    location: "Chemical Analysis Lab",
    description:
      "The UV-VIS Spectrometer is used to measure the absorption of ultraviolet and visible light by a sample. It is widely used in chemistry and biology for analyzing the properties of samples in terms of light absorption.",
    tags: ["UV-VIS", "Spectroscopy", "Optical Analysis"],
  },
  {
    id: 7,
    title: "Gas Permeability Analyzer",
    image: "/gas-permeability-analyzer.jpg",
    category: "Materials Characterisation",
    subcategory: "Permeability",
    detail: "Gas Permeability Testing",
    organization: "3P Instruments",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "3P Instruments",
    model: "Gas Permeability Analyzer",
    location: "Testing Lab",
    description:
      "Measures the gas permeability of materials, useful for evaluating their potential in various applications such as packaging and industrial uses.",
    tags: ["Gas Permeability", "Material Testing", "Industrial Applications"],
  },
  {
    id: 8,
    title: "XPS Spectrometer",
    image: "/xps-spectrometer.jpg",
    category: "Surface Analysis",
    subcategory: "Chemical Composition",
    detail: "Photoelectron Spectroscopy",
    organization: "JEOL",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "JEOL",
    model: "JPS-9030",
    location: "Surface Science Lab",
    description:
      "The XPS Spectrometer is designed for accurate surface analysis of materials by measuring their chemical composition and oxidation states. It offers high-resolution surface analysis using X-ray photoelectron spectroscopy.",
    tags: ["XPS", "Surface Analysis", "Chemical Composition"],
  },
  {
    id: 9,
    title: "Microphone Array System",
    image: "/microphone-array-system.jpg",
    category: "Environmental Testing",
    subcategory: "Noise Measurement",
    detail: "Sound Absorption Testing",
    organization: "Various Manufacturers",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Various",
    model: "Microphone Array",
    location: "Environmental Testing Lab",
    description:
      "The microphone array system is used for measuring sound absorption and reflection for noise barrier analysis, utilizing advanced sound analysis algorithms.",
    tags: ["Sound Measurement", "Noise Testing", "Environmental Analysis"],
  },
  {
    id: 10,
    title: "Laboratory Bioreactor Stand",
    image: "/bioreactor-stand.jpg",
    category: "Biotechnology",
    subcategory: "Research Equipment",
    detail: "Anaerobic Bioreactor",
    organization: "Various Manufacturers",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Various",
    model: "Bioreactor Stand",
    location: "Biotechnology Lab",
    description:
      "The laboratory bioreactor stand is designed for anaerobic fermentation and studying the behavior of microorganisms under controlled conditions, used in biotechnology experiments.",
    tags: ["Bioreactor", "Fermentation", "Biotechnology Research"],
  },
  {
    id: 11,
    title: "Contact Angle Goniometer",
    image: "/contact-angle-goniometer.jpg",
    category: "Surface Science",
    subcategory: "Contact Angle Measurement",
    detail: "Contact Angle Testing",
    organization: "Ossila",
    quickTags: ["ENTITIES", "TOP EQUIPMENTS"],
    manufacturer: "Ossila",
    model: "Contact Angle Goniometer",
    location: "Surface Science Lab",
    description:
      "The contact angle goniometer is used to measure the contact angle of liquids on solid surfaces to assess surface properties such as wettability.",
    tags: ["Surface Science", "Contact Angle", "Material Testing"],
  },
  // Additional equipment data goes here...
];

export function getEquipmentById(id: number): Equipment | undefined {
  return EQUIPMENT.find((item) => item.id === id);
}
