"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Configurações', href: '/paginas/configuracao' },
    { name: 'Repositórios', href: '/paginas/repositorio' },
    { name: 'Envios', href: '/paginas/envio' },
    { name: 'Clonar', href: '/paginas/clone' },
    { name: 'Publicar', href: '/paginas/deploy' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          {/* Logo ou Nome do App */}
          <div className="flex-shrink-0 flex items-center font-bold text-xl text-blue-600">
            MeuApp
          </div>

          {/* Links de Navegação */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${
                    isActive
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Botão de Mobile (Simplificado) */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-500 hover:text-gray-600 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;