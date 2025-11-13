import React from 'react';
import { Home, Palette, Wrench, Lightbulb, Ruler, Shield } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services = () => {
  const { ref: headerRef, inView: headerInView } = useScrollAnimation();
  const { ref: servicesRef, inView: servicesInView } = useScrollAnimation();
  const { ref: buttonRef, inView: buttonInView } = useScrollAnimation();

  const services = [
    {
      icon: Home,
      title: 'Reformas Integrales',
      description: 'Transformación completa de espacios con diseño arquitectónico profesional y ejecución de alta calidad.',
      features: ['Diseño 3D', 'Gestión completa', 'Materiales premium']
    },
    {
      icon: Palette,
      title: 'Diseño Interior',
      description: 'Espacios funcionales y estéticamente perfectos que reflejan tu personalidad y estilo de vida.',
      features: ['Estilo personalizado', 'Mobiliario a medida', 'Iluminación técnica']
    },
    {
      icon: Wrench,
      title: 'Cocinas y Baños',
      description: 'Especialistas en la renovación de cocinas y baños con las últimas tendencias y tecnologías.',
      features: ['Electrodomésticos premium', 'Sanitarios modernos', 'Acabados de lujo']
    },
    {
      icon: Lightbulb,
      title: 'Optimización Espacial',
      description: 'Maximizamos cada metro cuadrado con soluciones inteligentes y funcionales.',
      features: ['Análisis espacial', 'Soluciones creativas', 'Multifuncionalidad']
    },
    {
      icon: Ruler,
      title: 'Proyectos Técnicos',
      description: 'Documentación técnica completa y gestión de licencias para tu tranquilidad.',
      features: ['Planos técnicos', 'Gestión de permisos', 'Cumplimiento normativo']
    },
    {
      icon: Shield,
      title: 'Garantía Total',
      description: 'Respaldamos nuestro trabajo con garantías extensas y servicio post-venta excepcional.',
      features: ['Garantía 5 años', 'Mantenimiento', 'Soporte técnico']
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className={`text-center mb-16 fade-in-up ${headerInView ? 'animate' : ''}`}>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios Especializados
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos soluciones arquitectónicas completas para transformar tu hogar 
            con la máxima calidad y eficiencia.
          </p>
        </div>

        <div ref={servicesRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8`}>
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group scale-in stagger-animation ${servicesInView ? 'animate' : ''}`}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-800 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-blue-800 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-800 rounded-full flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div ref={buttonRef} className={`text-center mt-12 fade-in-up ${buttonInView ? 'animate' : ''}`}>
          <button className="bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200">
            Solicitar Presupuesto Personalizado
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;