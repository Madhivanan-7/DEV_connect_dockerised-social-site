import Link from 'next/link';

const links = [
  ['Home', '/'],
  ['Feed', '/feed'],
  ['Profile', '/profile'],
  ['Notifications', '/notifications'],
  ['Chat', '/chat'],
  ['Login', '/login'],
  ['Register', '/register']
];

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl gap-4 px-4 py-3">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="hover:text-cyan-300">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
