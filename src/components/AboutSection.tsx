
import { GraduationCap, Book, Code } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">About Me</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="col-span-2">
            <h3 className="text-2xl font-semibold text-portfolio-gray-dark mb-4">My Journey</h3>
            <p className="text-gray-600 mb-6">
              I'm a passionate Flutter Developer with a strong focus on creating beautiful and functional mobile applications. 
              My journey in the world of programming began during my college years, where I discovered my love for building 
              interactive user interfaces and solving real-world problems through code.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-full text-portfolio-blue">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Education</h4>
                  <p className="text-gray-600">Bachelor of Technology in Computer Science & Engineering</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-full text-portfolio-blue">
                  <Book size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Learning Path</h4>
                  <p className="text-gray-600">Self-taught Flutter developer with a passion for continuous learning and exploration of new technologies.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-full text-portfolio-blue">
                  <Code size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Problem Solver</h4>
                  <p className="text-gray-600">Active on platforms like LeetCode and GeeksForGeeks, constantly improving my algorithmic thinking.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <div className="glassmorphism p-6 rounded-lg border-l-4 border-portfolio-blue shadow-lg">
              <h3 className="text-xl font-semibold text-portfolio-blue mb-4">Flutter Expertise</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  UI/UX Design Implementation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  REST API Integration
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  Firebase Development
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  State Management (Provider, Bloc)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  App Deployment (Play Store)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-portfolio-blue rounded-full"></span>
                  Clean Architecture
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
