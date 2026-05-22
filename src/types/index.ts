export interface User {
  id: number;
  username: string;
  email: string;
}

export interface Species {
  id: number;
  name: string;
}

export interface Breed {
  id: number;
  name: string;
  species_id: number;
}

export interface Pet {
  id: number;
  user_id: number;
  name: string;
  birth_date: string | null;
  adoption_date: string | null;
  sex: "M" | "F";
  species_id: number;
  breed_id: number | null;
  sterilized: boolean;
  microchip_number: string | null;
  insurance_company: string | null;
  insurance_number: string | null;
  pet_profile_photo: string | null;
  species_name: string | null;
  breed_name: string | null;
  age: number | null;
}

export interface Photo {
  id: number;
  pet_id: number;
  image_url: string;
  title: string | null;
  date_uploaded: string;
}

export interface LogEntry {
  id: number;
  pet_id: number;
  title: string | null;
  content: string;
  date_uploaded: string;
}

export interface WeightEntry {
  id: number;
  pet_id: number;
  weight_in_kg: number;
  date: string;
  notes: string | null;
}

export interface VaccineEntry {
  id: number;
  pet_id: number;
  vaccine_name: string;
  date: string;
  next_dosis: string | null;
  administered_by: string | null;
  notes: string | null;
}

export interface DewormingEntry {
  id: number;
  pet_id: number;
  product_name: string;
  date: string;
  next_dosis: string | null;
  notes: string | null;
}

export interface MedicationEntry {
  id: number;
  pet_id: number;
  product_name: string;
  date: string;
  next_dosis: string | null;
  notes: string | null;
}

export interface WeightChart {
  year: number;
  month: number;
  month_name: string;
  points: { date: string; weight_in_kg: number | null }[];
}
