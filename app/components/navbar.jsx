"use client";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const navItems = [
    { name: "eep1", href: "/" },
    { name: "eep2", href: "/eep2" },
    { name: "eep3", href: "/eep3" },
    { name: "pbgapril2021", href: "/pbgapril2021" },
    { name: "shsobf", href: "/shsobf" },
    { name: "covid", href: "/covid" },
  ];

  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 text-white p-4 sticky top-0 left-0 right-0 z-50 flex justify-center items-center w-full overflow-x-auto ">
      <ul className="flex space-x-4">
        {navItems.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                pathname === item.href ? "bg-gray-900" : "hover:bg-gray-700"
              }`}
            >
              {item.name.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
