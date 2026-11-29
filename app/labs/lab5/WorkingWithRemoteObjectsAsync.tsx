"use client";

import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState({
    title: "",
  });

  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };

  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };

  useEffect(() => {
    fetchAssignment();
  }, []);

  return (
    <div>
      <h3>Working with Remote Objects Asynchronously</h3>

      <input
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />

      <button type="button" onClick={updateTitle}>
        Update Title
      </button>

      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}