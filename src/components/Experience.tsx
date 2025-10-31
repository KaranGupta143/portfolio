import { Briefcase, Calendar } from 'lucide-react';
import { Experience as ExperienceType } from '../lib/supabase';

interface ExperienceProps {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <section id="experience" className="py-12 sm:py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
              Work Experience
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              My professional journey and career highlights
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500 hidden md:block"></div>

            <div className="space-y-6 sm:space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="relative pl-0 md:pl-20"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`
                  }}
                >
                  <div className="hidden md:block absolute left-6 top-6 w-5 h-5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full border-4 border-white shadow-lg"></div>

                  <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 active:scale-95 sm:active:scale-100">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-3 sm:mb-4">
                      <div className="mb-3 sm:mb-0">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1 sm:mb-2">
                          {exp.position}
                        </h3>
                        <div className="flex items-center gap-2 text-blue-600 font-semibold text-base sm:text-lg">
                          <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span>
                          {formatDate(exp.start_date)} - {exp.end_date ? formatDate(exp.end_date) : 'Present'}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
