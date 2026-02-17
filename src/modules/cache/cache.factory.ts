import { ICacheService } from "./cache.interface";
import { NodeCacheService } from "./nodecache.service";
import { config } from "../../config/env";

export class CacheFactory {
  private static instance: ICacheService;

  static getInstance(): ICacheService {
    if (!CacheFactory.instance) {
      const provider = config.CACHE_PROVIDER || "node-cache";

      switch (provider) {
        case "redis":
          // TODO: implement RedisCacheService
          throw new Error("Redis cache not implemented yet");
        case "node-cache":
        default:
          CacheFactory.instance = new NodeCacheService();
      }
    }

    return CacheFactory.instance;
  }
}
