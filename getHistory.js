import { db } from "./firebase.js";

export default async function handler(req, res) {
  if (req.method !== "GET")
    return res.status(405).json({ error: "Only GET allowed" });

  const { userId } = req.query;
  if (!userId) return res.status(400).json({ error: "Missing userId" });

  try {
    const snapshot = await db
      .collection("artifacts")
      .doc("default-app-id")
      .collection("users")
      .doc(userId)
      .collection("simulation_runs")
      .orderBy("timestamp", "desc")
      .get();

    const results = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(results);
  } catch (err) {
    console.error("Error fetching history:", err);
    res.status(500).json({ error: err.message });
  }
}
