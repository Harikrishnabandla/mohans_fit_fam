import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p className="mb-2 mb-md-0">
          © {new Date().getFullYear()} Mohan&apos;s Fit Fam. All rights reserved.
        </p>
        <ul className="nav">
          <li className="nav-item">
            <Link href="/privacy" className="nav-link px-2 text-light">
              Privacy
            </Link>
          </li>
          <li className="nav-item">
            <Link href="/terms" className="nav-link px-2 text-light">
              Terms
            </Link>
          </li>
          <li className="nav-item">
            <a
              href="https://instagram.com"
              target="_blank"
              className="nav-link px-2 text-light"
            >
              Instagram
            </a>
          </li>
          <li className="nav-item">
            <a
              href="https://facebook.com"
              target="_blank"
              className="nav-link px-2 text-light"
            >
              Facebook
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
