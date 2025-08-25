
import { useState, useEffect, useRef } from 'react';
import { Code, GitBranch, Terminal } from 'lucide-react';

const skillCategories = [
  {
    name: 'Languages',
    icon: <Code size={24} />,
    skills: [
      { name: 'Dart', level: 90 },
      { name: 'Java', level: 75 },
      { name: 'Python', level: 70 },
      { name: 'C++', level: 65 },
      { name: 'JavaScript', level: 60 },
    ]
  },
  {
    name: 'Tools & Frameworks',
    icon: <GitBranch size={24} />,
    skills: [
      { name: 'Flutter', level: 92 },
      { name: 'Firebase', level: 85 },
      { name: 'Git', level: 80 },
      { name: 'VS Code', level: 90 },
      { name: 'Postman', level: 75 },
    ]
  },
  {
    name: 'Problem Solving',
    icon: <Terminal size={24} />,
    skills: [
      { name: 'LeetCode', level: 78 },
      { name: 'GeeksForGeeks', level: 75 },
      { name: 'System Design', level: 70 },
      { name: 'Debugging', level: 88 },
      { name: 'Algorithm Design', level: 72 },
    ]
  },
];

const SkillBar = ({ skill, inView }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-700">{skill.name}</span>
        <span className="text-portfolio-blue font-medium">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div 
          className="skill-progress transition-all duration-1000 ease-out"
          style={{ 
            width: inView ? `${skill.level}%` : '0%',
          } as React.CSSProperties}
        ></div>
      </div>
    </div>
  );
};

const SkillCategory = ({ category }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.disconnect();
      }
    };
  }, []);

  return (
    <div ref={ref} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-50 text-portfolio-blue rounded-full">
          {category.icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{category.name}</h3>
      </div>
      
      <div>
        {category.skills.map((skill, index) => (
          <SkillBar key={index} skill={skill} inView={inView} />
        ))}
      </div>
    </div>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Technical Skills</h2>
        <p className="text-gray-600 max-w-2xl mb-10">
          My technical toolkit includes a range of programming languages, frameworks, and tools that I've mastered
          through continuous learning and real-world project experience.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCategory key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
