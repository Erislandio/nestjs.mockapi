/*
  Warnings:

  - You are about to drop the column `fakeMethod` on the `Schema` table. All the data in the column will be lost.
  - Added the required column `fakerMethod` to the `Schema` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Schema" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "fakerMethod" TEXT NOT NULL,
    "endpointId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Schema_endpointId_fkey" FOREIGN KEY ("endpointId") REFERENCES "Endpoint" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Schema" ("createdAt", "endpointId", "id", "name", "type", "updatedAt") SELECT "createdAt", "endpointId", "id", "name", "type", "updatedAt" FROM "Schema";
DROP TABLE "Schema";
ALTER TABLE "new_Schema" RENAME TO "Schema";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
