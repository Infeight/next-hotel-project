// app/api/hotels/hot-deals/route.ts

import { redis } from "@/app/lib/redis";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const keys = await redis.smembers("hotdeals:index");

    const deals = [];

    for (let key of keys) {
      const data = await redis.get(key);

      if (data) {
        deals.push(JSON.parse(data));
      } else {
        // 🔥 clean expired keys
        await redis.srem("hotdeals:index", key);
      }
    }

    return NextResponse.json({ deals });

  } catch (err) {
    return NextResponse.json({ deals: [] }, { status: 500 });
  }
}