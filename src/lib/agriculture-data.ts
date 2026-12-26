export const SUPPORTED_CROPS = [
  { code: "paddy", label: "వరి", labelEn: "Paddy" },
  { code: "chilli", label: "మిర్చి", labelEn: "Chilli" },
  { code: "tomato", label: "టమోటా", labelEn: "Tomato" },
] as const;

export type CropCode = (typeof SUPPORTED_CROPS)[number]["code"];

export const NO_EVIDENCE_REPLY =
  "క్షమించండి, ఈ ప్రశ్నకు సమాధానం ఇవ్వడానికి ప్రస్తుతం ధృవీకరించిన సమాచారం అందుబాటులో లేదు.";

export function getCropOption(code: CropCode) {
  const crop = SUPPORTED_CROPS.find((item) => item.code === code);
  if (!crop) throw new Error("Unsupported crop code");
  return crop;
}