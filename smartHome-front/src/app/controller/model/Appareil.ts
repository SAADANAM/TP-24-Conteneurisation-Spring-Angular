import { Categorie } from "./Categorie";

// Model class representing a smart home device
export class Appareil {
  id?: number;
  label?: string;
  description?: string;
  state?: boolean;
  photo?: string;
  categorie?: Categorie;
}
