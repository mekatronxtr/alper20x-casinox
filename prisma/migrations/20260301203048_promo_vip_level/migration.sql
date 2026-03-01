-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Promotion" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "badge" TEXT,
    "description" TEXT NOT NULL,
    "terms" TEXT,
    "requiredVipLevel" INTEGER NOT NULL DEFAULT 1,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Promotion" ("badge", "createdAt", "description", "featured", "id", "slug", "terms", "title", "updatedAt") SELECT "badge", "createdAt", "description", "featured", "id", "slug", "terms", "title", "updatedAt" FROM "Promotion";
DROP TABLE "Promotion";
ALTER TABLE "new_Promotion" RENAME TO "Promotion";
CREATE UNIQUE INDEX "Promotion_slug_key" ON "Promotion"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
