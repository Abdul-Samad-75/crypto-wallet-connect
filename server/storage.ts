import { dummy, type Dummy } from "@shared/schema";

export interface IStorage {
  getDummies(): Promise<Dummy[]>;
}

export class MemStorage implements IStorage {
  async getDummies(): Promise<Dummy[]> {
    return [];
  }
}

export const storage = new MemStorage();
