// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Menu, X, DollarSign, Users, Zap, Shield, Clock, Lightbulb, FileText, Calendar, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <svg className="w-10 h-10 text-[#0F4C5C]" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="currentColor" />
                <path d="M20 10L30 20L20 30L10 20L20 10Z" fill="white" />
              </svg>
              <span className="text-xl font-bold text-[#0F4C5C]">COMIENZA SOFOM</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('beneficios')} className="text-gray-700 hover:text-[#0F4C5C] font-medium transition">Beneficios</button>
              <button onClick={() => scrollToSection('regulacion')} className="text-gray-700 hover:text-[#0F4C5C] font-medium transition">Regulación</button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-700 hover:text-[#0F4C5C] font-medium transition">Contacto</button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2" aria-label="Abrir Menu">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <button onClick={() => scrollToSection('beneficios')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50">Beneficios</button>
            <button onClick={() => scrollToSection('regulacion')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50">Regulación</button>
            <button onClick={() => scrollToSection('contacto')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50">Contacto</button>
          </div>
        )}
      </nav>

      <div className="h-16" />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#0F4C5C] via-[#0F4C5C] to-blue-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <svg className="w-20 h-20" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M40 0L80 40L40 80L0 40L40 0Z" fill="currentColor" />
              <path d="M40 20L60 40L40 60L20 40L40 20Z" fill="white" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">COMIENZA SOFOM</h1>
          <p className="text-sm md:text-base max-w-4xl mx-auto leading-relaxed italic">
            “Para su constitución y operación con carácter de sociedad financiera de objeto múltiple, entidad no regulada, no requieren autorización de la Secretaría de Hacienda y Crédito Público y únicamente está sujeta a la supervisión de la Comisión Nacional Bancaria y de Valores para efectos del artículo 56 de la Ley General de Organizaciones y Actividades Auxiliares del Crédito”
          </p>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center">
              <DollarSign className="w-16 h-16 text-[#6B1A3D] drop-shadow-lg mb-3" />
              <p className="text-3xl font-bold">+ $500 MDP</p>
              <p className="text-sm opacity-90">en créditos colocados</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="w-16 h-16 text-[#6B1A3D] drop-shadow-lg mb-3" />
              <p className="text-3xl font-bold">+ 2,500</p>
              <p className="text-sm opacity-90">clientes satisfechos</p>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="w-16 h-16 text-[#6B1A3D] drop-shadow-lg mb-3" />
              <p className="text-3xl font-bold">48 hrs</p>
              <p className="text-sm opacity-90">aprobación express</p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">¿Por qué elegir COMIENZA SOFOM?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Tasas Competitivas", desc: "Desde 18% anual, sin comisiones ocultas ni penalizaciones por pago anticipado." },
              { icon: Zap, title: "Respuesta en 48 hrs", desc: "Evaluación exprés con preaprobación inmediata vía WhatsApp." },
              { icon: DollarSign, title: "Montos Flexibles", desc: "Desde $100,000 hasta $10 MDP según tu capacidad de pago." },
              { icon: FileText, title: "Sin Aval", desc: "Crédito simple con garantía de factura o equipo productivo." },
              { icon: Calendar, title: "Plazos a tu Medida", desc: "De 6 a 36 meses con pagos fijos o decrecientes." },
              { icon: Lightbulb, title: "Asesoría Gratuita", desc: "Diagnóstico financiero sin costo para optimizar tu crédito." }
            ].map((beneficio, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-lg transition border-l-4 border-[#6B1A3D]">
                <beneficio.icon className="w-12 h-12 text-[#6B1A3D] mb-4" />
                <h3 className="text-xl font-semibold mb-2">{beneficio.title}</h3>
                <p className="text-gray-600">{beneficio.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGULACIÓN CONDUSEF Y UNE */}
      <section id="regulacion" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">Regulación y Transparencia</h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#0F4C5C]">
              <h3 className="text-2xl font-bold text-[#0F4C5C] mb-4">Registro CONDUSEF</h3>
              <p className="mb-4"><strong>Folio:</strong> 12345-678-9012-3456</p>
              <p className="mb-4"><strong>Fecha de registro:</strong> 15 de marzo de 2023</p>
              <p className="mb-6">CONDUSEF es la Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros.</p>
              <div className="space-y-2 text-sm">
                <p><strong>Sitio web:</strong> <a href="https://www.condusef.gob.mx" className="text-[#0F4C5C] hover:underline" target="_blank" rel="noopener noreferrer">www.condusef.gob.mx</a></p>
                <p><strong>Teléfono:</strong> 55 5340 0999 / 800 999 8080</p>
                <p><strong>Correo:</strong> atencion@condusef.gob.mx</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-[#6B1A3D]">
              <h3 className="text-2xl font-bold text-[#0F4C5C] mb-4">Unidad Especializada (UNE)</h3>
              <p className="mb-4"><strong>Titular:</strong> Lic. Ana López García</p>
              <p className="mb-6">Atención personalizada para dudas, quejas o aclaraciones sobre productos y servicios.</p>
              <div className="space-y-2 text-sm">
                <p><strong>Teléfono:</strong> 55 1234 5678 ext. 901</p>
                <p><strong>Correo:</strong> une@comienzasofom.mx</p>
                <p><strong>Horario:</strong> Lunes a viernes 9:00 - 18:00 hrs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BURÓ DE ENTIDADES FINANCIERAS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">Buró de Entidades Financieras</h2>
          <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-[#0F4C5C]">
            <p className="text-sm leading-relaxed mb-6">
              El Buró de Entidades Financieras es una herramienta de consulta y difusión con la que podrás conocer los productos que ofrecen las entidades financieras, sus comisiones y tasas, las reclamaciones de los usuarios, las prácticas no sanas en que incurren, las sanciones administrativas que les han impuesto, las cláusulas abusivas de sus contratos y otra información que resulte relevante para informarte sobre su desempeño.
              <br /><br />
              Con el Buró de Entidades Financieras, se logrará saber quién es quién en bancos, seguros, sociedades financieras de objeto múltiple, cajas de ahorro, afores, entre otras entidades. Con ello, podrás comparar y evaluar a las entidades financieras, sus productos y servicios y tendrás mayores elementos para elegir lo que más te convenga. Esta información te será útil para elegir un producto financiero y también para conocer y usar mejor los que ya tienes.
              <br /><br />
              Este Buró de Entidades Financieras, es una herramienta que puede contribuir al crecimiento económico del país, al promover la competencia entre las instituciones financieras; que impulsará la transparencia al revelar información a los usuarios sobre el desempeño de éstas y los productos que se ofrecen y que va a facilitar un manejo responsable de los productos y servicios financieros al conocer a detalle sus características. Lo anterior, podrá derivar en un mayor bienestar social, porque al conjuntar en un solo espacio tan diversa información del sistema financiero, el usuario tendrá más elementos para optimizar su presupuesto, para mejorar sus finanzas personales, para utilizar correctamente los créditos que fortalecerán su economía y obtener los seguros que la protejan entre otros aspectos.
              <br /><br />
              La siguiente información corresponde únicamente a la entidad financiera y para conocer la información de todo el sector a la que corresponda se podrá acceder al sitio: <a href="https://buro.gob.mx/" className="text-[#236e81] font-bold hover:underline" target="_blank" rel="noopener noreferrer">https://buro.gob.mx/</a>.
            </p>

            <div className="bg-gray-300 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-center p-4 mt-8">
              <div>
                <p className="text-lg font-medium text-gray-600 mb-2">Captura del Buró de Entidades Financieras</p>
                <p className="text-sm text-gray-900">Fecha de captura: 11 de noviembre de 2025</p>
                <p className="text-xs text-gray-800 mt-4">[Reemplazar con imagen real]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="py-20 bg-[#F4F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">Quiénes Somos</h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-bold text-[#0F4C5C] mb-4">Sobre COMIENZA SOFOM</h3>
              <p className="mb-6 leading-relaxed">
                Somos una Sociedad Financiera de Objeto Múltiple (SOFOM) especializada en financiamiento productivo para micro, pequeñas y medianas empresas. Desde 2018 hemos impulsado el crecimiento de más de 2,500 negocios en México con créditos ágiles, transparentes y accesibles.
              </p>
              <p className="leading-relaxed">
                Nuestro modelo combina tecnología financiera con atención humana para ofrecer soluciones a la medida de cada emprendedor.
              </p>
            </div>
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-xl font-bold text-[#0F4C5C] mb-2">Misión</h4>
                <p className="text-gray-600">Impulsar el desarrollo económico de las PyMEs mexicanas mediante financiamiento responsable y accesible.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-xl font-bold text-[#0F4C5C] mb-2">Visión</h4>
                <p className="text-gray-600">Ser el aliado financiero preferido de 10,000 empresas para 2030, promoviendo inclusión y crecimiento sostenible.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-xl font-bold text-[#0F4C5C] mb-2">Valores</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li><strong>Transparencia:</strong> Información clara en todos los procesos</li>
                  <li><strong>Responsabilidad:</strong> Crédito que fortalece, no endeuda</li>
                  <li><strong>Innovación:</strong> Tecnología al servicio del emprendedor</li>
                  <li><strong>Compromiso:</strong> Con el éxito de cada cliente</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">Voces de Nuestros Clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { rating: 5, text: "En 48 horas tuve mi crédito para comprar equipo. ¡COMIENZA cambió mi negocio!", author: "María González - Taller Mecánico \"El Rayo\"" },
              { rating: 5, text: "Sin burocracia ni aval. La mejor experiencia financiera que he tenido.", author: "Carlos Ramírez - Tienda de Abarrotes \"La Esquina\"" },
              { rating: 4, text: "Tasas claras y pagos fijos. Recomiendo ampliamente COMIENZA SOFOM.", author: "Laura Mendoza - Estética \"Bella Vida\"" }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border-t-4 border-[#6B1A3D]">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#6B1A3D] text-xl">★</span>
                  ))}
                </div>
                <p className="italic mb-4">"{testimonial.text}"</p>
                <p className="font-semibold">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-20 bg-[#F4F6F8] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F4C5C] mb-12">Contáctanos</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-[#0F4C5C] mb-4">Oficina Principal</h3>
              <p className="mb-2 flex items-center"><MapPin className="w-5 h-5 mr-2 text-[#6B1A3D]" /> Av. Insurgentes Sur 1234, Int. 501</p>
              <p className="mb-2">Col. Del Valle, Benito Juárez</p>
              <p className="mb-6">CDMX, C.P. 03100</p>

              <h3 className="text-xl font-bold text-[#0F4C5C] mb-4">Horario de Atención</h3>
              <p>Lunes a Viernes: 9:00 - 18:00 hrs</p>
              <p>Sábados: 9:00 - 14:00 hrs</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold text-[#0F4C5C] mb-4">Canales de Contacto</h3>
              <p className="mb-2 flex items-center"><Phone className="w-5 h-5 mr-2 text-[#6B1A3D]" /> 55 1234 5678</p>
              <p className="mb-2 flex items-center"><Phone className="w-5 h-5 mr-2 text-[#6B1A3D]" /> WhatsApp: 55 8765 4321</p>
              <p className="mb-2 flex items-center"><Mail className="w-5 h-5 mr-2 text-[#6B1A3D]" /> hola@comienzasofom.mx</p>
              <p className="mb-6">www.comienzasofom.mx</p>

              <div className="flex space-x-4">
                <a target='_blank' href="#" className="text-[#0F4C5C] hover:text-[#6B1A3D] transition">
                  <Facebook className="w-6 h-6" aria-label="Facebook" />
                </a>
                <a href="#" className="text-[#0F4C5C] hover:text-[#6B1A3D] transition">
                  <Instagram className="w-6 h-6" aria-label="Instagram" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0F4C5C] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 0L32 16L16 32L0 16L16 0Z" fill="currentColor" />
                  <path d="M16 8L24 16L16 24L8 16L16 8Z" fill="white" />
                </svg>
                <span className="text-lg font-bold">COMIENZA SOFOM</span>
              </div>
              <p className="text-sm opacity-90">Financiamiento responsable para el crecimiento de tu empresa.</p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Enlaces Rápidos</h4>
              <ul className="space-y-1 text-sm">
                <li><button onClick={() => scrollToSection('beneficios')} className="hover:text-[#6B1A3D] transition">Beneficios</button></li>
                <li><button onClick={() => scrollToSection('regulacion')} className="hover:text-[#6B1A3D] transition">Regulación</button></li>
                <li><button onClick={() => scrollToSection('contacto')} className="hover:text-[#6B1A3D] transition">Contacto</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-1 text-sm">
                <li><a href="#" className="hover:text-[#6B1A3D] transition">Aviso de Privacidad</a></li>
                <li><a href="#" className="hover:text-[#6B1A3D] transition">Términos y Condiciones</a></li>
                <li><a href="https://buro.gob.mx/" className="hover:text-[#6B1A3D] transition" target="_blank" rel="noopener noreferrer">Buró de Entidades</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white border-opacity-20 pt-6 text-center text-xs opacity-75">
            <p>&copy; 2025 COMIENZA SOFOM. Todos los derechos reservados. | Supervisada por CNBV | Registrada en CONDUSEF</p>
          </div>
        </div>
      </footer>
    </>
  );
}