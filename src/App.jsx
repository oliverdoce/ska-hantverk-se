import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Phone, Mail, Clock, Star, CheckCircle, Users, Award, Sparkles } from 'lucide-react'
import './App.css'

// Import images
import windowCleaningImg from './assets/JptpqLV59Ahm.webp'
import movingCleaningImg from './assets/0vYlKRjJSv4v.jpg'
import commercialCleaningImg from './assets/eYKTfwxiHwf6.jpg'
import stairCleaningImg from './assets/2FPqJVhifPXt.png'
import gardenCareImg from './assets/PZnqnRwwawoM.jpg'
import paintingImg from './assets/D1zWm1gK7Rs4.jpg'
import propertyMaintenanceImg from './assets/U2VDGbtNdHtE.jpg'
import professionalWindowImg from './assets/start3-webb.jpg'
import professionalWindowImage from './assets/KkjAuihWHQxb.jpg'
import professionalWindowImagine from './assets/VDTVia8GQ6iZ.jpg'

function App() {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: "Fönsterputsning",
      description: "Klart som en solig dag - fönsterputsning för dig! Låt oss ta hand om dina fönster så du kan njuta av utsikten.",
      price: "25 kr/sida",
      details: "RUT-avdraget medräknat. Seniorrabatt 20%",
      image: windowCleaningImg,
      features: [
        "Borttagning av stänk, fläckar och smutsränder",
        "Putsning ut- och invändigt",
        "Avtorkning av lister",
        "Rengöring av spröjsar"
      ]
    },
    {
      title: "Trädgårdsskötsel & Snöskottning",
      description: "Professionell skötsel av din trädgård året runt.",
      price: "270 kr/tim",
      details: "Säsongsanpassad service",
      image: gardenCareImg,
      features: [
        "Gräsklippning",
        "Beskärning",
        "Ogräsrensning",
        "Säsongsplantering",
        "Snöskottning"
      ]
    },
    {
      title: "Fasadtvätt & Marksten",
      description: "Återställ fasadens och markstens ursprungliga utseende.",
      price: "2500-3500 kr",
      details: "Beroende på storlek och svårighetsgrad",
      image: professionalWindowImg,
      features: [
        "Högtryckstvätt",
        "Miljövänliga metoder",
        "Marksten och altan",
        "Professionell utrustning"
      ]
    },
    {
      title: "Måleriarbete",
      description: "Kvalitetsmålning för hem och företag.",
      price: "270 kr/tim",
      details: "Material och färg tillkommer",
      image: paintingImg,
      features: [
        "In- och utvändig målning",
        "Förberedande arbeten",
        "Kvalitetsfärg",
        "Professionellt resultat"
      ]
    },
    {
      title: "Flyttstäd",
      description: "Professionell flyttstädning som uppfyller mäklarsamfundets krav.",
      price: "Från 1200 kr",
      details: "Komplett städning för godkänd besiktning",
      image: movingCleaningImg,
      features: [
        "Enligt mäklarsamfundets lista",
        "Garanterad godkänd besiktning",
        "Alla rum och ytor",
        "Professionell utrustning"
      ]
    },
    {
      title: "Lokalvård",
      description: "Regelbunden städning av kontor, butiker och andra kommersiella lokaler.",
      price: "170 kr/tim",
      details: "Anpassad efter era behov",
      image: commercialCleaningImg,
      features: [
        "Flexibla tider",
        "Miljövänliga produkter",
        "Erfaren personal",
        "Regelbunden service"
      ]
    },
    {
      title: "Hemstäd",
      description: "Regelbunden städning av ditt hem för en fräsch och ren miljö.",
      price: "190 kr/tim",
      details: "Efter RUT-avdrag",
      image: professionalWindowImage,
      features: [
        "Dammsugning och våttorkning",
        "Rengöring av kök och badrum",
        "Fönsterputsning (tillval)",
        "Strykning (tillval)"
      ]
    },
    {
      title: "Trappstäd",
      description: "Håll era trapphus rena och välkomnande för alla boende.",
      price: "240 kr/tim",
      details: "Veckovis eller enligt överenskommelse",
      image: stairCleaningImg,
      features: [
        "Alla våningsplan",
        "Handledare och golv",
        "Fönster och belysning",
        "Sophantering"
      ]
    },
    {
      title: "Specialstäd",
      description: "Djupstädning och specialrengöring för krävande situationer.",
      price: "190 kr/tim",
      details: "Efter RUT-avdrag",
      image: professionalWindowImagine,
      features: [
        "Djupstädning",
        "Sanering",
        "Specialutrustning",
        "Erfaren personal"
      ]
    },
    /*{
      title: "Fastighetsskötsel",
      description: "Komplett skötsel och underhåll av din fastighet.",
      price: "270 kr/tim",
      details: "Regelbunden service",
      image: propertyMaintenanceImg,
      features: [
        "Löpande underhåll",
        "Akuta reparationer",
        "Säsongsservice",
        "Förebyggande åtgärder"
      ]
    } */
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 text-white p-3 rounded-lg">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">SKA Hantverk</h1>
                <p className="text-sm text-gray-600">Professionell städning & fastighetsskötsel</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-gray-700">
                <Phone className="h-4 w-4" />
                <span className="font-medium">070-313 77 54</span>
              </div>
              <span className="text-blue-600 font-medium">
                Kontakta oss
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
              Skövde & Omnejd
            </Badge>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Hjälper privatpersoner och företag till en bättre vardag
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Vi hjälper dig att lösa vardagens utmaningar – på ett tryggt, noggrant och prisvärt sätt.
              Med omtanke i fokus ser vi till att varje uppdrag utförs med samma engagemang som i en familj.
            </p>
            <div className="flex justify-center">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3" 
                onClick={scrollToServices}
              >
                Se våra tjänster
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Varför välja SKA Hantverk?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Vi strävar efter att leverera högsta kvalitet i allt vi gör
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Professionell kvalitet</h4>
              <p className="text-gray-600">Erfaren personal med rätt utrustning för bästa resultat</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">RUT-avdrag</h4>
              <p className="text-gray-600">Alla våra priser är med RUT-avdraget medräknat</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Personlig service</h4>
              <p className="text-gray-600">Vi behandlar varje kund som en del av familjen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Våra Tjänster</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Vi erbjuder ett brett utbud av tjänster för hem och företag
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {service.price}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 mb-4">{service.details}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="w-full mt-4 text-center py-2 text-blue-600 font-medium">
                    
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Star className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
            <h3 className="text-3xl font-bold mb-4">Seniorrabatt 20%</h3>
            <p className="text-xl mb-6 text-blue-100">
              För en ljusare och billigare vardag! Vi erbjuder 20% rabatt för seniorer på fönsterputsning.
            </p>
            <div className="text-lg text-white font-medium">
              Boka idag och låt ljuset flöda in!
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">Kontakta oss</h3>
              <p className="text-gray-600">
                Vi är här för att hjälpa dig. Kontakta oss för en kostnadsfri offert!
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-2xl font-semibold mb-6">Kom i kontakt</h4>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Telefon</p>
                      <p className="text-gray-600">070-313 77 54</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Mail className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">E-post</p>
                      <p className="text-gray-600">fredrik@s-vik.se</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Öppettider</p>
                      <p className="text-gray-600">Måndag - Fredag 13:00-18:00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <h4 className="text-xl font-semibold mb-4">Begär offert</h4>
                <p className="text-gray-600 mb-6">
                  Berätta om ditt projekt så återkommer vi med en kostnadsfri offert inom 24 timmar.
                </p>
                <div className="w-full text-center py-3 text-blue-600 font-medium text-lg">
                  Ring oss nu: 070-313 77 54
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 text-white p-2 rounded-lg">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h5 className="text-xl font-bold">SKA Hantverk</h5>
              </div>
              <p className="text-gray-400">
                Professionell städning och fastighetsskötsel i Skövde och omnejd. 
                Vi hjälper privatpersoner och företag till en bättre vardag.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Våra tjänster</h6>
              <ul className="space-y-2 text-gray-400">
                <li>Fönsterputsning</li>
                <li>Trädgårdsskötsel</li>
                <li>Snöskottning</li>
                <li>Fasadtvätt & Marksten</li>
                <li>Måleriarbete</li>
                <li>Städtjänster</li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Kontakt</h6>
              <div className="space-y-2 text-gray-400">
                <p>070-313 77 54</p>
                <p>fredrik@s-vik.se</p>
                <p>Måndag - Fredag 13:00-18:00</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SKA Hantverk. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

