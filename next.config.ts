import type { NextConfig } from "next";
import os from "os";

const DEV_PORT = process.env.PORT ?? "3000";

/**
 * Mac の LAN IP を自動検出して allowedDevOrigins に追加します。
 * iPhone から http://<LAN-IP>:3000 で dev にアクセスするとき必須です。
 */
function getLanDevOrigins(port: string): string[] {
  const origins: string[] = [];

  try {
    const interfaces = os.networkInterfaces();
    for (const ifaces of Object.values(interfaces)) {
      for (const iface of ifaces ?? []) {
        if (iface.family === "IPv4" && !iface.internal) {
          origins.push(`${iface.address}:${port}`);
        }
      }
    }
  } catch {
    // networkInterfaces が失敗しても dev は続行
  }

  return origins;
}

function getAllowedDevOrigins(): string[] {
  const defaults = [`localhost:${DEV_PORT}`, `127.0.0.1:${DEV_PORT}`];
  const lanOrigins = getLanDevOrigins(DEV_PORT);

  const fromEnv = process.env.ALLOWED_DEV_ORIGINS;
  const envOrigins = fromEnv
    ? fromEnv
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean)
        .map((entry) => {
          try {
            if (entry.startsWith("http://") || entry.startsWith("https://")) {
              return new URL(entry).host;
            }
            return entry;
          } catch {
            return entry;
          }
        })
    : [];

  const merged = [...new Set([...defaults, ...lanOrigins, ...envOrigins])];

  return merged;
}

const nextConfig: NextConfig = {
  allowedDevOrigins: getAllowedDevOrigins(),
};

export default nextConfig;
