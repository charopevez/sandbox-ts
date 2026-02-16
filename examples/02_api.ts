/**
 * Simple REST API — TypeScript + Node http + pg
 * Run: npm run api   (or: npx tsx examples/02_api.ts)
 * Test: curl http://localhost:7007/tasks
 */

import http from "node:http";
import { getDB } from "../src/db.js";

const pool = getDB();

// --- Helpers ---
function jsonResponse(
  res: http.ServerResponse,
  status: number,
  data: unknown
): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function jsonError(
  res: http.ServerResponse,
  status: number,
  message: string
): void {
  jsonResponse(res, status, { error: message });
}

async function parseBody(req: http.IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

// --- Server ---
const server = http.createServer(async (req, res) => {
  const method = req.method || "GET";
  const url = new URL(req.url || "/", `http://${req.headers.host}`);
  const path = url.pathname;

  try {
    // GET /health
    if (path === "/health" && method === "GET") {
      return jsonResponse(res, 200, { status: "ok" });
    }

    // GET /tasks
    if (path === "/tasks" && method === "GET") {
      const { rows } = await pool.query(
        "SELECT id, user_id, title, done FROM tasks ORDER BY id"
      );
      return jsonResponse(res, 200, rows);
    }

    // POST /tasks
    if (path === "/tasks" && method === "POST") {
      const body = await parseBody(req);
      if (!body.title) return jsonError(res, 400, "title is required");
      if (!body.user_id) return jsonError(res, 400, "user_id is required");

      const { rows: [task] } = await pool.query(
        "INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING id, user_id, title, done",
        [body.user_id, body.title]
      );
      return jsonResponse(res, 201, task);
    }

    // /tasks/:id routes
    const match = path.match(/^\/tasks\/(\d+)$/);
    if (match) {
      const id = parseInt(match[1]);

      // GET /tasks/:id
      if (method === "GET") {
        const { rows: [task] } = await pool.query(
          "SELECT id, user_id, title, done FROM tasks WHERE id = $1",
          [id]
        );
        if (!task) return jsonError(res, 404, `task ${id} not found`);
        return jsonResponse(res, 200, task);
      }

      // PUT /tasks/:id
      if (method === "PUT") {
        const body = await parseBody(req);
        if (body.title !== undefined) {
          await pool.query("UPDATE tasks SET title = $1 WHERE id = $2", [
            body.title,
            id,
          ]);
        }
        if (body.done !== undefined) {
          await pool.query("UPDATE tasks SET done = $1 WHERE id = $2", [
            body.done,
            id,
          ]);
        }
        const { rows: [task] } = await pool.query(
          "SELECT id, user_id, title, done FROM tasks WHERE id = $1",
          [id]
        );
        if (!task) return jsonError(res, 404, `task ${id} not found`);
        return jsonResponse(res, 200, task);
      }

      // DELETE /tasks/:id
      if (method === "DELETE") {
        const result = await pool.query("DELETE FROM tasks WHERE id = $1", [
          id,
        ]);
        if (result.rowCount === 0)
          return jsonError(res, 404, `task ${id} not found`);
        res.writeHead(204);
        return res.end();
      }
    }

    jsonError(res, 404, "Not found");
  } catch (err) {
    console.error(err);
    jsonError(res, 500, "Internal server error");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server starting on http://localhost:${PORT}`);
  console.log("   GET    /tasks       — list all tasks");
  console.log("   POST   /tasks       — create task");
  console.log("   GET    /tasks/:id   — get task");
  console.log("   PUT    /tasks/:id   — update task");
  console.log("   DELETE /tasks/:id   — delete task");
  console.log("   GET    /health      — health check");
});