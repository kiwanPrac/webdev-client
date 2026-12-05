import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Kiwan Park</h2>

      <p>
        <a
          id="wd-github"
          href="https://github.com/kiwanPrac/webdev-client"
          target="_blank"
          rel="noopener noreferrer"
        >
          My GitHub Repository
        </a>
      </p>

      <p>
        <a
          href="https://github.com/kiwanPrac/webdev-server"
          target="_blank"
          rel="noopener noreferrer"
        >
          Node Server GitHub Repository
        </a>
      </p>

      <p>
        <a
          href="https://webdev-server-1-2f96.onrender.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Render Server
        </a>
      </p>

      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">
            Lab 5
          </Link>
        </li>
        <li>
          <Link href="/labs/lab6">
            Lab 6
          </Link>
        </li>
        <li>
          <Link href="/">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}