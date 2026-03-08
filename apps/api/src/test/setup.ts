import { execFileSync } from "node:child_process";

import { Client } from "pg";
import { afterAll, beforeAll } from "vitest";

const TEST_DATABASE_URL = "postgresql://javafi:javafi@localhost:5432/javafi_test?schema=public";
const ADMIN_DATABASE_URL = "postgresql://javafi:javafi@localhost:5432/postgres";
const API_DIRECTORY = new URL("../../", import.meta.url);

process.env.DATABASE_URL = TEST_DATABASE_URL;
process.env.PORT = "3002";
process.env.CORS_ORIGIN = "http://localhost:5173";
process.env.NODE_ENV = "test";

const recreateTestDatabase = async () => {
  const client = new Client({
    connectionString: ADMIN_DATABASE_URL,
  });

  await client.connect();
  await client.query(`
    SELECT pg_terminate_backend(pid)
    FROM pg_stat_activity
    WHERE datname = 'javafi_test' AND pid <> pg_backend_pid()
  `);
  await client.query('DROP DATABASE IF EXISTS "javafi_test"');
  await client.query('CREATE DATABASE "javafi_test"');
  await client.end();
};

const runApiCommand = (command: string, args: string[]) => {
  execFileSync(command, args, {
    cwd: API_DIRECTORY,
    env: process.env,
    stdio: "inherit",
  });
};

beforeAll(async () => {
  await recreateTestDatabase();
  runApiCommand("npx", ["prisma", "migrate", "deploy"]);
  runApiCommand("npx", ["tsx", "prisma/seed.ts"]);
});

afterAll(async () => {
  const { prisma } = await import("../lib/prisma.js");
  await prisma.$disconnect();
});
