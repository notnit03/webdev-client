"use client";
import { useState } from "react";
import * as client from "./client";
export default function Connection() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [status, setStatus] = useState<unknown>(null);
  const [error, setError] = useState("");
  const readStatus = async () => {
    try {
      setError("");
      setStatus(await client.fetchStatus());
    } catch {
      setError("Unable to reach the server");
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Server: <code>{HTTP_SERVER}</code>
      </p>
      <a id="wd-lab6-status-link" className="text-blue-700 underline" href={`${HTTP_SERVER}/lab6/status`}>
        Status
      </a>
      <br />
      <button
        type="button"
        onClick={readStatus}
        className="mt-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>
      {error && <p className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      {status !== null && <pre>{JSON.stringify(status, null, 2)}</pre>}
      <hr />
    </div>
  );
}
