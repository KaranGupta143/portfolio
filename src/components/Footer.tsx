import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white py-6 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-4">
          <p className="text-slate-400 flex items-center gap-2 text-xs sm:text-sm text-center">
            Built with <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 fill-current animate-bounce-slow" /> using React, TypeScript, and Supabase
          </p>
          <p className="text-slate-500 text-xs sm:text-sm">
            © {currentYear} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
