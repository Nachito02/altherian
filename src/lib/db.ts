import "server-only";

import { MongoClient } from "mongodb";
import type { StoredEvent, StoredResult } from "./types";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "therian_class";

declare global {
  var __therianMemoryResults: StoredResult[] | undefined;
  var __therianMemoryEvents: StoredEvent[] | undefined;
}

const memoryResults = global.__therianMemoryResults ?? [];
const memoryEvents = global.__therianMemoryEvents ?? [];
global.__therianMemoryResults = memoryResults;
global.__therianMemoryEvents = memoryEvents;

let cachedClient: MongoClient | null = null;

async function getClient() {
  if (!uri) return null;
  if (!cachedClient) {
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
  }
  return cachedClient;
}

export async function saveResult(result: StoredResult) {
  const client = await getClient();

  if (!client) {
    memoryResults.push(result);
    return;
  }

  await client.db(dbName).collection<StoredResult>("results").insertOne(result);
}

export async function findResultById(id: string) {
  const client = await getClient();

  if (!client) {
    return memoryResults.find((entry) => entry._id === id) ?? null;
  }

  return client.db(dbName).collection<StoredResult>("results").findOne({ _id: id });
}

export async function saveEvent(event: StoredEvent) {
  const client = await getClient();

  if (!client) {
    memoryEvents.push(event);
    return;
  }

  await client.db(dbName).collection<StoredEvent>("events").insertOne(event);
}

export async function topClassCountsToday(limit = 3) {
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  const client = await getClient();

  if (!client) {
    const counts = new Map<string, number>();
    memoryResults
      .filter((entry) => entry.createdAt >= since)
      .forEach((entry) => counts.set(entry.classKey, (counts.get(entry.classKey) ?? 0) + 1));

    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([classKey, count]) => ({ classKey, count }));
  }

  const rows = await client
    .db(dbName)
    .collection<StoredResult>("results")
    .aggregate<{ _id: string; count: number }>([
      { $match: { createdAt: { $gte: since } } },
      { $group: { _id: "$classKey", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: limit },
    ])
    .toArray();

  return rows.map((row) => ({ classKey: row._id, count: row.count }));
}
