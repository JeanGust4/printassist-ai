import type { NextConfig } from "next";
const config: NextConfig = {serverExternalPackages: ["@electric-sql/pglite", "@electric-sql/pglite-pgvector", "postgres"], turbopack: {root: process.cwd()}, agentRules: false, experimental: {agentUpgrade: false}, outputFileTracingExcludes: {"/api/ask": ["./data/manuals/**/*", "./data/corpus.local.json", "./backups/**/*", "./.env*"]}, poweredByHeader: false};
export default config;
