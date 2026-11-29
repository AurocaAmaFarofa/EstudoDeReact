import { links } from '../data/config.js'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur border-b border-slate-700">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="text-xl font-bold tracking-tight text-white">
          Meu<span className="text-blue-500">Site</span>
        </a>

        <ul className="flex items-center gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-blue-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
