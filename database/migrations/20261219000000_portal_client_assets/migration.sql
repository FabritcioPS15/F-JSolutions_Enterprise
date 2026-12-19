-- Activos e infraestructura del cliente (Portal Fase 1)

CREATE TYPE "AssetCategory" AS ENUM ('SERVER', 'NETWORK', 'SECURITY', 'CLOUD', 'CABLING');

CREATE TYPE "AssetStatus" AS ENUM ('OPERATIONAL', 'WARNING', 'CRITICAL', 'MAINTENANCE', 'RETIRED');

CREATE TABLE "client_assets" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "category" "AssetCategory" NOT NULL,
    "kind" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "vendor" TEXT,
    "model" TEXT,
    "serialNumber" TEXT,
    "location" TEXT,
    "ipAddress" TEXT,
    "status" "AssetStatus" NOT NULL DEFAULT 'OPERATIONAL',
    "licenseCount" INTEGER,
    "expiresAt" TIMESTAMP(3),
    "summary" TEXT,
    "metadata" JSONB,
    "visibleToClient" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "client_assets_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "asset_port_connections" (
    "id" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "portLabel" TEXT NOT NULL,
    "connectedTo" TEXT NOT NULL,
    "vlan" TEXT,
    "speed" TEXT,
    "poe" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'UP',
    "notes" TEXT,

    CONSTRAINT "asset_port_connections_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "asset_wifi_networks" (
    "id" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "ssid" TEXT NOT NULL,
    "band" TEXT,
    "vlan" TEXT,
    "securityType" TEXT,
    "passwordEncrypted" TEXT,
    "passwordUpdatedAt" TIMESTAMP(3),
    "isGuest" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "asset_wifi_networks_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "asset_secret_access_logs" (
    "id" TEXT NOT NULL,
    "wifiNetworkId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asset_secret_access_logs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "asset_notes" (
    "id" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'INFO',
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asset_notes_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "client_assets_clientId_category_idx" ON "client_assets"("clientId", "category");
CREATE INDEX "client_assets_clientId_status_idx" ON "client_assets"("clientId", "status");
CREATE INDEX "client_assets_expiresAt_idx" ON "client_assets"("expiresAt");

CREATE UNIQUE INDEX "asset_port_connections_assetId_portLabel_key" ON "asset_port_connections"("assetId", "portLabel");
CREATE INDEX "asset_port_connections_assetId_idx" ON "asset_port_connections"("assetId");

CREATE INDEX "asset_wifi_networks_assetId_idx" ON "asset_wifi_networks"("assetId");

CREATE INDEX "asset_secret_access_logs_wifiNetworkId_createdAt_idx" ON "asset_secret_access_logs"("wifiNetworkId", "createdAt");
CREATE INDEX "asset_secret_access_logs_userId_idx" ON "asset_secret_access_logs"("userId");

CREATE INDEX "asset_notes_assetId_createdAt_idx" ON "asset_notes"("assetId", "createdAt");

ALTER TABLE "client_assets" ADD CONSTRAINT "client_assets_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "asset_port_connections" ADD CONSTRAINT "asset_port_connections_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "client_assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "asset_wifi_networks" ADD CONSTRAINT "asset_wifi_networks_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "client_assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "asset_secret_access_logs" ADD CONSTRAINT "asset_secret_access_logs_wifiNetworkId_fkey" FOREIGN KEY ("wifiNetworkId") REFERENCES "asset_wifi_networks"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "asset_notes" ADD CONSTRAINT "asset_notes_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "client_assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
