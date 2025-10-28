'use client';
import {
  Dialog,
  DialogPanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from '@headlessui/react';

import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  FaceSmileIcon,
} from '@heroicons/react/24/outline';

import React, { useState} from 'react';
import Link from 'next/link';

const products = [
  { name: 'Produk', description: 'Manage Produk', href: '/produk', icon: FaceSmileIcon },
  { name: 'Komponen', description: 'Manage Komponen', href: '/komponen', icon: FaceSmileIcon },
  { name: 'BOM', description: 'Manage BOM', href: '/bom', icon: FaceSmileIcon },
  { name: 'Pesanan', description: 'Manage Pesanan', href: '/order', icon: FaceSmileIcon },
];


export default function Navbars() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <header className="bg-white fixed top-0 left-0 w-full z-15 shadow-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-1 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/">
            <img alt="Logo" src="/images/logo.png" className="h-20 w-auto" />
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button onClick={() => setMobileMenuOpen(true)} className="p-2.5 text-gray-700">
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
        <PopoverGroup className="hidden lg:flex lg:gap-x-12 cursor-pointer">
          <Link href="/"><p className="text-sm font-semibold text-gray-900">Kasir</p></Link>
           <Popover className="relative">
            <PopoverButton className="flex items-center text-sm font-semibold text-gray-900 cursor-pointer">
              Admin Menu <ChevronDownIcon className="h-5 w-5 text-gray-400" />
            </PopoverButton>
            <PopoverPanel className="absolute -left-8 top-full z-10 mt-3 w-max rounded-lg bg-white shadow-lg ring-1 ring-gray-900/5">
              <div className="p-4">
                {products.map((item) => (
                  <div key={item.name} className="flex items-center gap-x-6 p-4 hover:bg-gray-50">
                    <div className="h-11 w-11 flex items-center justify-center rounded-lg bg-gray-50">
                      <item.icon className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <Link href={item.href} className="block font-semibold text-gray-900">{item.name}</Link>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverPanel>
          </Popover>
          <Link href="/customer"><p className="text-sm font-semibold text-gray-900">Self Service</p></Link>
        </PopoverGroup>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full bg-white px-6 py-6 sm:max-w-sm">
          <div className="flex items-center justify-between">
            <Link href="/"><img alt="Logo" src="/images/logo/logo_bengkel.png" className="h-8 w-auto" /></Link>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2.5 text-gray-700">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6">
            <Link href="/" className="block py-2 text-gray-900">Kasir</Link>
            <Link href="/produk" className="block py-2 text-gray-900">Produk</Link>
            <Link href="/komponen" className="block py-2 text-gray-900">Komponen</Link>
            <Link href="/bom" className="block py-2 text-gray-900">BOM</Link>
            <Link href="/order" className="block py-2 text-gray-900">Pesanan</Link>
            <Link href="/customer" className="block py-2 text-gray-900">Self Service</Link>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
