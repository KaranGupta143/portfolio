import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Profile } from '../lib/supabase';

interface HeroProps {
  profile: Profile | null;
}

export default function Hero({ profile }: HeroProps) {
  if (!profile) return null;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden pt-20 sm:pt-0">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2djhoOHYtOHpNMTYgMzZ2OGg4di04ek0wIDI2djhoOHYtOHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 p-1 shadow-2xl animate-glow-pulse">
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-3xl sm:text-5xl font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-2 sm:mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
              {profile.name}
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-3 sm:mb-6">
              {profile.title}
            </p>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed px-2">
              {profile.bio}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-6 justify-center mb-8 sm:mb-12">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
              >
                <Github className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
              >
                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            )}
            {profile.twitter && (
              <a
                href={profile.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
              >
                <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              className="p-2 sm:p-3 bg-slate-800 rounded-full hover:bg-slate-700 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4 justify-center">
            <a
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 active:scale-95 text-sm sm:text-base"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-all duration-300 hover:scale-105 border border-slate-700 active:scale-95 text-sm sm:text-base"
            >
              View My Work
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
