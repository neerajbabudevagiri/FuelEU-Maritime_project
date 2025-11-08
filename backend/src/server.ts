import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// ✅ Fetch all routes
app.get("/routes", async (_req, res) => {
  try {
    const routes = await prisma.route.findMany();
    res.json(routes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch routes" });
  }
});

// ✅ Simple health-check route
app.get("/", (_req, res) => res.send("FuelEU API is running ✅"));

// ✅ Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
// ✅ Compare routes with baseline
app.get("/routes/comparison", async (_req, res) => {
  try {
    const routes = await prisma.route.findMany();
    const baseline = routes.find(r => r.is_baseline);

    if (!baseline) {
      return res.status(400).json({ error: "No baseline route found" });
    }

    // Regulation target
    const TARGET = 89.3368;

    const comparisons = routes.map(r => {
      const percentDiff = ((r.ghg_intensity / baseline.ghg_intensity) - 1) * 100;
      const compliant = r.ghg_intensity <= TARGET;
      return {
        route_id: r.route_id,
        vessel_type: r.vessel_type,
        fuel_type: r.fuel_type,
        year: r.year,
        baseline_ghg: baseline.ghg_intensity,
        ghg_intensity: r.ghg_intensity,
        percentDiff: percentDiff.toFixed(2),
        compliant,
      };
    });

    res.json(comparisons);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to compare routes" });
  }
});
// ✅ Calculate Compliance Balance (CB)
app.get("/compliance/cb", async (req, res) => {
  try {
    const year = Number(req.query.year) || 2025;
    const TARGET = 89.3368;
    const MJ_PER_TON = 41000;

    const routes = await prisma.route.findMany({ where: { year } });
    const cbData = await Promise.all(
      routes.map(async (r) => {
        const energy = r.fuel_t * MJ_PER_TON;
        const cb = (TARGET - r.ghg_intensity) * energy;
        // Store/update in DB
        await prisma.shipCompliance.upsert({
          where: { ship_id_year: { ship_id: r.route_id, year } },
          update: { cb_gco2eq: cb },
          create: { ship_id: r.route_id, year, cb_gco2eq: cb },
        });
        return { ship_id: r.route_id, cb_gco2eq: cb };
      })
    );

    res.json({ year, cbData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to calculate CB" });
  }
});
// ✅ View banking records
app.get("/banking/records", async (req, res) => {
  const records = await prisma.bankEntry.findMany();
  res.json(records);
});

// ✅ Bank positive CB
app.post("/banking/bank", async (req, res) => {
  try {
    const { ship_id, year } = req.body;
    const cb = await prisma.shipCompliance.findFirst({ where: { ship_id, year } });
    if (!cb || cb.cb_gco2eq <= 0)
      return res.status(400).json({ error: "No positive CB to bank" });

    await prisma.bankEntry.create({
      data: { ship_id, year, amount: cb.cb_gco2eq },
    });
    res.json({ message: "✅ CB banked successfully", amount: cb.cb_gco2eq });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Banking failed" });
  }
});

// ✅ Apply banked CB to deficit
app.post("/banking/apply", async (req, res) => {
  try {
    const { ship_id, year, amount } = req.body;
    const totalBanked = await prisma.bankEntry.aggregate({
      _sum: { amount: true },
      where: { ship_id },
    });
    const available = totalBanked._sum.amount || 0;

    if (amount > available)
      return res.status(400).json({ error: "Not enough banked CB available" });

    const cb = await prisma.shipCompliance.findFirst({ where: { ship_id, year } });
    if (!cb) return res.status(404).json({ error: "Ship not found" });

    const newCB = cb.cb_gco2eq + amount;
    await prisma.shipCompliance.update({
      where: { id: cb.id },
      data: { cb_gco2eq: newCB },
    });

    res.json({
      cb_before: cb.cb_gco2eq,
      applied: amount,
      cb_after: newCB,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Apply failed" });
  }
});
// ✅ Get adjusted CBs for all ships
app.get("/compliance/adjusted-cb", async (req, res) => {
  const year = Number(req.query.year) || 2025;
  const ships = await prisma.shipCompliance.findMany({ where: { year } });
  res.json(ships);
});

// ✅ Create pool (Article 21)
app.post("/pools", async (req, res) => {
  try {
    const { year, members } = req.body; // members = [{ ship_id, cb_before }]
    const total = members.reduce((sum, m) => sum + m.cb_before, 0);

    if (total < 0)
      return res.status(400).json({ error: "Invalid pool: sum(CB) must be ≥ 0" });

    // Greedy adjustment: surplus covers deficits
    const sorted = [...members].sort((a, b) => b.cb_before - a.cb_before);
    let surplusPool = sorted.filter(m => m.cb_before > 0);
    let deficitPool = sorted.filter(m => m.cb_before < 0);

    for (const deficit of deficitPool) {
      for (const surplus of surplusPool) {
        if (deficit.cb_before >= 0) break;
        const transfer = Math.min(surplus.cb_before, Math.abs(deficit.cb_before));
        deficit.cb_before += transfer;
        surplus.cb_before -= transfer;
      }
    }

    const adjusted = [...surplusPool, ...deficitPool].map(m => ({
      ...m,
      cb_after: m.cb_before,
    }));

    const pool = await prisma.pool.create({
      data: {
        year,
        members: {
          createMany: {
            data: adjusted.map(m => ({
              ship_id: m.ship_id,
              cb_before: members.find(x => x.ship_id === m.ship_id)?.cb_before || 0,
              cb_after: m.cb_after,
            })),
          },
        },
      },
      include: { members: true },
    });

    res.json({ message: "✅ Pool created", pool });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create pool" });
  }
});
