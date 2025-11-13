import React, { useState } from 'react';
import { ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Portfolio = () => {
  const [currentProject, setCurrentProject] = useState(0);
  const { ref: headerRef, inView: headerInView } = useScrollAnimation();
  const { ref: projectRef, inView: projectInView } = useScrollAnimation();
  const { ref: buttonRef, inView: buttonInView } = useScrollAnimation();

  const projects = [
    {
      title: 'Reforma Integral Apartamento Moderno',
      location: 'Madrid Centro',
      description: 'Transformación completa de un apartamento de 80m² con diseño minimalista y aprovechamiento máximo del espacio.',
      beforeImage: 'https://images.pexels.com/photos/6782425/pexels-photo-6782425.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/6782593/pexels-photo-6782593.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Cocina Premium con Isla Central',
      location: 'Barcelona Eixample',
      description: 'Diseño de cocina contemporánea con isla central, electrodomésticos de alta gama y acabados en mármol.',
      beforeImage: 'https://images.pexels.com/photos/6782349/pexels-photo-6782349.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/6782358/pexels-photo-6782358.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Baño Spa de Lujo',
      location: 'Valencia Oceanográfico',
      description: 'Reforma de baño principal con bañera exenta, ducha de lluvia y acabados en piedra natural.',
      beforeImage: 'https://images.pexels.com/photos/6782370/pexels-photo-6782370.jpeg?auto=compress&cs=tinysrgb&w=800',
      afterImage: 'https://images.pexels.com/photos/6782371/pexels-photo-6782371.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 fade-in-up ${headerInView ? 'animate' : ''}`}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Portfolio de Proyectos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre nuestros proyectos más destacados y las transformaciones 
            arquitectónicas que hemos logrado para nuestros clientes.
          </p>
        </div>

        <div ref={projectRef} className={`relative scale-in ${projectInView ? 'animate' : ''}`}>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="space-y-4 p-8">
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    Antes
                  </span>
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={projects[currentProject].beforeImage}
                      alt="Antes de la reforma"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    Después
                  </span>
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={projects[currentProject].afterImage}
                      alt="Después de la reforma"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 flex flex-col justify-center">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {projects[currentProject].title}
                    </h3>
                    <p className="text-blue-800 font-medium mb-4">
                      📍 {projects[currentProject].location}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {projects[currentProject].description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t">
                    <div className="flex space-x-2">
                      {projects.map((_, index) => (
                        <button
                          key={index}
                          className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                            index === currentProject ? 'bg-blue-800' : 'bg-gray-300'
                          }`}
                          onClick={() => setCurrentProject(index)}
                        />
                      ))}
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={prevProject}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextProject}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={buttonRef} className={`text-center mt-12 fade-in-up ${buttonInView ? 'animate' : ''}`}>
          <button className="inline-flex items-center space-x-2 bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200">
            <span>Ver Todos los Proyectos</span>
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;