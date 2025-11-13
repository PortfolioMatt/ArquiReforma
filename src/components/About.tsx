import React from 'react';
import { Award, Users, Clock, CheckCircle, Target, Heart } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const { ref: contentRef, inView: contentInView } = useScrollAnimation();
  const { ref: imageRef, inView: imageInView } = useScrollAnimation();
  const { ref: statsRef, inView: statsInView } = useScrollAnimation();

  const stats = [
    { icon: Users, label: 'Clientes Satisfechos', value: '500+' },
    { icon: CheckCircle, label: 'Proyectos Completados', value: '750+' },
    { icon: Award, label: 'Años de Experiencia', value: '15+' },
    { icon: Clock, label: 'Tiempo Promedio', value: '30 días' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Precisión Técnica',
      description: 'Cada proyecto se ejecuta con la máxima precisión técnica y atención al detalle.'
    },
    {
      icon: Heart,
      title: 'Pasión por el Diseño',
      description: 'Amamos lo que hacemos y se refleja en cada espacio que transformamos.'
    },
    {
      icon: Users,
      title: 'Enfoque Humano',
      description: 'Entendemos que cada hogar es único y merece un trato personalizado.'
    }
  ];

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div ref={contentRef} className={`space-y-8 fade-in-left ${contentInView ? 'animate' : ''}`}>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Arquitectos Especializados en Reformas
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Somos un estudio de arquitectura con más de 15 años de experiencia 
                especializado en reformas residenciales. Nuestro enfoque combina la 
                innovación técnica con un profundo entendimiento de las necesidades 
                de nuestros clientes.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Creemos que cada espacio tiene el potencial de ser extraordinario. 
                Por eso, trabajamos estrechamente contigo para crear soluciones 
                arquitectónicas que no solo sean hermosas, sino también funcionales 
                y sostenibles en el tiempo.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <value.icon className="w-6 h-6 text-blue-800" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div ref={imageRef} className={`relative fade-in-right ${imageInView ? 'animate' : ''}`}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6782344/pexels-photo-6782344.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Equipo de arquitectos trabajando"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>

        <div ref={statsRef} className={`bg-gray-50 rounded-2xl p-8 lg:p-12 fade-in-up ${statsInView ? 'animate' : ''}`}>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Números que Hablan por Nosotros
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center mx-auto mb-4 scale-in stagger-animation ${statsInView ? 'animate' : ''}`}>
                  <stat.icon className="w-8 h-8 text-blue-800" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;