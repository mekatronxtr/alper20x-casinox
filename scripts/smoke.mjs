const base = process.env.SMOKE_BASE_URL || "http://localhost:3000";

async function check(path, { expectStatus } = {}) {
  const url = `${base}${path}`;
  const res = await fetch(url, { headers: { "Accept": "application/json" } });
  const ok = expectStatus ? res.status === expectStatus : res.ok;

  if (!ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`${path} failed: ${res.status} ${res.statusText} :: ${text.slice(0, 200)}`);
  }

  return res;
}

async function main() {
  console.log(`Smoke base: ${base}`);

  await check("/api/health");
  await check("/api/vip", { expectStatus: 401 });
  await check("/api/deposits", { expectStatus: 401 });
  await check("/api/favorites", { expectStatus: 200 });

  console.log("Smoke OK");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
