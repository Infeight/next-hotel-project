import { redis } from "../lib/redis";

export async function acquireLock(key: string){
    return await redis.set(key, "locked", "EX", 90, "NX");
}

export async function releaseLock(key: string){
    await redis.del(key);
}