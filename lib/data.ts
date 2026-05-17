import { asset } from "./paths";

const raw = [
  "v2.jpg", "v3.jpg", "v4.jpg", "v5.jpg",
  "b_p1312988393.jpg", "b_p13129883932.jpg", "b_p13129883936.jpg", "b_p13129883938.jpg",
  "b_p131298839312.jpg", "b_p131298839316.jpg", "b_p131298839318.jpg", "b_p131298839322.jpg",
  "b_p1312989001.jpg", "b_p13129890012.jpg", "b_p13129890014.jpg", "b_p13129890016.jpg",
];

export const villaImages: string[] = raw.map((f) => asset(`/villa-images/${f}`));

export const contact = {
  phoneDisplay: "054-330-3311",
  phoneE164: "+972543303311",
  whatsapp: "972543303311",
  location: "פקיעין החדשה, גליל מערבי",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pkiin+Hachadasha",
};
