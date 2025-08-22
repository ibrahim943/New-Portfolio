
// Original code:
// ...
export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Ibrahim Louali</h1>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">À propos</a>
              <a href="#experience" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Expérience</a>
              <a href="#competences" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Compétences</a>
              <a href="#formation" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Formation</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">Contact</a>
            </div>
            <div className="md:hidden">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-menu-line text-xl cursor-pointer"></i>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20software%20developer%20workspace%20with%20modern%20computer%20setup%2C%20clean%20minimal%20office%20environment%2C%20blue%20and%20white%20color%20scheme%2C%20natural%20lighting%2C%20tech%20professional%20atmosphere%2C%20coding%20workspace%20with%20multiple%20monitors%2C%20modern%20desk%20setup%2C%20professional%20development%20environment&width=1920&height=1080&seq=hero-bg&orientation=landscape')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Ibrahim Louali
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Développeur Web Full-Stack | Spécialiste Réseaux & Systèmes
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionné par le développement web et l'ingénierie de données, je transforme les idées en solutions numériques innovantes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              Me Contacter
            </a>
            <a 
              href="#experience" 
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              Voir Mon Parcours
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">À Propos de Moi</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/photo.png"
                alt="Ibrahim Louali"
                className="w-full rounded-2xl shadow-2xl object-cover object-top"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                À la fois sur le plan professionnel et personnel, j'ai pu développer mon autonomie ainsi que des compétences techniques et méthodologiques que j'utilise au quotidien en entreprise.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Il ne s'agit pas seulement d'apprendre des techniques de savoir-faire, mais aussi de travailler sur des soft skills comme la gestion de projet ou la communication.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <div className="w-12 h-12 flex items-center justify-center mb-4">
                    <i className="ri-code-s-slash-line text-2xl text-blue-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Développement Web</h3>
                  <p className="text-sm text-gray-600">HTML, CSS, JavaScript, PHP, MySQL</p>
                </div>
                
                <div className="bg-indigo-50 p-6 rounded-xl">
                  <div className="w-12 h-12 flex items-center justify-center mb-4">
                    <i className="ri-server-line text-2xl text-indigo-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Réseaux & Systèmes</h3>
                  <p className="text-sm text-gray-600">TCP/IP, Filius, Linux/Ubuntu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Expérience Professionnelle</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="space-y-8">
            {/* Current Formation */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Web@cademie by Epitech</h3>
                <span className="text-blue-600 font-medium">Actuellement</span>
              </div>
              <p className="text-gray-700 mb-4">
                Formation en développement web complète où j'apprends le développement web (HTML, CSS, JavaScript, PHP), 
                la gestion de bases de données avec MySQL ainsi que l'utilisation de Bash sous Linux/Ubuntu.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">HTML/CSS</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">JavaScript</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">PHP</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">MySQL</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Linux/Ubuntu</span>
              </div>
            </div>

            {/* Hospital Stages */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-green-600">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Hôpital de Villeneuve-Saint-Georges</h3>
                <span className="text-green-600 font-medium">Jan-Fév 2023, Jun-Jul 2023, Nov-Déc 2023, Fév-Mar 2024</span>
              </div>
              <h4 className="text-lg font-medium text-gray-800 mb-3">Stage chez Télécom Services</h4>
              <p className="text-gray-700 mb-4">
                Maintenance et supervision du réseau RTC, TV et WI-FI en milieu hospitalier. 
                Gestion des bases Excel, résolution de connexion et répétition du réseau hospitalier.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Maintenance Réseau</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Supervision</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Excel</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Résolution Problèmes</span>
              </div>
            </div>

            {/* Lycée Experience */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-purple-600">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Lycée Technique</h3>
                <span className="text-purple-600 font-medium">Sep 2021 - Jul 2024</span>
              </div>
              <p className="text-gray-700 mb-4">
                Formation complète en ingénierie de données, réseaux avec Filius, installation de systèmes d'exploitation, 
                téléphonie IP (TCP/IP), programmation Python et utilisation de Raspberry Pi. 
                Obtention des certifications PIX et Habillec.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Data Engineering</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Python</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Raspberry Pi</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">TCP/IP</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Filius</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="competences" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Compétences</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Compétences Techniques</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">HTML/CSS</span>
                    <span className="text-sm text-gray-500">90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">JavaScript</span>
                    <span className="text-sm text-gray-500">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">PHP</span>
                    <span className="text-sm text-gray-500">80%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '80%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">MySQL</span>
                    <span className="text-sm text-gray-500">75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">Python</span>
                    <span className="text-sm text-gray-500">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Soft Skills */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Points Forts</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-team-line text-2xl text-blue-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Social</h4>
                </div>
                
                <div className="bg-green-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-settings-3-line text-2xl text-green-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Technique</h4>
                </div>
                
                <div className="bg-purple-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-lightbulb-line text-2xl text-purple-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Méthodologie</h4>
                </div>
                
                <div className="bg-orange-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-chat-3-line text-2xl text-orange-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Communication</h4>
                </div>
                
                <div className="bg-red-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-user-star-line text-2xl text-red-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Auto-Discipline</h4>
                </div>
                
                <div className="bg-indigo-50 p-6 rounded-xl text-center">
                  <div className="w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <i className="ri-mental-health-line text-2xl text-indigo-600"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900">Calme</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formation Section */}
      <section id="formation" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Formation & Certifications</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-16 h-16 flex items-center justify-center mb-6">
                <i className="ri-graduation-cap-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Diplômes</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Baccalauréat
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Brevet des Collèges
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="w-16 h-16 flex items-center justify-center mb-6">
                <i className="ri-award-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Certifications</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Certification PIX
                </li>
                <li className="flex items-center">
                  <i className="ri-check-line text-green-600 mr-2"></i>
                  Certification HABILEC
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Centres d'Intérêt</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-blue-100 rounded-full">
                <i className="ri-code-box-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Programmation & Codage</h3>
              <p className="text-gray-600">Passion pour le développement et l'apprentissage de nouvelles technologies</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-green-100 rounded-full">
                <i className="ri-compass-3-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Curieux & Aventurier</h3>
              <p className="text-gray-600">Toujours à la recherche de nouveaux défis et d'expériences enrichissantes</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center mx-auto mb-4 bg-purple-100 rounded-full">
                <i className="ri-git-branch-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Contribution Open Source</h3>
              <p className="text-gray-600">Participation active aux projets open source et à la communauté</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Links Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Mes Ressources</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-700">Découvrez mon travail et mes projets</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:transform hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-blue-100 rounded-full">
                <i className="ri-folder-user-line text-3xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Ancien Portfolio</h3>
              <p className="text-gray-600 mb-6">Consultez mon précédent portfolio avec mes premiers projets</p>
              <a 
                href="#" 
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors whitespace-nowrap"
              >
                Voir le Portfolio
                <i className="ri-external-link-line ml-2"></i>
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:transform hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-red-100 rounded-full">
                <i className="ri-youtube-line text-3xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Chaîne YouTube</h3>
              <p className="text-gray-600 mb-6">Suivez mes tutoriels et projets de développement</p>
              <a 
                href="#" 
                className="inline-flex items-center text-red-600 hover:text-red-700 font-medium transition-colors whitespace-nowrap"
              >
                Voir la Chaîne
                <i className="ri-external-link-line ml-2"></i>
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:transform hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-green-100 rounded-full">
                <i className="ri-file-text-line text-3xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Télécharger CV</h3>
              <p className="text-gray-600 mb-6">Obtenez la version PDF complète de mon curriculum vitae</p>
              <a 
                href="#" 
                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium transition-colors whitespace-nowrap"
              >
                Télécharger CV
                <i className="ri-download-line ml-2"></i>
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:transform hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-purple-100 rounded-full">
                <i className="ri-code-s-slash-line text-3xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Projet Phare</h3>
              <p className="text-gray-600 mb-6">Découvrez mon projet principal développé récemment</p>
              <a 
                href="#" 
                className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium transition-colors whitespace-nowrap"
              >
                Voir le Projet
                <i className="ri-external-link-line ml-2"></i>
              </a>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-gray-100 rounded-full">
                <i className="ri-github-line text-3xl text-gray-700"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">GitHub</h3>
              <p className="text-gray-600 mb-6">Explorez tous mes projets et contributions open source sur GitHub</p>
              <a 
                href="#" 
                className="inline-flex items-center bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Voir GitHub
                <i className="ri-external-link-line ml-2"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Contactez-Moi</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300">Discutons de votre prochain projet</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-8">Informations de Contact</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-blue-600 rounded-full mr-4">
                    <i className="ri-phone-line text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold">Téléphone</h4>
                    <p className="text-gray-300">07-49-47-76-38</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-blue-600 rounded-full mr-4">
                    <i className="ri-mail-line text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-gray-300">ibrahim.loualipro@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-blue-600 rounded-full mr-4">
                    <i className="ri-map-pin-line text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold">Localisation</h4>
                    <p className="text-gray-300">Île-de-France, France</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <form id="contact-form" className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Nom</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors" 
                    required 
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors" 
                    required 
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={5} 
                    maxLength={500}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors resize-none" 
                    required
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Envoyer le Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>&copy; 2024 Ibrahim Louali. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
