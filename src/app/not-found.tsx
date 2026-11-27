import Link from 'next/link'
export default function NotFound() { return <section className="page-header"><span className="eyebrow">404 / signal lost</span><h1>Page not found.</h1><p>The requested page does not exist or is not currently published.</p><p style={{ marginTop: 24 }}><Link className="button-primary" href="/">Return to the homepage ↗</Link></p></section> }
