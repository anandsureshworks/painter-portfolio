import fs from "fs";
import path from "path";

export interface Painting {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  likes: number;
}

const dataPath = path.join(process.cwd(), "data", "paintings.json");

export function getPaintings(): Painting[] {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

export function getPainting(id: string): Painting | undefined {
  return getPaintings().find((p) => p.id === id);
}

export function incrementLike(id: string): Painting | undefined {
  const paintings = getPaintings();
  const painting = paintings.find((p) => p.id === id);
  if (!painting) return undefined;
  painting.likes += 1;
  fs.writeFileSync(dataPath, JSON.stringify(paintings, null, 2));
  return painting;
}

export function getCategories(): string[] {
  const paintings = getPaintings();
  return Array.from(new Set(paintings.map((p) => p.category)));
}

export function addPainting(painting: Painting): void {
  const paintings = getPaintings();
  paintings.push(painting);
  fs.writeFileSync(dataPath, JSON.stringify(paintings, null, 2));
}

export function deletePainting(id: string): boolean {
  const paintings = getPaintings();
  const index = paintings.findIndex((p) => p.id === id);
  if (index === -1) return false;

  const painting = paintings[index];
  paintings.splice(index, 1);
  fs.writeFileSync(dataPath, JSON.stringify(paintings, null, 2));

  const imagePath = path.join(process.cwd(), "public", painting.image);
  if (fs.existsSync(imagePath)) {
    fs.unlinkSync(imagePath);
  }

  return true;
}
