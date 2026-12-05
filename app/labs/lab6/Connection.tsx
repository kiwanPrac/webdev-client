"use client";

import { useState } from "react";
import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Connection() {
  const [status, setStatus] = useState<{
    mongo: boolean;
    note: string;
  } | null>(null);

  const readStatus = async () => {
    const { data } = await axios.get(`${HTTP_SERVER}/lab6/status`);
    setStatus(data);
  };

  return (
    <div>
      <h3>MongoDB connection</h3>
      <button
        className="btn btn-primary"
        onClick={readStatus}
      >
        Read connection status
      </button>

      <pre>
        {status
          ? JSON.stringify(status, null, 2)
          : "Click to read the connection status."}
      </pre>
    </div>
  );
}