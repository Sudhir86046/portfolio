import { neon } from "@netlify/neon";

const sql = neon(); // env NETLIFY_DATABASE_URL automatically use karega

export async function handler(event, context) {
  try {
    // Example query: Current time from Neon DB
    const rows = await sql`SELECT NOW()`;

    return {
      statusCode: 200,
      body: JSON.stringify({ server_time: rows[0].now }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
}