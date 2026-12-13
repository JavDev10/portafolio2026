export const hardwareRole = {
  role: "Técnico en Hardware y Soporte",
  company: "Independiente",
  context: "Soporte técnico particular",
  period: "2020 – Actualidad",
  tasks: [
    "Diagnóstico y mantención preventiva/correctiva de equipos de escritorio y portátiles para clientes particulares.",
    "Formateo e instalación de sistemas operativos (Windows y Linux) y configuración de equipos y periféricos.",
    "Armado y actualización de componentes: RAM, almacenamiento y fuentes de poder.",
    "Atención directa al cliente desde el diagnóstico del problema hasta el cierre del servicio.",
  ],
  tags: ["Diagnóstico", "Mantención", "Windows", "Linux", "Armado", "Upgrades"],
};

export type PcPartKey = "cpu" | "cooler" | "gpu" | "ram" | "board" | "psu" | "case";

export interface PcPart {
  key: PcPartKey;
  label: string;
  name: string;
  detail: string;
}

export const pcParts: PcPart[] = [
  { key: "cpu", label: "CPU", name: "AMD Ryzen 7 5700X", detail: "8 núcleos · 16 hilos · AM4" },
  { key: "cooler", label: "Disipador", name: "Arctic Freezer 36 A-RGB", detail: "Torre · 2 ventiladores de 120 mm · Blanco" },
  { key: "gpu", label: "GPU", name: "MSI GeForce RTX 5060", detail: "8 GB GDDR7" },
  { key: "ram", label: "RAM", name: "32 GB DDR4", detail: "3400 MHz" },
  { key: "board", label: "Placa madre", name: "Gigabyte B550 AORUS Elite V2", detail: "ATX · AM4" },
  { key: "psu", label: "Fuente de poder", name: "ASUS Prime AP-750G", detail: "750 W · 80 Plus Gold · Full modular" },
  { key: "case", label: "Gabinete", name: "Cougar Airface 180", detail: "Blanco · 2 ventiladores frontales de 180 mm y 1 trasero incluidos + 1 superior agregado" },
];
