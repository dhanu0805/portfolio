
import { Briefcase, Calendar } from 'lucide-react';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Work Experience</h2>
        
        <div className="mt-10 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* First experience - left side */}
            <div className="timeline-item">
              <div className="mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-portfolio-blue" />
                <span className="text-sm text-portfolio-gray">2024 - Present</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Real-time Project - Hoot</h3>
              <p className="text-portfolio-blue mb-2 flex items-center gap-2">
                <Briefcase size={16} />
                <span>Flutter Developer</span>
              </p>
              <p className="text-gray-600 mb-4">
                Developed a communication skills app that has been successfully deployed on the Play Store.
              </p>
              <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                <h4 className="font-medium text-gray-800 mb-2">Key Responsibilities:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Implemented complex UI components following design specifications
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Integrated multiple APIs for user authentication and content delivery
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Conducted thorough testing and debugging before deployment
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Published the app on Google Play Store and managed updates
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Second experience - right side */}
            <div className="timeline-item">
              <div className="mb-1 flex items-center gap-2">
                <Calendar size={16} className="text-portfolio-blue" />
                <span className="text-sm text-portfolio-gray">2024</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Technical Hub</h3>
              <p className="text-portfolio-blue mb-2 flex items-center gap-2">
                <Briefcase size={16} />
                <span>Flutter Intern</span>
              </p>
              <p className="text-gray-600 mb-4">
                Worked on developing a Fitness Club UI using Flutter.
              </p>
              <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                <h4 className="font-medium text-gray-800 mb-2">Key Responsibilities:</h4>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Designed and implemented responsive UI components
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Collaborated with designers to translate mockups into code
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Learned and applied Flutter best practices
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="min-w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                    </span>
                    Participated in code reviews and incorporated feedback
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
