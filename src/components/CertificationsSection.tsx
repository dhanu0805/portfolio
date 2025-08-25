
import { Award, ExternalLink } from 'lucide-react';

const certifications = [
  {
    id: 1,
    name: 'Java Fundamentals',
    issuer: 'edX',
    date: 'January 2024',
    link: 'https://edx.org'
  },
  {
    id: 2,
    name: 'Flutter Development Bootcamp',
    issuer: 'Udemy',
    date: 'March 2024',
    link: 'https://udemy.com'
  },
  {
    id: 3,
    name: 'Live Project Certification - Hoot',
    issuer: 'Credly Badge',
    date: 'December 2024',
    link: 'https://credly.com'
  },
  {
    id: 4,
    name: 'Firebase for Flutter Developers',
    issuer: 'Google Developers',
    date: 'February 2024',
    link: 'https://developers.google.com'
  }
];

const CertificationCard = ({ certification }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <Award className="text-portfolio-blue" size={24} />
            <div>
              <h3 className="font-semibold text-gray-800">{certification.name}</h3>
              <p className="text-sm text-gray-500">{certification.issuer}</p>
            </div>
          </div>
          <a 
            href={certification.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200"
          >
            <ExternalLink size={18} />
          </a>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">{certification.date}</p>
        </div>
      </div>
    </div>
  );
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Certifications</h2>
        <p className="text-gray-600 max-w-2xl mb-10">
          Professional certifications that validate my skills and expertise in various technologies.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map(certification => (
            <CertificationCard key={certification.id} certification={certification} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
