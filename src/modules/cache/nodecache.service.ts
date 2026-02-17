import NodeCache from "node-cache";
import { ICacheService } from "./cache.interface";

export class NodeCacheService implements ICacheService {
  private cache: NodeCache;

  constructor(ttlSeconds = 900) {
    this.cache = new NodeCache({ stdTTL: ttlSeconds, checkperiod: 120 });
  }

  async set<T>(key: string, value: T, ttlSeconds: number | string = 900): Promise<void> {
    this.cache.set(key, value, ttlSeconds);
  }

  async get<T>(key: string): Promise<T | null> {
    return this.cache.get<T>(key) ?? null;
  }

  async del(key: string): Promise<void> {
    this.cache.del(key);
  }

  async flush(): Promise<void> {
    this.cache.flushAll();
  }
}
