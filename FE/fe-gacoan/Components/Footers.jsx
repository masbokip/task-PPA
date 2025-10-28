import React from 'react';

const Footers = () => {
  return (
    <footer class="w-full bg-gray-900">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="py-2 border-t border-gray-700">
                <div class="flex items-center justify-center">
                    <img alt="Logo" src="/images/polos.png" className="h-20 w-auto" />
                    <span class="text-gray-200 ">© <a href="/">Mie Gacoan </a>2025, All rights reserved.</span>
                </div>
            </div>
        </div>
    </footer>
  );
};

export default Footers;
