import React from 'react';
import { ArrowRight, CheckCircle, Clock, Users, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Hero = () => {
  const { ref: titleRef, inView: titleInView } = useScrollAnimation();
  const { ref: textRef, inView: textInView } = useScrollAnimation();
  const { ref: featuresRef, inView: featuresInView } = useScrollAnimation();
  const { ref: buttonsRef, inView: buttonsInView } = useScrollAnimation();
  const { ref: imageRef, inView: imageInView } = useScrollAnimation();

  return (
    <section id="inicio" className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div ref={titleRef} className={`space-y-4 fade-in-up ${titleInView ? 'animate' : ''}`}>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Soluciones Arquitectónicas{' '}
                <span className="text-blue-800">Rápidas</span> para Reformas
              </h1>
            </div>
            
            <div ref={textRef} className={`fade-in-up ${textInView ? 'animate' : ''}`}>
              <p className="text-xl text-gray-600 leading-relaxed">
                Transformamos tu hogar con diseños innovadores y ejecución profesional. 
                Especializados en reformas integrales que maximizan el espacio y la funcionalidad.
              </p>
            </div>

            <div ref={featuresRef} className={`grid grid-cols-2 gap-4 fade-in-up ${featuresInView ? 'animate' : ''}`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700 font-medium">Diseño Personalizado</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700 font-medium">Entrega Rápida</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700 font-medium">Equipo Experto</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="text-gray-700 font-medium">Garantía Total</span>
              </div>
            </div>

            <div ref={buttonsRef} className={`flex flex-col sm:flex-row gap-4 fade-in-up ${buttonsInView ? 'animate' : ''}`}>
              <button className="bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200 flex items-center justify-center space-x-2 group">
                <span>Consulta Gratuita</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-blue-800 text-blue-800 px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 hover:text-white transition-colors duration-200">
                Ver Portfolio
              </button>
            </div>
          </div>

          <div ref={imageRef} className={`relative fade-in-right ${imageInView ? 'animate' : ''}`}>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6782342/pexels-photo-6782342.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Reforma arquitectónica moderna"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">+500 Proyectos</p>
                  <p className="text-sm text-gray-600">Completados con éxito</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;