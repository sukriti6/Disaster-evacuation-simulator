import { db } from "./firebase.js";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Only POST allowed" });

  try {
    const { userId, total, evacuated, trapped, timeSteps, simSpeed, fireRate } = req.body;
    if (!userId) return res.status(400).json({ error: "Missing userId" });

    const ref = await db
      .collection("artifacts")
      .doc("default-app-id")
      .collection("users")
      .doc(userId)
      .collection("simulation_runs")
      .add({
        timestamp: new Date(),
        total,
        evacuated,
        trapped,
        timeSteps,
        simSpeedMs: simSpeed,
        fireSpreadRate: fireRate
      });

    res.status(200).json({ success: true, id: ref.id });
  } catch (err) {
    console.error("Error saving result:", err);
    res.status(500).json({ error: err.message });
  }
}
