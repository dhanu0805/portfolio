
import { Download, Linkedin, Github, Award } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const HeroSection = () => {
  const { toast } = useToast();

  const handleDownloadResume = () => {
    // Check if the resume file exists
    fetch('/resume.pdf')
      .then(response => {
        if (!response.ok) {
          throw new Error('Resume file not found');
        }
        return response.blob();
      })
      .then(blob => {
        // Create a URL for the blob
        const url = window.URL.createObjectURL(blob);
        
        // Create a temporary anchor element
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'G_Dhanunjaya_Naidu_Resume.pdf';
        
        // Append to the document and trigger the download
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        toast({
          title: "Success!",
          description: "Resume downloaded successfully",
        });
      })
      .catch(error => {
        console.error('Error downloading resume:', error);
        toast({
          title: "Error",
          description: "Failed to download resume. Please try again later.",
          variant: "destructive",
        });
      });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-portfolio-blue text-xl font-medium mb-2">Hello, I'm</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
              G Dhanunjaya Naidu
            </h1>
            <h3 className="text-xl text-portfolio-gray mb-6">
              Flutter Developer | UI/UX Enthusiast | Problem Solver
            </h3>
            <p className="text-gray-600 mb-8 max-w-lg">
              I build beautiful, responsive mobile applications with Flutter. Specializing in UI/UX design, 
              API integration, and Firebase development with real-world project experience.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleDownloadResume}
                className="flex items-center gap-2 bg-portfolio-blue hover:bg-portfolio-blue-dark text-white px-4 py-2 rounded-md transition-colors duration-200"
              >
                <Download size={18} />
                Download Resume
              </button>
              
              <div className="flex space-x-4 items-center">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200">
                  <Linkedin size={24} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200">
                  <Github size={24} />
                </a>
                <a href="https://credly.com" target="_blank" rel="noopener noreferrer" className="text-portfolio-gray hover:text-portfolio-blue transition-colors duration-200">
                  <Award size={24} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-portfolio-blue/10 flex items-center justify-center">
                <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    src="/lovable-uploads/0f4f7604-4d77-4ff6-a899-261b706758d1.png" 
                    alt="G Dhanunjaya Naidu"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3">
                <img 
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" 
                  alt="Flutter"
                  className="w-12 h-12"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
