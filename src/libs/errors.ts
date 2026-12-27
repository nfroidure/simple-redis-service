export interface RedisYErrorRegistry {
  /** Thrown when an env var is missing */
  E_MISSING_ENV_VAR: [name: string];
  /** Thrown when the redis port is bad */
  E_INVALID_REDIS_PORT: [port: number];
  /** Thrown when a redis error happens */
  E_REDIS: [];
}
