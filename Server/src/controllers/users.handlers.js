import { Department } from "../models/structureCompany.js";
import { extractAllStaff } from "../utils/extractStaff.js";

export async function getAllEmployers(request, reply) {
  try {
  } catch (error) {
    console.error("Error fetching employers:", error);
    return reply.status(500).send({ error: "Internal server error" });
  }
}
