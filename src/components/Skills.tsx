import { Skill } from '../lib/supabase';

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const categories = [...new Set(skills.map(s => s.category))];

  return (
    <section id="skills" className="py-12 sm:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
              Skills & Expertise
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-2">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

          <div className="space-y-8 sm:space-y-12">
            {categories.map((category, catIndex) => (
              <div
                key={category}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${catIndex * 0.2}s both`
                }}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 sm:mb-6 capitalize">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {skills
                    .filter(skill => skill.category === category)
                    .map((skill, skillIndex) => (
                      <div
                        key={skill.id}
                        className="group"
                        style={{
                          animation: `fadeInLeft 0.6s ease-out ${catIndex * 0.2 + skillIndex * 0.1}s both`
                        }}
                      >
                        <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                          <span className="text-base sm:text-lg font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-slate-500">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="h-2 sm:h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out hover:shadow-lg hover:shadow-blue-500/50"
                            style={{
                              width: `${skill.proficiency}%`,
                              animation: `expandWidth 1.5s ease-out ${catIndex * 0.2 + skillIndex * 0.1}s both`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
