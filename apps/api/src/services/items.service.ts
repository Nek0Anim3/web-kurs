import type { CreateItemBody } from '@webserver-kurs/contracts';

export type Item = { id: string; title: string };

// Порт: сервис знает только этот интерфейс, а не конкретную БД
export interface ItemRepository {
  list(): Promise<Item[]>;
  get(id: string): Promise<Item | undefined>;
  insert(title: string): Promise<Item>;
}

export class NotFoundError extends Error {}

export class ItemService {
  constructor(private repo: ItemRepository) {}

  list() {
    return this.repo.list();
  }

  async getById(id: string) {
    const item = await this.repo.get(id);
    if (!item) throw new NotFoundError('Item not found');
    return item;
  }

  create(input: CreateItemBody) {
    return this.repo.insert(input.title);
  }
}