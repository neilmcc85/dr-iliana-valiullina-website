const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const english = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');

const languages = {
  fr: {
    lang: 'fr',
    dir: 'ltr',
    button: 'FR',
    locale: 'fr_FR',
    title: 'Anglais juridique et anglais académique • Dr Iliana Valiullina',
    meta: 'Anglais juridique et anglais académique avec Dr Iliana Valiullina. Consultation gratuite de 15 minutes. Tarifs publics en USD.',
    siteName: 'Dr Iliana Valiullina',
    translations: {
      'Skip to content': 'Aller au contenu',
      'Iliana Valiullina': 'Iliana Valiullina',
      'About': 'Profil',
      'Research': 'Recherche',
      'Teaching': 'Enseignement',
      'Services': 'Services',
      'Online Intensive Programmes': 'Programmes intensifs en ligne',
      'Online Courses in Russian Law': 'Cours en ligne de droit russe',
      'Language Lessons': 'Cours de langues',
      'Academic Coaching': 'Accompagnement académique',
      'Publications': 'Publications',
      'Contact': 'Contact',
      'Get in touch': 'Me contacter',
      'Explore Services': 'Explorer les services',
      'Research &amp; Expertise': 'Recherche et expertise',
      'Services Overview': 'Aperçu des services',
      'University of Arizona • University of Seville': 'Université de l’Arizona • Université de Séville',
      'Dr. Iliana': 'Dr Iliana',
      'Valiullina': 'Valiullina',
      'Associate Professor of': 'Professeure associée en',
      'International Law and Human Rights': 'droit international et droits humains',
      'Bridging International Law, Human Rights, and Emerging Technologies': 'Faire le lien entre droit international, droits humains et technologies émergentes',
      'Book a Consultation': 'Réserver une consultation',
      'International scholar • 3 doctoral-level qualifications': 'Universitaire internationale • 3 qualifications de niveau doctoral',
      'Online lessons available': 'Cours en ligne disponibles',
      'Dr. Iliana Valiullina': 'Dr Iliana Valiullina',
      'INTRODUCTION': 'INTRODUCTION',
      'About Me': 'À propos',
      'I am an international law scholar, Associate Professor, and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I hold': 'Je suis universitaire en droit international, professeure associée et chercheuse postdoctorale spécialisée en droit international public, droits humains et réglementation juridique des technologies émergentes. Je possède',
      'three doctoral-level qualifications': 'trois qualifications de niveau doctoral',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'Je possède trois qualifications de niveau doctoral : le programme de doctorat en droit international public et relations internationales de l’Université de Séville (2023), en cotutelle avec l’Université Sapienza de Rome, le programme de doctorat en linguistique de l’Institut de linguistique de l’Académie des sciences de Russie (2022), et un doctorat en droit international et européen de l’Université d’État de droit de l’Oural (2020), avec le titre de candidate des sciences juridiques de l’Université fédérale de Kazan (2021).',
      'I bring over a decade of academic experience across Russia, Spain, the United States, and Brazil. My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'J’apporte plus de dix ans d’expérience académique en Russie, en Espagne, aux États-Unis et au Brésil. Mes recherches actuelles portent sur l’IA médicale, le standard de diligence et la sécurité des patients dans le droit de la responsabilité civile de l’Union européenne. Je suis l’auteure de quatre monographies et de plus de trente-sept articles scientifiques sur les droits linguistiques des minorités, la doctrine internationale des droits humains et la législation linguistique.',
      'Deeply committed to both rigorous scholarship and accessible teaching, I combine my expertise in law and linguistics to mentor the next generation of legal professionals and scholars worldwide.': 'Profondément attachée à la rigueur scientifique et à un enseignement accessible, je combine mon expertise en droit et en linguistique pour accompagner la prochaine génération de juristes et de chercheurs dans le monde entier.',
      'DOCTORAL DEGREES': 'DIPLÔMES DOCTORAUX',
      'ACADEMIC PUBLICATIONS': 'PUBLICATIONS ACADÉMIQUES',
      'YEARS IN ACADEMIA': 'ANNÉES DANS LE MONDE ACADÉMIQUE',
      'AREAS OF SCHOLARSHIP': 'DOMAINES DE RECHERCHE',
      'View full profile on Google Scholar': 'Voir le profil complet sur Google Scholar',
      'International Public Law': 'Droit international public',
      'Doctrinal analysis of core principles of international law, state responsibility, and the development of international legal norms across multiple jurisdictions.': 'Analyse doctrinale des principes fondamentaux du droit international, de la responsabilité de l’État et du développement des normes juridiques internationales dans plusieurs juridictions.',
      'Human Rights': 'Droits humains',
      'European Convention on Human Rights, economic, social and cultural rights, right to life jurisprudence, and the intersection of human rights with technological change.': 'Convention européenne des droits de l’homme, droits économiques, sociaux et culturels, jurisprudence relative au droit à la vie et interaction entre droits humains et changement technologique.',
      'AI Regulation &amp; Governance': 'Réglementation et gouvernance de l’IA',
      'Legal frameworks for medical AI, tort liability, standard of care in the European Union, and broader questions of algorithmic accountability and human rights in the digital age.': 'Cadres juridiques de l’IA médicale, responsabilité civile, standard de diligence dans l’Union européenne et questions plus larges de responsabilité algorithmique et de droits humains à l’ère numérique.',
      'Multilingualism &amp; Minority Rights': 'Multilinguisme et droits des minorités',
      'International protection of regional and minority languages, language legislation in the Russian Federation and Europe, and the legal dimensions of linguistic diversity.': 'Protection internationale des langues régionales et minoritaires, législation linguistique en Fédération de Russie et en Europe, et dimensions juridiques de la diversité linguistique.',
      'UNIVERSITY TEACHING &amp; MENTORSHIP': 'ENSEIGNEMENT UNIVERSITAIRE ET MENTORAT',
      'I bring a distinctive combination of deep doctrinal expertise and practical pedagogical skill to my students.': 'J’apporte à mes étudiants une combinaison distinctive d’expertise doctrinale approfondie et de compétences pédagogiques pratiques.',
      'Institution': 'Institution',
      'Brasília University Centre (CEUB)': 'Centre universitaire de Brasília (CEUB)',
      'Courses Taught': 'Cours enseignés',
      'Global legal frameworks for Artificial Intelligence': 'Cadres juridiques mondiaux de l’intelligence artificielle',
      '2nd academic semester 2025/2026': '2e semestre académique 2025/2026',
      'Indigenous governance, sustainability, and cultural preservation: Comparative perspectives from Sápmi and South America': 'Gouvernance autochtone, durabilité et préservation culturelle : perspectives comparées du Sápmi et de l’Amérique du Sud',
      'Sami rights in the Nordic countries: Indigenous governance, sustainability, and cultural preservation': 'Droits samis dans les pays nordiques : gouvernance autochtone, durabilité et préservation culturelle',
      '1st academic semester 2025/2026': '1er semestre académique 2025/2026',
      'English for Lawyers': 'Anglais pour juristes',
      'Legal English': 'Anglais juridique',
      'SERVICES': 'SERVICES',
      'Training, Lessons &amp; Academic Support': 'Formations, cours et accompagnement académique',
      'Choose the path that matches your goals: intensive professional programmes, Russian law courses, language lessons, or one-to-one academic coaching.': 'Choisissez le parcours adapté à vos objectifs : programmes professionnels intensifs, cours de droit russe, cours de langues ou accompagnement académique individuel.',
      'COHORT PROGRAMMES': 'PROGRAMMES EN COHORTE',
      'Flagship live programmes including Russian Law for International Lawyers and Russian for Lawyers.': 'Programmes phares en direct, notamment Droit russe pour juristes internationaux et Russe pour juristes.',
      'View programmes': 'Voir les programmes',
      'RUSSIAN LAW': 'DROIT RUSSE',
      'Modular courses on Russian legal systems, constitutional law, civil and commercial law, contracts, and terminology.': 'Cours modulaires sur le système juridique russe, le droit constitutionnel, le droit civil et commercial, les contrats et la terminologie.',
      'Explore courses': 'Explorer les cours',
      'ENGLISH &amp; RUSSIAN': 'ANGLAIS ET RUSSE',
      'General Russian, Russian for Business, Russian for Lawyers, Legal English, Academic English, and professional communication.': 'Russe général, russe des affaires, russe pour juristes, anglais juridique, anglais académique et communication professionnelle.',
      'View lessons': 'Voir les cours',
      '1:1 MENTORSHIP': 'MENTORAT INDIVIDUEL',
      'Article mentorship, LL.B., LL.M. and Ph.D. applications, scholarship/grant applications, and proposal development.': 'Mentorat d’articles, candidatures LL.B., LL.M. et Ph.D., demandes de bourses/subventions et développement de projets.',
      'Request coaching': 'Demander un accompagnement',
      'SELECTED WORKS': 'TRAVAUX SÉLECTIONNÉS',
      'VIEW COMPLETE LIST ON GOOGLE SCHOLAR': 'VOIR LA LISTE COMPLÈTE SUR GOOGLE SCHOLAR',
      'SSRN • Co-authored with Athanasios Mihalakas and Bashar Malkawi': 'SSRN • Coécrit avec Athanasios Mihalakas et Bashar Malkawi',
      'Monograph • Mir Nauki Publishing': 'Monographie • Mir Nauki Publishing',
      'Protection of economic, social, and cultural rights in Europe in the 21st century': 'Protection des droits économiques, sociaux et culturels en Europe au XXIe siècle',
      'University of Seville • Doctoral Research': 'Université de Séville • Recherche doctorale',
      'Scholar →': 'Scholar →',
      'The language legislation of the Russian Federation: objectives and prospects of development': 'La législation linguistique de la Fédération de Russie : objectifs et perspectives de développement',
      'Monograph on the international legal protection of regional and minority languages': 'Monographie sur la protection juridique internationale des langues régionales et minoritaires',
      'View all publications &amp; citations': 'Voir toutes les publications et citations',
      'NEXT STEPS': 'PROCHAINES ÉTAPES',
      "Let's work": 'Travaillons',
      'together.': 'ensemble.',
      'EMAIL': 'E-MAIL',
      'Preferred method for formal inquiries': 'Méthode privilégiée pour les demandes formelles',
      'Please use the secure form below': 'Veuillez utiliser le formulaire sécurisé ci-dessous',
      'LOCATION': 'LOCALISATION',
      'Currently based in Brazil': 'Actuellement basée au Brésil',
      'Open to relocation worldwide': 'Ouverte à une relocalisation internationale',
      'ACADEMIC PROFILES': 'PROFILS ACADÉMIQUES',
      'CLIENT FEEDBACK': 'AVIS CLIENTS',
      'Completed a lesson or collaboration?': 'Vous avez terminé un cours ou une collaboration ?',
      'Leave feedback': 'Laisser un avis',
      'FULL NAME': 'NOM COMPLET',
      'EMAIL ADDRESS': 'ADRESSE E-MAIL',
      'INQUIRY TYPE': 'TYPE DE DEMANDE',
      'Select an option...': 'Sélectionnez une option...',
      'Free 15-Minute Consultation': 'Consultation gratuite de 15 minutes',
      'Academic English Lesson': 'Cours d’anglais académique',
      'Legal English Lesson': 'Cours d’anglais juridique',
      'Professional Language Lesson': 'Cours de langue professionnelle',
      'Language Lessons Inquiry': 'Demande concernant les cours de langues',
      'Research Collaboration': 'Collaboration de recherche',
      'Speaking / Guest Lecture Invitation': 'Invitation à intervenir / conférence invitée',
      'Verified Review / Testimonial': 'Avis vérifié / témoignage',
      'General Inquiry': 'Demande générale',
      'PREFERRED FORMAT': 'FORMAT PRÉFÉRÉ',
      'Online (Zoom / Teams)': 'En ligne (Zoom / Teams)',
      'In-person (by arrangement)': 'En présentiel (sur arrangement)',
      'Either is fine': 'Les deux conviennent',
      'MESSAGE': 'MESSAGE',
      'SEND MESSAGE': 'ENVOYER LE MESSAGE',
      'Messages are sent securely through the website. I typically respond within 48 hours.': 'Les messages sont envoyés de manière sécurisée via le site. Je réponds généralement sous 48 heures.',
      'Thank you. Your message has been sent.': 'Merci. Votre message a été envoyé.',
      'I will personally review your inquiry and respond within 48 hours.': 'J’examinerai personnellement votre demande et répondrai sous 48 heures.',
      'Send another message': 'Envoyer un autre message',
      'All rights reserved.': 'Tous droits réservés.',
      'Designed with care for academic excellence': 'Conçu avec soin pour l’excellence académique'
    }
  },
  es: {
    lang: 'es',
    dir: 'ltr',
    button: 'ES',
    locale: 'es_ES',
    title: 'Inglés jurídico e inglés académico • Dra. Iliana Valiullina',
    meta: 'Inglés jurídico e inglés académico con la Dra. Iliana Valiullina. Consulta gratuita de 15 minutos. Precios públicos en USD.',
    siteName: 'Dra. Iliana Valiullina',
    translations: {
      'Skip to content': 'Ir al contenido',
      'About': 'Perfil',
      'Research': 'Investigación',
      'Teaching': 'Docencia',
      'Services': 'Servicios',
      'Online Intensive Programmes': 'Programas intensivos en línea',
      'Online Courses in Russian Law': 'Cursos en línea de derecho ruso',
      'Language Lessons': 'Clases de idiomas',
      'Academic Coaching': 'Acompañamiento académico',
      'Publications': 'Publicaciones',
      'Contact': 'Contacto',
      'Get in touch': 'Contactar',
      'Explore Services': 'Ver servicios',
      'Research &amp; Expertise': 'Investigación y especialización',
      'Services Overview': 'Resumen de servicios',
      'University of Arizona • University of Seville': 'Universidad de Arizona • Universidad de Sevilla',
      'Dr. Iliana': 'Dra. Iliana',
      'Associate Professor of': 'Profesora asociada de',
      'International Law and Human Rights': 'derecho internacional y derechos humanos',
      'Bridging International Law, Human Rights, and Emerging Technologies': 'Conectando el derecho internacional, los derechos humanos y las tecnologías emergentes',
      'Book a Consultation': 'Reservar consulta',
      'International scholar • 3 doctoral-level qualifications': 'Académica internacional • 3 cualificaciones de nivel doctoral',
      'Online lessons available': 'Clases en línea disponibles',
      'Dr. Iliana Valiullina': 'Dra. Iliana Valiullina',
      'INTRODUCTION': 'INTRODUCCIÓN',
      'About Me': 'Sobre mí',
      'I am an international law scholar, Associate Professor, and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I hold': 'Soy académica de derecho internacional, profesora asociada e investigadora posdoctoral especializada en derecho internacional público, derechos humanos y regulación jurídica de tecnologías emergentes. Cuento con',
      'three doctoral-level qualifications': 'tres cualificaciones de nivel doctoral',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'Cuento con tres cualificaciones de nivel doctoral: el programa de doctorado en Derecho Internacional Público y Relaciones Internacionales de la Universidad de Sevilla (2023), en cotutela con la Universidad Sapienza de Roma, el programa de doctorado en Lingüística del Instituto de Lingüística de la Academia Rusa de Ciencias (2022), y un doctorado en Derecho Internacional y Europeo por la Universidad Estatal de Derecho de los Urales (2020), con el título de Candidata en Ciencias Jurídicas por la Universidad Federal de Kazán (2021).',
      'I bring over a decade of academic experience across Russia, Spain, the United States, and Brazil. My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'Aporto más de una década de experiencia académica en Rusia, España, Estados Unidos y Brasil. Mi investigación actual examina la IA médica, el estándar de diligencia y la seguridad del paciente en el derecho de responsabilidad civil de la Unión Europea. Soy autora de cuatro monografías y más de treinta y siete artículos académicos sobre derechos lingüísticos de las minorías, doctrina internacional de derechos humanos y legislación lingüística.',
      'Deeply committed to both rigorous scholarship and accessible teaching, I combine my expertise in law and linguistics to mentor the next generation of legal professionals and scholars worldwide.': 'Comprometida con la investigación rigurosa y una docencia accesible, combino mi experiencia en derecho y lingüística para orientar a la próxima generación de profesionales jurídicos y académicos en todo el mundo.',
      'DOCTORAL DEGREES': 'TÍTULOS DOCTORALES',
      'ACADEMIC PUBLICATIONS': 'PUBLICACIONES ACADÉMICAS',
      'YEARS IN ACADEMIA': 'AÑOS EN LA ACADEMIA',
      'AREAS OF SCHOLARSHIP': 'ÁREAS DE INVESTIGACIÓN',
      'View full profile on Google Scholar': 'Ver perfil completo en Google Scholar',
      'International Public Law': 'Derecho internacional público',
      'Doctrinal analysis of core principles of international law, state responsibility, and the development of international legal norms across multiple jurisdictions.': 'Análisis doctrinal de los principios fundamentales del derecho internacional, la responsabilidad del Estado y el desarrollo de normas jurídicas internacionales en varias jurisdicciones.',
      'Human Rights': 'Derechos humanos',
      'European Convention on Human Rights, economic, social and cultural rights, right to life jurisprudence, and the intersection of human rights with technological change.': 'Convenio Europeo de Derechos Humanos, derechos económicos, sociales y culturales, jurisprudencia sobre el derecho a la vida y la intersección entre derechos humanos y cambio tecnológico.',
      'AI Regulation &amp; Governance': 'Regulación y gobernanza de la IA',
      'Legal frameworks for medical AI, tort liability, standard of care in the European Union, and broader questions of algorithmic accountability and human rights in the digital age.': 'Marcos jurídicos para la IA médica, responsabilidad civil, estándar de diligencia en la Unión Europea y cuestiones más amplias de responsabilidad algorítmica y derechos humanos en la era digital.',
      'Multilingualism &amp; Minority Rights': 'Multilingüismo y derechos de las minorías',
      'International protection of regional and minority languages, language legislation in the Russian Federation and Europe, and the legal dimensions of linguistic diversity.': 'Protección internacional de lenguas regionales y minoritarias, legislación lingüística en la Federación Rusa y Europa, y dimensiones jurídicas de la diversidad lingüística.',
      'UNIVERSITY TEACHING &amp; MENTORSHIP': 'DOCENCIA UNIVERSITARIA Y MENTORÍA',
      'I bring a distinctive combination of deep doctrinal expertise and practical pedagogical skill to my students.': 'Aporto a mis estudiantes una combinación distintiva de profunda experiencia doctrinal y habilidad pedagógica práctica.',
      'Institution': 'Institución',
      'Brasília University Centre (CEUB)': 'Centro Universitario de Brasília (CEUB)',
      'Courses Taught': 'Cursos impartidos',
      'Global legal frameworks for Artificial Intelligence': 'Marcos jurídicos globales de la inteligencia artificial',
      '2nd academic semester 2025/2026': '2.º semestre académico 2025/2026',
      'Indigenous governance, sustainability, and cultural preservation: Comparative perspectives from Sápmi and South America': 'Gobernanza indígena, sostenibilidad y preservación cultural: perspectivas comparadas de Sápmi y Sudamérica',
      'Sami rights in the Nordic countries: Indigenous governance, sustainability, and cultural preservation': 'Derechos sami en los países nórdicos: gobernanza indígena, sostenibilidad y preservación cultural',
      '1st academic semester 2025/2026': '1.er semestre académico 2025/2026',
      'English for Lawyers': 'Inglés para juristas',
      'Legal English': 'Inglés jurídico',
      'SERVICES': 'SERVICIOS',
      'Training, Lessons &amp; Academic Support': 'Formación, clases y apoyo académico',
      'Choose the path that matches your goals: intensive professional programmes, Russian law courses, language lessons, or one-to-one academic coaching.': 'Elija el camino que se ajuste a sus objetivos: programas profesionales intensivos, cursos de derecho ruso, clases de idiomas o acompañamiento académico individual.',
      'COHORT PROGRAMMES': 'PROGRAMAS POR COHORTES',
      'Flagship live programmes including Russian Law for International Lawyers and Russian for Lawyers.': 'Programas principales en directo, incluidos Derecho ruso para juristas internacionales y Ruso para juristas.',
      'View programmes': 'Ver programas',
      'RUSSIAN LAW': 'DERECHO RUSO',
      'Modular courses on Russian legal systems, constitutional law, civil and commercial law, contracts, and terminology.': 'Cursos modulares sobre el sistema jurídico ruso, derecho constitucional, derecho civil y mercantil, contratos y terminología.',
      'Explore courses': 'Ver cursos',
      'ENGLISH &amp; RUSSIAN': 'INGLÉS Y RUSO',
      'General Russian, Russian for Business, Russian for Lawyers, Legal English, Academic English, and professional communication.': 'Ruso general, ruso para negocios, ruso para juristas, inglés jurídico, inglés académico y comunicación profesional.',
      'View lessons': 'Ver clases',
      '1:1 MENTORSHIP': 'MENTORÍA 1:1',
      'Article mentorship, LL.B., LL.M. and Ph.D. applications, scholarship/grant applications, and proposal development.': 'Mentoría de artículos, solicitudes de LL.B., LL.M. y Ph.D., becas/subvenciones y desarrollo de propuestas.',
      'Request coaching': 'Solicitar acompañamiento',
      'SELECTED WORKS': 'TRABAJOS SELECCIONADOS',
      'VIEW COMPLETE LIST ON GOOGLE SCHOLAR': 'VER LISTA COMPLETA EN GOOGLE SCHOLAR',
      'SSRN • Co-authored with Athanasios Mihalakas and Bashar Malkawi': 'SSRN • En coautoría con Athanasios Mihalakas y Bashar Malkawi',
      'Monograph • Mir Nauki Publishing': 'Monografía • Mir Nauki Publishing',
      'Protection of economic, social, and cultural rights in Europe in the 21st century': 'Protección de los derechos económicos, sociales y culturales en Europa en el siglo XXI',
      'University of Seville • Doctoral Research': 'Universidad de Sevilla • Investigación doctoral',
      'The language legislation of the Russian Federation: objectives and prospects of development': 'La legislación lingüística de la Federación Rusa: objetivos y perspectivas de desarrollo',
      'Monograph on the international legal protection of regional and minority languages': 'Monografía sobre la protección jurídica internacional de las lenguas regionales y minoritarias',
      'View all publications &amp; citations': 'Ver todas las publicaciones y citas',
      'NEXT STEPS': 'PRÓXIMOS PASOS',
      "Let's work": 'Trabajemos',
      'together.': 'juntos.',
      'EMAIL': 'CORREO',
      'Preferred method for formal inquiries': 'Método preferido para consultas formales',
      'Please use the secure form below': 'Utilice el formulario seguro de abajo',
      'LOCATION': 'UBICACIÓN',
      'Currently based in Brazil': 'Actualmente con base en Brasil',
      'Open to relocation worldwide': 'Disponible para reubicación internacional',
      'ACADEMIC PROFILES': 'PERFILES ACADÉMICOS',
      'CLIENT FEEDBACK': 'OPINIONES',
      'Completed a lesson or collaboration?': '¿Ha completado una clase o colaboración?',
      'Leave feedback': 'Dejar opinión',
      'FULL NAME': 'NOMBRE COMPLETO',
      'EMAIL ADDRESS': 'DIRECCIÓN DE CORREO',
      'INQUIRY TYPE': 'TIPO DE CONSULTA',
      'Select an option...': 'Seleccione una opción...',
      'Free 15-Minute Consultation': 'Consulta gratuita de 15 minutos',
      'Academic English Lesson': 'Clase de inglés académico',
      'Legal English Lesson': 'Clase de inglés jurídico',
      'Professional Language Lesson': 'Clase profesional de idioma',
      'Language Lessons Inquiry': 'Consulta sobre clases de idiomas',
      'Research Collaboration': 'Colaboración investigadora',
      'Speaking / Guest Lecture Invitation': 'Invitación a conferencia',
      'Verified Review / Testimonial': 'Opinión verificada / testimonio',
      'General Inquiry': 'Consulta general',
      'PREFERRED FORMAT': 'FORMATO PREFERIDO',
      'Online (Zoom / Teams)': 'En línea (Zoom / Teams)',
      'In-person (by arrangement)': 'Presencial (previo acuerdo)',
      'Either is fine': 'Cualquiera está bien',
      'MESSAGE': 'MENSAJE',
      'SEND MESSAGE': 'ENVIAR MENSAJE',
      'Messages are sent securely through the website. I typically respond within 48 hours.': 'Los mensajes se envían de forma segura a través del sitio web. Normalmente respondo en un plazo de 48 horas.',
      'Thank you. Your message has been sent.': 'Gracias. Su mensaje ha sido enviado.',
      'I will personally review your inquiry and respond within 48 hours.': 'Revisaré personalmente su consulta y responderé en un plazo de 48 horas.',
      'Send another message': 'Enviar otro mensaje',
      'All rights reserved.': 'Todos los derechos reservados.',
      'Designed with care for academic excellence': 'Diseñado con cuidado para la excelencia académica'
    }
  }
};

const shared = {
  ru: {
    lang: 'ru',
    dir: 'ltr',
    button: 'RU',
    locale: 'ru_RU',
    title: 'Юридический английский и академический английский • Д-р Иляна Валиуллина',
    meta: 'Юридический английский и академический английский с д-ром Иляной Валиуллиной. Бесплатная консультация 15 минут. Открытые цены в долларах США.',
    siteName: 'Д-р Иляна Валиуллина',
    translations: {
      'Skip to content': 'Перейти к содержанию',
      'Iliana Valiullina': 'Иляна Валиуллина',
      'About': 'Обо мне',
      'Research': 'Исследования',
      'Teaching': 'Преподавание',
      'Services': 'Услуги',
      'Online Intensive Programmes': 'Онлайн-интенсивы',
      'Online Courses in Russian Law': 'Онлайн-курсы по российскому праву',
      'Language Lessons': 'Языковые занятия',
      'Academic Coaching': 'Академическое сопровождение',
      'Publications': 'Публикации',
      'Contact': 'Контакты',
      'Get in touch': 'Связаться',
      'Explore Services': 'Посмотреть услуги',
      'Research &amp; Expertise': 'Исследования и экспертиза',
      'University of Arizona • University of Seville': 'Университет Аризоны • Севильский университет',
      'Dr. Iliana': 'Д-р Иляна',
      'Valiullina': 'Валиуллина',
      'Associate Professor of': 'Доцент в области',
      'International Law and Human Rights': 'международного права и прав человека',
      'Bridging International Law, Human Rights, and Emerging Technologies': 'Связываю международное право, права человека и новые технологии',
      'Book a Consultation': 'Записаться на консультацию',
      'International scholar • 3 doctoral-level qualifications': 'Международный исследователь • 3 квалификации докторского уровня',
      'Online lessons available': 'Доступны онлайн-занятия',
      'Dr. Iliana Valiullina': 'Д-р Иляна Валиуллина',
      'INTRODUCTION': 'ВВЕДЕНИЕ',
      'About Me': 'Обо мне',
      'I am an international law scholar, Associate Professor, and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I hold': 'Я исследователь международного права, доцент и постдокторант, специализирующийся на международном публичном праве, правах человека и правовом регулировании новых технологий. У меня есть',
      'three doctoral-level qualifications': 'три квалификации докторского уровня',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'У меня три квалификации докторского уровня: программа PhD по международному публичному праву и международным отношениям Севильского университета (2023), в совместном научном руководстве (cotutelle) с Римским университетом Сапиенца, программа PhD по лингвистике Института языкознания Российской академии наук (2022) и PhD по международному и европейскому праву Уральского государственного юридического университета (2020), со степенью кандидата юридических наук Казанского федерального университета (2021).',
      'I bring over a decade of academic experience across Russia, Spain, the United States, and Brazil. My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'У меня более десяти лет академического опыта в России, Испании, США и Бразилии. Мое текущее исследование посвящено медицинскому ИИ, стандарту должной осмотрительности и безопасности пациентов в деликтном праве Европейского союза. Я автор четырех монографий и более тридцати семи научных статей о языковых правах меньшинств, международной доктрине прав человека и языковом законодательстве.',
      'Deeply committed to both rigorous scholarship and accessible teaching, I combine my expertise in law and linguistics to mentor the next generation of legal professionals and scholars worldwide.': 'Я стремлюсь сочетать строгую научную работу с доступным преподаванием и объединяю экспертизу в праве и лингвистике, чтобы наставлять новое поколение юристов и исследователей по всему миру.',
      'DOCTORAL DEGREES': 'ДОКТОРСКИЕ СТЕПЕНИ',
      'ACADEMIC PUBLICATIONS': 'НАУЧНЫЕ ПУБЛИКАЦИИ',
      'YEARS IN ACADEMIA': 'ЛЕТ В АКАДЕМИЧЕСКОЙ СФЕРЕ',
      'AREAS OF SCHOLARSHIP': 'НАПРАВЛЕНИЯ ИССЛЕДОВАНИЙ',
      'View full profile on Google Scholar': 'Открыть полный профиль в Google Scholar',
      'International Public Law': 'Международное публичное право',
      'Doctrinal analysis of core principles of international law, state responsibility, and the development of international legal norms across multiple jurisdictions.': 'Доктринальный анализ основных принципов международного права, ответственности государства и развития международно-правовых норм в разных юрисдикциях.',
      'Human Rights': 'Права человека',
      'European Convention on Human Rights, economic, social and cultural rights, right to life jurisprudence, and the intersection of human rights with technological change.': 'Европейская конвенция о правах человека, экономические, социальные и культурные права, практика по праву на жизнь и пересечение прав человека с технологическими изменениями.',
      'AI Regulation &amp; Governance': 'Регулирование и управление ИИ',
      'Legal frameworks for medical AI, tort liability, standard of care in the European Union, and broader questions of algorithmic accountability and human rights in the digital age.': 'Правовые рамки медицинского ИИ, деликтная ответственность, стандарт должной осмотрительности в Европейском союзе и более широкие вопросы алгоритмической ответственности и прав человека в цифровую эпоху.',
      'Multilingualism &amp; Minority Rights': 'Многоязычие и права меньшинств',
      'International protection of regional and minority languages, language legislation in the Russian Federation and Europe, and the legal dimensions of linguistic diversity.': 'Международная защита региональных языков и языков меньшинств, языковое законодательство Российской Федерации и Европы, а также правовые аспекты языкового разнообразия.',
      'Teaching': 'Преподавание',
      'UNIVERSITY TEACHING &amp; MENTORSHIP': 'УНИВЕРСИТЕТСКОЕ ПРЕПОДАВАНИЕ И НАСТАВНИЧЕСТВО',
      'I bring a distinctive combination of deep doctrinal expertise and practical pedagogical skill to my students.': 'Я предлагаю студентам сочетание глубокой доктринальной экспертизы и практических педагогических навыков.',
      'Institution': 'Учреждение',
      'Brasília University Centre (CEUB)': 'Университетский центр Бразилиа (CEUB)',
      'Courses Taught': 'Преподаваемые курсы',
      'Global legal frameworks for Artificial Intelligence': 'Глобальные правовые рамки искусственного интеллекта',
      '2nd academic semester 2025/2026': '2-й академический семестр 2025/2026',
      'Indigenous governance, sustainability, and cultural preservation: Comparative perspectives from Sápmi and South America': 'Управление коренными народами, устойчивость и сохранение культуры: сравнительные перспективы Сапми и Южной Америки',
      'Sami rights in the Nordic countries: Indigenous governance, sustainability, and cultural preservation': 'Права саамов в странах Северной Европы: управление коренными народами, устойчивость и сохранение культуры',
      '1st academic semester 2025/2026': '1-й академический семестр 2025/2026',
      'English for Lawyers': 'Английский для юристов',
      'Legal English': 'Юридический английский',
      'SERVICES': 'УСЛУГИ',
      'Training, Lessons &amp; Academic Support': 'Обучение, занятия и академическая поддержка',
      'Choose the path that matches your goals: intensive professional programmes, Russian law courses, language lessons, or one-to-one academic coaching.': 'Выберите направление, соответствующее вашим целям: интенсивные профессиональные программы, курсы российского права, языковые занятия или индивидуальное академическое сопровождение.',
      'COHORT PROGRAMMES': 'ГРУППОВЫЕ ПРОГРАММЫ',
      'Flagship live programmes including Russian Law for International Lawyers and Russian for Lawyers.': 'Ключевые живые программы, включая «Российское право для международных юристов» и «Русский язык для юристов».',
      'View programmes': 'Посмотреть программы',
      'RUSSIAN LAW': 'РОССИЙСКОЕ ПРАВО',
      'Modular courses on Russian legal systems, constitutional law, civil and commercial law, contracts, and terminology.': 'Модульные курсы по российской правовой системе, конституционному праву, гражданскому и коммерческому праву, договорам и терминологии.',
      'Explore courses': 'Посмотреть курсы',
      'ENGLISH &amp; RUSSIAN': 'АНГЛИЙСКИЙ И РУССКИЙ',
      'General Russian, Russian for Business, Russian for Lawyers, Legal English, Academic English, and professional communication.': 'Общий русский, русский для бизнеса, русский для юристов, юридический английский, академический английский и профессиональная коммуникация.',
      'View lessons': 'Посмотреть занятия',
      '1:1 MENTORSHIP': 'ИНДИВИДУАЛЬНОЕ НАСТАВНИЧЕСТВО',
      'Article mentorship, LL.B., LL.M. and Ph.D. applications, scholarship/grant applications, and proposal development.': 'Наставничество по статьям, заявки на LL.B., LL.M. и Ph.D., заявки на стипендии/гранты и разработка исследовательских предложений.',
      'Request coaching': 'Запросить сопровождение',
      'SELECTED WORKS': 'ИЗБРАННЫЕ РАБОТЫ',
      'VIEW COMPLETE LIST ON GOOGLE SCHOLAR': 'ПОЛНЫЙ СПИСОК В GOOGLE SCHOLAR',
      'SSRN • Co-authored with Athanasios Mihalakas and Bashar Malkawi': 'SSRN • В соавторстве с Athanasios Mihalakas и Bashar Malkawi',
    'University of Seville • Doctoral Research': 'Севильский университет • Докторское исследование',
      'NEXT STEPS': 'СЛЕДУЮЩИЕ ШАГИ',
      "Let's work": 'Давайте работать',
      'together.': 'вместе.',
      'EMAIL': 'ЭЛ. ПОЧТА',
      'Preferred method for formal inquiries': 'Предпочтительный способ для официальных запросов',
      'Please use the secure form below': 'Используйте защищенную форму ниже',
      'LOCATION': 'МЕСТОПОЛОЖЕНИЕ',
      'Currently based in Brazil': 'Сейчас базируюсь в Бразилии',
      'Open to relocation worldwide': 'Открыта к переезду в любую страну',
      'ACADEMIC PROFILES': 'АКАДЕМИЧЕСКИЕ ПРОФИЛИ',
      'CLIENT FEEDBACK': 'ОТЗЫВЫ КЛИЕНТОВ',
      'Completed a lesson or collaboration?': 'Завершили занятие или сотрудничество?',
      'Leave feedback': 'Оставить отзыв',
      'FULL NAME': 'ПОЛНОЕ ИМЯ',
      'EMAIL ADDRESS': 'АДРЕС ЭЛ. ПОЧТЫ',
      'INQUIRY TYPE': 'ТИП ЗАПРОСА',
      'Select an option...': 'Выберите вариант...',
      'PREFERRED FORMAT': 'ПРЕДПОЧТИТЕЛЬНЫЙ ФОРМАТ',
      'Online (Zoom / Teams)': 'Онлайн (Zoom / Teams)',
      'In-person (by arrangement)': 'Очно (по договоренности)',
      'Either is fine': 'Подходит любой вариант',
      'MESSAGE': 'СООБЩЕНИЕ',
      'SEND MESSAGE': 'ОТПРАВИТЬ СООБЩЕНИЕ',
      'Messages are sent securely through the website. I typically respond within 48 hours.': 'Сообщения безопасно отправляются через сайт. Обычно я отвечаю в течение 48 часов.',
      'Thank you. Your message has been sent.': 'Спасибо. Ваше сообщение отправлено.',
      'I will personally review your inquiry and respond within 48 hours.': 'Я лично рассмотрю ваш запрос и отвечу в течение 48 часов.',
      'Send another message': 'Отправить еще одно сообщение',
      'All rights reserved.': 'Все права защищены.',
      'Designed with care for academic excellence': 'Создано с заботой об академическом качестве'
    }
  },
  zh: {
    lang: 'zh',
    dir: 'ltr',
    button: 'ZH',
    locale: 'zh_CN',
    title: '法律英语与学术英语 • Iliana Valiullina 博士',
    meta: 'Iliana Valiullina 博士提供法律英语与学术英语课程。可预约免费 15 分钟咨询。公开美元价格。',
    siteName: 'Iliana Valiullina 博士',
    translations: {
      'Skip to content': '跳至内容',
      'About': '简介',
      'Research': '研究',
      'Teaching': '教学',
      'Services': '服务',
      'Online Intensive Programmes': '在线强化项目',
      'Online Courses in Russian Law': '俄罗斯法在线课程',
      'Language Lessons': '语言课程',
      'Academic Coaching': '学术辅导',
      'Publications': '出版物',
      'Contact': '联系',
      'Get in touch': '联系我',
      'Explore Services': '查看服务',
      'Research &amp; Expertise': '研究与专长',
      'University of Arizona • University of Seville': '亚利桑那大学 • 塞维利亚大学',
      'Dr. Iliana': 'Iliana Valiullina',
      'Associate Professor of': '国际法与人权',
      'International Law and Human Rights': '副教授',
      'Bridging International Law, Human Rights, and Emerging Technologies': '连接国际法、人权与新兴技术',
      'Book a Consultation': '预约咨询',
      'International scholar • 3 doctoral-level qualifications': '国际学者 • 3项博士层级资历',
      'Online lessons available': '可预约在线课程',
      'Dr. Iliana Valiullina': 'Iliana Valiullina 博士',
      'INTRODUCTION': '简介',
      'About Me': '关于我',
      'I am an international law scholar, Associate Professor, and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I hold': '我是国际法学者、副教授和博士后研究员，专注于国际公法、人权以及新兴技术的法律规制。我拥有',
      'three doctoral-level qualifications': '三项博士层级资历',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': '我拥有三项博士层级资历：塞维利亚大学国际公法与国际关系博士项目（2023），与罗马萨皮恩扎大学联合培养，俄罗斯科学院语言学研究所语言学博士项目（2022），以及乌拉尔国立法律大学国际与欧洲法博士学位（2020），并附喀山联邦大学法学副博士学位（2021）。',
      'I bring over a decade of academic experience across Russia, Spain, the United States, and Brazil. My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': '我在俄罗斯、西班牙、美国和巴西拥有十余年的学术经验。目前的研究关注欧盟侵权法中的医疗人工智能、注意义务标准与患者安全。我已出版四部专著，并发表三十七篇以上关于少数群体语言权利、国际人权理论和语言立法的学术文章。',
      'Deeply committed to both rigorous scholarship and accessible teaching, I combine my expertise in law and linguistics to mentor the next generation of legal professionals and scholars worldwide.': '我重视严谨的学术研究，也重视易于理解的教学，并将法律与语言学专长结合起来，指导世界各地新一代法律专业人士和学者。',
      'DOCTORAL DEGREES': '博士层级资历',
      'ACADEMIC PUBLICATIONS': '学术出版物',
      'YEARS IN ACADEMIA': '学术经验年数',
      'AREAS OF SCHOLARSHIP': '研究领域',
      'View full profile on Google Scholar': '查看 Google Scholar 完整资料',
      'International Public Law': '国际公法',
      'Doctrinal analysis of core principles of international law, state responsibility, and the development of international legal norms across multiple jurisdictions.': '对国际法核心原则、国家责任以及多个法域中国际法律规范发展的教义学分析。',
      'Human Rights': '人权',
      'European Convention on Human Rights, economic, social and cultural rights, right to life jurisprudence, and the intersection of human rights with technological change.': '欧洲人权公约、经济社会文化权利、生命权判例，以及人权与技术变革之间的交汇。',
      'AI Regulation &amp; Governance': '人工智能监管与治理',
      'Legal frameworks for medical AI, tort liability, standard of care in the European Union, and broader questions of algorithmic accountability and human rights in the digital age.': '医疗人工智能法律框架、侵权责任、欧盟注意义务标准，以及数字时代算法问责与人权的更广泛问题。',
      'Multilingualism &amp; Minority Rights': '多语制与少数群体权利',
      'International protection of regional and minority languages, language legislation in the Russian Federation and Europe, and the legal dimensions of linguistic diversity.': '区域和少数群体语言的国际保护、俄罗斯联邦和欧洲的语言立法，以及语言多样性的法律维度。',
      'Teaching': '教学',
      'UNIVERSITY TEACHING &amp; MENTORSHIP': '大学教学与指导',
      'I bring a distinctive combination of deep doctrinal expertise and practical pedagogical skill to my students.': '我为学生提供深厚的法学教义知识与实用教学能力的独特结合。',
      'Institution': '机构',
      'Brasília University Centre (CEUB)': '巴西利亚大学中心（CEUB）',
      'Courses Taught': '教授课程',
      'Global legal frameworks for Artificial Intelligence': '人工智能的全球法律框架',
      '2nd academic semester 2025/2026': '2025/2026学年第二学期',
      'Indigenous governance, sustainability, and cultural preservation: Comparative perspectives from Sápmi and South America': '原住民治理、可持续性与文化保护：萨普米与南美的比较视角',
      'Sami rights in the Nordic countries: Indigenous governance, sustainability, and cultural preservation': '北欧国家的萨米人权利：原住民治理、可持续性与文化保护',
      '1st academic semester 2025/2026': '2025/2026学年第一学期',
      'English for Lawyers': '法律人英语',
      'Legal English': '法律英语',
      'SERVICES': '服务',
      'Training, Lessons &amp; Academic Support': '培训、课程与学术支持',
      'Choose the path that matches your goals: intensive professional programmes, Russian law courses, language lessons, or one-to-one academic coaching.': '根据您的目标选择合适路径：专业强化项目、俄罗斯法课程、语言课程或一对一学术辅导。',
      'COHORT PROGRAMMES': '小组项目',
      'Flagship live programmes including Russian Law for International Lawyers and Russian for Lawyers.': '旗舰直播项目，包括面向国际律师的俄罗斯法和面向律师的俄语。',
      'View programmes': '查看项目',
      'RUSSIAN LAW': '俄罗斯法',
      'Modular courses on Russian legal systems, constitutional law, civil and commercial law, contracts, and terminology.': '关于俄罗斯法律体系、宪法、民商法、合同和术语的模块化课程。',
      'Explore courses': '查看课程',
      'ENGLISH &amp; RUSSIAN': '英语与俄语',
      'General Russian, Russian for Business, Russian for Lawyers, Legal English, Academic English, and professional communication.': '通用俄语、商务俄语、律师俄语、法律英语、学术英语和专业沟通。',
      'View lessons': '查看课程',
      '1:1 MENTORSHIP': '一对一指导',
      'Article mentorship, LL.B., LL.M. and Ph.D. applications, scholarship/grant applications, and proposal development.': '论文指导，LL.B.、LL.M. 和 Ph.D. 申请，奖学金/资助申请，以及研究计划设计。',
      'Request coaching': '申请辅导',
      'SELECTED WORKS': '代表作品',
      'VIEW COMPLETE LIST ON GOOGLE SCHOLAR': '在 Google Scholar 查看完整列表',
      'SSRN • Co-authored with Athanasios Mihalakas and Bashar Malkawi': 'SSRN • 与 Athanasios Mihalakas 和 Bashar Malkawi 合著',
    'University of Seville • Doctoral Research': '塞维利亚大学 • 博士研究',
      'NEXT STEPS': '下一步',
      "Let's work": '让我们',
      'together.': '一起合作。',
      'EMAIL': '电子邮件',
      'Preferred method for formal inquiries': '正式咨询的首选方式',
      'Please use the secure form below': '请使用下方安全表单',
      'LOCATION': '所在地',
      'Currently based in Brazil': '目前在巴西',
      'Open to relocation worldwide': '可考虑全球范围内迁居',
      'ACADEMIC PROFILES': '学术资料',
      'CLIENT FEEDBACK': '客户反馈',
      'Completed a lesson or collaboration?': '已完成课程或合作？',
      'Leave feedback': '留下反馈',
      'FULL NAME': '全名',
      'EMAIL ADDRESS': '电子邮件地址',
      'INQUIRY TYPE': '咨询类型',
      'Select an option...': '请选择...',
      'PREFERRED FORMAT': '首选形式',
      'Online (Zoom / Teams)': '在线（Zoom / Teams）',
      'In-person (by arrangement)': '线下（另行安排）',
      'Either is fine': '两者皆可',
      'MESSAGE': '留言',
      'SEND MESSAGE': '发送留言',
      'Messages are sent securely through the website. I typically respond within 48 hours.': '信息将通过网站安全发送。我通常会在48小时内回复。',
      'Thank you. Your message has been sent.': '谢谢。您的信息已发送。',
      'I will personally review your inquiry and respond within 48 hours.': '我会亲自查看您的咨询，并在48小时内回复。',
      'Send another message': '再发送一条信息',
      'All rights reserved.': '保留所有权利。',
      'Designed with care for academic excellence': '为学术卓越精心设计'
    }
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    button: 'AR',
    locale: 'ar_AR',
    title: 'الإنجليزية القانونية والإنجليزية الأكاديمية • د. إليانا فاليولينا',
    meta: 'الإنجليزية القانونية والإنجليزية الأكاديمية مع د. إليانا فاليولينا. استشارة مجانية لمدة 15 دقيقة. أسعار معلنة بالدولار الأمريكي.',
    siteName: 'د. إليانا فاليولينا',
    translations: {
      'Skip to content': 'انتقل إلى المحتوى',
      'About': 'نبذة',
      'Research': 'البحث',
      'Teaching': 'التدريس',
      'Services': 'الخدمات',
      'Online Intensive Programmes': 'برامج مكثفة عبر الإنترنت',
      'Online Courses in Russian Law': 'دورات عبر الإنترنت في القانون الروسي',
      'Language Lessons': 'دروس اللغة',
      'Academic Coaching': 'إرشاد أكاديمي',
      'Publications': 'المنشورات',
      'Contact': 'التواصل',
      'Get in touch': 'تواصل معي',
      'Explore Services': 'استكشاف الخدمات',
      'Research &amp; Expertise': 'البحث والخبرة',
      'University of Arizona • University of Seville': 'جامعة أريزونا • جامعة إشبيلية',
      'Dr. Iliana': 'د. إليانا',
      'Valiullina': 'فاليولينا',
      'Associate Professor of': 'أستاذة مشاركة في',
      'International Law and Human Rights': 'القانون الدولي وحقوق الإنسان',
      'Bridging International Law, Human Rights, and Emerging Technologies': 'الربط بين القانون الدولي وحقوق الإنسان والتقنيات الناشئة',
      'Book a Consultation': 'احجز استشارة',
      'International scholar • 3 doctoral-level qualifications': 'باحثة دولية • 3 مؤهلات على مستوى الدكتوراه',
      'Online lessons available': 'دروس عبر الإنترنت متاحة',
      'Dr. Iliana Valiullina': 'د. إليانا فاليولينا',
      'INTRODUCTION': 'مقدمة',
      'About Me': 'نبذة عني',
      'I am an international law scholar, Associate Professor, and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I hold': 'أنا باحثة في القانون الدولي، وأستاذة مشاركة، وباحثة ما بعد الدكتوراه، متخصصة في القانون الدولي العام وحقوق الإنسان والتنظيم القانوني للتقنيات الناشئة. أحمل',
      'three doctoral-level qualifications': 'ثلاثة مؤهلات على مستوى الدكتوراه',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'أحمل ثلاثة مؤهلات على مستوى الدكتوراه: برنامج الدكتوراه في القانون الدولي العام والعلاقات الدولية في جامعة إشبيلية (2023)، بإشراف مشترك (cotutelle) مع جامعة سابينزا في روما، وبرنامج الدكتوراه في اللسانيات في معهد اللسانيات التابع للأكاديمية الروسية للعلوم (2022)، ودكتوراه في القانون الدولي والأوروبي من جامعة الأورال الحكومية للقانون (2020)، مع درجة المرشحة في العلوم القانونية من جامعة قازان الفدرالية (2021).',
      'I bring over a decade of academic experience across Russia, Spain, the United States, and Brazil. My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'لدي أكثر من عقد من الخبرة الأكاديمية في روسيا وإسبانيا والولايات المتحدة والبرازيل. يركز بحثي الحالي على الذكاء الاصطناعي الطبي ومعيار الرعاية وسلامة المرضى في قانون المسؤولية التقصيرية في الاتحاد الأوروبي. أنا مؤلفة أربع دراسات أحادية وأكثر من سبعة وثلاثين مقالاً علمياً حول حقوق لغات الأقليات، ونظرية حقوق الإنسان الدولية، والتشريعات اللغوية.',
      'Deeply committed to both rigorous scholarship and accessible teaching, I combine my expertise in law and linguistics to mentor the next generation of legal professionals and scholars worldwide.': 'ألتزم بالبحث العلمي الدقيق والتعليم المتاح، وأجمع بين خبرتي في القانون واللسانيات لإرشاد الجيل القادم من المهنيين القانونيين والباحثين حول العالم.',
      'DOCTORAL DEGREES': 'درجات دكتوراه',
      'ACADEMIC PUBLICATIONS': 'منشورات أكاديمية',
      'YEARS IN ACADEMIA': 'سنوات في المجال الأكاديمي',
      'AREAS OF SCHOLARSHIP': 'مجالات البحث',
      'View full profile on Google Scholar': 'عرض الملف الكامل على Google Scholar',
      'International Public Law': 'القانون الدولي العام',
      'Doctrinal analysis of core principles of international law, state responsibility, and the development of international legal norms across multiple jurisdictions.': 'تحليل فقهي للمبادئ الأساسية للقانون الدولي ومسؤولية الدولة وتطور القواعد القانونية الدولية عبر ولايات قضائية متعددة.',
      'Human Rights': 'حقوق الإنسان',
      'European Convention on Human Rights, economic, social and cultural rights, right to life jurisprudence, and the intersection of human rights with technological change.': 'الاتفاقية الأوروبية لحقوق الإنسان، والحقوق الاقتصادية والاجتماعية والثقافية، واجتهادات الحق في الحياة، وتقاطع حقوق الإنسان مع التغير التكنولوجي.',
      'AI Regulation &amp; Governance': 'تنظيم وحوكمة الذكاء الاصطناعي',
      'Legal frameworks for medical AI, tort liability, standard of care in the European Union, and broader questions of algorithmic accountability and human rights in the digital age.': 'الأطر القانونية للذكاء الاصطناعي الطبي، والمسؤولية التقصيرية، ومعيار الرعاية في الاتحاد الأوروبي، والأسئلة الأوسع حول مساءلة الخوارزميات وحقوق الإنسان في العصر الرقمي.',
      'Multilingualism &amp; Minority Rights': 'التعدد اللغوي وحقوق الأقليات',
      'International protection of regional and minority languages, language legislation in the Russian Federation and Europe, and the legal dimensions of linguistic diversity.': 'الحماية الدولية للغات الإقليمية ولغات الأقليات، والتشريعات اللغوية في الاتحاد الروسي وأوروبا، والأبعاد القانونية للتنوع اللغوي.',
      'Teaching': 'التدريس',
      'UNIVERSITY TEACHING &amp; MENTORSHIP': 'التدريس الجامعي والإرشاد',
      'I bring a distinctive combination of deep doctrinal expertise and practical pedagogical skill to my students.': 'أقدم لطلابي مزيجاً مميزاً من الخبرة الفقهية العميقة والمهارة التربوية العملية.',
      'Institution': 'المؤسسة',
      'Brasília University Centre (CEUB)': 'مركز جامعة برازيليا (CEUB)',
      'Courses Taught': 'المقررات التي دُرست',
      'Global legal frameworks for Artificial Intelligence': 'الأطر القانونية العالمية للذكاء الاصطناعي',
      '2nd academic semester 2025/2026': 'الفصل الأكاديمي الثاني 2025/2026',
      'Indigenous governance, sustainability, and cultural preservation: Comparative perspectives from Sápmi and South America': 'حوكمة الشعوب الأصلية والاستدامة والحفاظ الثقافي: منظورات مقارنة من سابمي وأمريكا الجنوبية',
      'Sami rights in the Nordic countries: Indigenous governance, sustainability, and cultural preservation': 'حقوق السامي في دول الشمال: حوكمة الشعوب الأصلية والاستدامة والحفاظ الثقافي',
      '1st academic semester 2025/2026': 'الفصل الأكاديمي الأول 2025/2026',
      'English for Lawyers': 'الإنجليزية للمحامين',
      'Legal English': 'الإنجليزية القانونية',
      'SERVICES': 'الخدمات',
      'Training, Lessons &amp; Academic Support': 'تدريب ودروس ودعم أكاديمي',
      'Choose the path that matches your goals: intensive professional programmes, Russian law courses, language lessons, or one-to-one academic coaching.': 'اختر المسار الذي يناسب أهدافك: برامج مهنية مكثفة، دورات في القانون الروسي، دروس لغة، أو إرشاد أكاديمي فردي.',
      'COHORT PROGRAMMES': 'برامج جماعية',
      'Flagship live programmes including Russian Law for International Lawyers and Russian for Lawyers.': 'برامج مباشرة رئيسية تشمل القانون الروسي للمحامين الدوليين والروسية للمحامين.',
      'View programmes': 'عرض البرامج',
      'RUSSIAN LAW': 'القانون الروسي',
      'Modular courses on Russian legal systems, constitutional law, civil and commercial law, contracts, and terminology.': 'دورات معيارية حول النظام القانوني الروسي، والقانون الدستوري، والقانون المدني والتجاري، والعقود، والمصطلحات.',
      'Explore courses': 'استكشاف الدورات',
      'ENGLISH &amp; RUSSIAN': 'الإنجليزية والروسية',
      'General Russian, Russian for Business, Russian for Lawyers, Legal English, Academic English, and professional communication.': 'الروسية العامة، الروسية للأعمال، الروسية للمحامين، الإنجليزية القانونية، الإنجليزية الأكاديمية، والتواصل المهني.',
      'View lessons': 'عرض الدروس',
      '1:1 MENTORSHIP': 'إرشاد فردي',
      'Article mentorship, LL.B., LL.M. and Ph.D. applications, scholarship/grant applications, and proposal development.': 'إرشاد المقالات، طلبات LL.B. وLL.M. وPh.D.، طلبات المنح، وتطوير المقترحات.',
      'Request coaching': 'طلب الإرشاد',
      'SELECTED WORKS': 'أعمال مختارة',
      'VIEW COMPLETE LIST ON GOOGLE SCHOLAR': 'عرض القائمة الكاملة على GOOGLE SCHOLAR',
      'SSRN • Co-authored with Athanasios Mihalakas and Bashar Malkawi': 'SSRN • بالاشتراك مع Athanasios Mihalakas و Bashar Malkawi',
    'University of Seville • Doctoral Research': 'جامعة إشبيلية • بحث دكتوراه',
      'NEXT STEPS': 'الخطوات التالية',
      "Let's work": 'لنعمل',
      'together.': 'معاً.',
      'EMAIL': 'البريد الإلكتروني',
      'Preferred method for formal inquiries': 'الطريقة المفضلة للاستفسارات الرسمية',
      'Please use the secure form below': 'يرجى استخدام النموذج الآمن أدناه',
      'LOCATION': 'الموقع',
      'Currently based in Brazil': 'حالياً في البرازيل',
      'Open to relocation worldwide': 'منفتحة على الانتقال عالمياً',
      'ACADEMIC PROFILES': 'الملفات الأكاديمية',
      'CLIENT FEEDBACK': 'آراء العملاء',
      'Completed a lesson or collaboration?': 'هل أكملت درساً أو تعاوناً؟',
      'Leave feedback': 'اترك رأياً',
      'FULL NAME': 'الاسم الكامل',
      'EMAIL ADDRESS': 'عنوان البريد الإلكتروني',
      'INQUIRY TYPE': 'نوع الاستفسار',
      'Select an option...': 'اختر خياراً...',
      'PREFERRED FORMAT': 'الصيغة المفضلة',
      'Online (Zoom / Teams)': 'عبر الإنترنت (Zoom / Teams)',
      'In-person (by arrangement)': 'حضورياً (بالاتفاق)',
      'Either is fine': 'أي منهما مناسب',
      'MESSAGE': 'الرسالة',
      'SEND MESSAGE': 'إرسال الرسالة',
      'Messages are sent securely through the website. I typically respond within 48 hours.': 'تُرسل الرسائل بأمان عبر الموقع. عادةً ما أرد خلال 48 ساعة.',
      'Thank you. Your message has been sent.': 'شكراً لك. تم إرسال رسالتك.',
      'I will personally review your inquiry and respond within 48 hours.': 'سأراجع استفسارك شخصياً وأرد خلال 48 ساعة.',
      'Send another message': 'إرسال رسالة أخرى',
      'All rights reserved.': 'جميع الحقوق محفوظة.',
      'Designed with care for academic excellence': 'صُمم بعناية من أجل التميز الأكاديمي'
    }
  }
};

Object.assign(languages, shared);

const leadCopy = {
  fr: {
    'Legal English &amp; Russian for Lawyers': 'Anglais juridique et russe pour juristes',
    'Academic English': 'Anglais académique',
    'Language lessons and academic support': 'Cours de langues et accompagnement académique',
    'Legal English, Academic English, and language lessons are the principal teaching offer. Academic coaching, intensive programmes, and Russian law courses are listed below.': 'L’anglais juridique, l’anglais académique et les cours de langues constituent l’offre d’enseignement principale. L’accompagnement académique, les programmes intensifs et les cours de droit russe sont indiqués ci-dessous.',
    'Legal English, Academic English, professional language, General Russian, and Russian for Lawyers. Public USD prices.': 'Anglais juridique, anglais académique, langue professionnelle, russe général et russe pour juristes. Tarifs publics en USD.',
    'Language lessons': 'Cours de langues',
    'Programmes': 'Programmes',
    'Courses': 'Cours',
    'Coaching': 'Accompagnement',
    'Book a free 15-minute consultation': 'Réserver une consultation gratuite de 15 minutes',
    'Book a free 15-minute consult': 'Consultation gratuite de 15 min',
    'More pages': 'Autres pages',
    'Public lesson prices': 'Tarifs publics des cours',
    'Russian for Lawyers · $120/60min': 'Russe pour juristes · 120 $/60 min',
    'Legal English $75/60min': 'Anglais juridique 75 $/60 min',
    'Academic English $85': 'Anglais académique 85 $',
    'Professional language $80': 'Langue professionnelle 80 $',
    'Russian for Business $90': 'Russe des affaires 90 $',
    'General Russian $60': 'Russe général 60 $',
    'Book on Cal.com': 'Réserver sur Cal.com',
    'Legal English · Russian for Lawyers': 'Anglais juridique · Russe pour juristes',
    'Legal English and': 'Anglais juridique et',
    'Russian for Lawyers': 'Russe pour juristes',
    'One-to-one lessons for lawyers, researchers, and professionals who need precise legal language.': 'Cours individuels pour juristes, chercheurs et professionnels qui ont besoin d’une langue juridique précise.',
    'Taught by Dr. Iliana Valiullina, international law scholar and language teacher.': 'Enseignée par Dr Iliana Valiullina, universitaire en droit international et professeure de langues.',
    'Research, publications, and university teaching are on the ': 'La recherche, les publications et l’enseignement universitaire figurent dans le ',
    'academic profile': 'profil académique',
    'Academic': 'Profil',
    'Full academic profile': 'Profil académique complet',
    'PUBLIC PRICES': 'TARIFS PUBLICS',
    'Legal English is $75 per 60-minute lesson. Academic English is $85. Professional language is $80. Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian). General Russian is $60. Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.': 'L’anglais juridique est à 75 $ la leçon de 60 minutes. L’anglais académique est à 85 $. La langue professionnelle est à 80 $. Le russe des affaires est à 90 $ (russe professionnel pour les clients, les entreprises et les négociations). Le russe pour juristes est à 120 $ (russe juridique). Le russe général est à 60 $. Les leçons individuelles de 60 minutes figurent sur la page des cours de langues, et une consultation gratuite de 15 minutes est disponible.',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies.': 'Je suis universitaire en droit international et professeure de langues, spécialisée en droit international public, droits humains et réglementation juridique des technologies émergentes.',
    'I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026).': 'J’ai récemment achevé un poste de professeure associée au Centre universitaire de Brasília (CEUB) (juin 2025–juin 2026).',
    'Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'Depuis mai 2026, je suis chargée d’enseignement en droit (Lecturer in Law) à temps partiel et en ligne via UNICAF (Chypre) : j’enseigne le droit pénal international (UNICAF en partenariat avec l’University of East London) et la justice des mineurs (Youth Justice) en premier cycle (Université de Zambie).',
    'I also hold an LL.M. in General Law from the University of Arizona James E. Rogers College of Law (2024 to 2025), a Postgraduate Diploma in Law (with Commendation) from Leeds Beckett University (2022 to 2025), a Master\'s degree in law, UN Program \'International human rights protection\' (First Class Honours), from Ural State Law University (2015 to 2017), and a Bachelor\'s degree in law (First Class Honours) from Ural State Law University (2011 to 2014).': 'Je possède également un LL.M. en droit général du James E. Rogers College of Law de l’Université de l’Arizona (2024 à 2025), un Postgraduate Diploma in Law (mention Commendation) de l’Université Leeds Beckett (2022 à 2025), un master en droit, programme des Nations unies « International human rights protection » (First Class Honours), de l’Université d’État de droit de l’Oural (2015 à 2017), et une licence en droit (First Class Honours) de l’Université d’État de droit de l’Oural (2011 à 2014).',
    'Postdoctoral Fellow in AI and International Law, University of Catania (October 2024 to October 2025).': 'Chercheuse postdoctorale en intelligence artificielle et droit international, Université de Catane (octobre 2024 à octobre 2025).',
    'Research Assistant, Institute for Philosophical Studies, Europe (IPSE), Belgium (June to September 2024).': 'Assistante de recherche, Institute for Philosophical Studies, Europe (IPSE), Belgique (juin à septembre 2024).',
    'I also translate between Russian and English, and hold a qualification as an English translator in professional communications from Ural State Law University (2017).': 'Je traduis aussi entre le russe et l’anglais, et je détiens une qualification de traductrice d’anglais en communication professionnelle de l’Université d’État de droit de l’Oural (2017).',
    'I have taught English privately, in paid one-to-one lessons, for more than five years. I studied for degrees taught in English and hold a TOEFL certificate.': 'J’enseigne l’anglais en cours particuliers payants depuis plus de cinq ans. J’ai suivi des diplômes dispensés en anglais et je détiens un certificat TOEFL.',
    'I work in English, Russian, Spanish and Portuguese, and also speak Bashkir, Tatar and Italian, with conversational Arabic.': 'Je travaille en anglais, en russe, en espagnol et en portugais, et je parle aussi le bachkir, le tatar et l’italien, avec un arabe conversationnel.',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'Je possède trois qualifications de niveau doctoral : le programme de doctorat en droit international public et relations internationales de l’Université de Séville (2023), en cotutelle avec l’Université Sapienza de Rome, le programme de doctorat en linguistique de l’Institut de linguistique de l’Académie des sciences de Russie (2022), et un doctorat en droit international et européen de l’Université d’État de droit de l’Oural (2020), avec le titre de candidate des sciences juridiques de l’Université fédérale de Kazan (2021).',
    'My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'Mes recherches actuelles portent sur l’IA médicale, le standard de diligence et la sécurité des patients dans le droit de la responsabilité civile de l’Union européenne. Je suis l’auteure de quatre monographies et de plus de trente-sept articles scientifiques sur les droits linguistiques des minorités, la doctrine internationale des droits humains et la législation linguistique.',
    'Legal English students': 'Étudiants en anglais juridique',
    'What students say': 'Ce que disent les étudiants',
    'It was a very positive experience. I especially liked reviewing grammar in a legal context and applying it to practical situations.': 'Ce fut une expérience très positive. J’ai particulièrement aimé revoir la grammaire dans un contexte juridique et l’appliquer à des situations pratiques.',
    'I highly recommend this course to professionals seeking to strengthen their Legal English and enhance their communication skills in an international legal environment.': 'Je recommande vivement ce cours aux professionnels qui souhaitent renforcer leur anglais juridique et améliorer leurs compétences de communication dans un environnement juridique international.',
    'This course is highly stimulating for improving one\'s knowledge of legal English.': 'Ce cours est très stimulant pour approfondir sa connaissance de l’anglais juridique.',
    'I am an international law scholar and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Je suis universitaire en droit international et chercheuse postdoctorale spécialisée en droit international public, droits humains et réglementation juridique des technologies émergentes. J’ai récemment achevé un poste de professeure associée au Centre universitaire de Brasília (CEUB) (juin 2025–juin 2026). Je possède',
    'In the 2025/26 academic year I taught the following courses at Brasília University Centre (CEUB).': 'Durant l’année académique 2025/26, j’ai enseigné les cours suivants au Centre universitaire de Brasília (CEUB).',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies. Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia). I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Je suis universitaire en droit international et professeure de langues, spécialisée en droit international public, droits humains et réglementation juridique des technologies émergentes. Depuis mai 2026, je suis chargée d’enseignement en droit (Lecturer in Law) à temps partiel et en ligne via UNICAF (Chypre) : j’enseigne le droit pénal international (UNICAF en partenariat avec l’University of East London) et la justice des mineurs (Youth Justice) en premier cycle (Université de Zambie). J’ai récemment achevé un poste de professeure associée au Centre universitaire de Brasília (CEUB) (juin 2025–juin 2026). Je possède',
    'Since May 2026 I have taught online, part-time, via UNICAF (Cyprus): International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'Depuis mai 2026, j’enseigne en ligne, à temps partiel, via UNICAF (Chypre) : le droit pénal international (UNICAF en partenariat avec l’University of East London) et la justice des mineurs (Youth Justice) en premier cycle (Université de Zambie).',
    'Speaking / Guest Lecture': 'Intervention / conférence invitée',
    'Academic Profile • Dr. Iliana Valiullina': 'Profil académique • Dr Iliana Valiullina',
    'Language': 'Langue',
    'ACADEMIC PROFILE': 'PROFIL ACADÉMIQUE',
    'LESSONS &amp; PROGRAMMES': 'COURS ET PROGRAMMES',
    'Legal language, courses, and academic support': 'Langue juridique, cours et accompagnement académique',
    'Legal English and Russian for Lawyers are the principal teaching offer. Language lessons, intensive programmes, Russian law courses, and academic coaching are listed below.': 'L’anglais juridique et le russe pour juristes constituent l’offre d’enseignement principale. Les cours de langues, programmes intensifs, cours de droit russe et l’accompagnement académique sont indiqués ci-dessous.',
    'Legal English, Russian for Lawyers, Academic English, professional language, and General Russian. Public USD prices.': 'Anglais juridique, russe pour juristes, anglais académique, langue professionnelle et russe général. Tarifs publics en USD.',
    'View lessons and prices': 'Voir les cours et les tarifs'
  },
  es: {
    'Legal English &amp; Russian for Lawyers': 'Inglés jurídico y ruso para juristas',
    'Academic English': 'Inglés académico',
    'Language lessons and academic support': 'Clases de idiomas y apoyo académico',
    'Legal English, Academic English, and language lessons are the principal teaching offer. Academic coaching, intensive programmes, and Russian law courses are listed below.': 'El inglés jurídico, el inglés académico y las clases de idiomas constituyen la oferta principal de enseñanza. El acompañamiento académico, los programas intensivos y los cursos de derecho ruso se indican a continuación.',
    'Legal English, Academic English, professional language, General Russian, and Russian for Lawyers. Public USD prices.': 'Inglés jurídico, inglés académico, lengua profesional, ruso general y ruso para juristas. Precios públicos en USD.',
    'Language lessons': 'Clases de idiomas',
    'Programmes': 'Programas',
    'Courses': 'Cursos',
    'Coaching': 'Acompañamiento',
    'Book a free 15-minute consultation': 'Reservar una consulta gratuita de 15 minutos',
    'Book a free 15-minute consult': 'Consulta gratuita de 15 min',
    'More pages': 'Más páginas',
    'Public lesson prices': 'Precios públicos de las clases',
    'Russian for Lawyers · $120/60min': 'Ruso para juristas · 120 $/60 min',
    'Legal English $75/60min': 'Inglés jurídico 75 $/60 min',
    'Academic English $85': 'Inglés académico 85 $',
    'Professional language $80': 'Lengua profesional 80 $',
    'Russian for Business $90': 'Ruso para negocios 90 $',
    'General Russian $60': 'Ruso general 60 $',
    'Book on Cal.com': 'Reservar en Cal.com',
    'Legal English · Russian for Lawyers': 'Inglés jurídico · Ruso para juristas',
    'Legal English and': 'Inglés jurídico y',
    'Russian for Lawyers': 'Ruso para juristas',
    'One-to-one lessons for lawyers, researchers, and professionals who need precise legal language.': 'Clases individuales para juristas, investigadores y profesionales que necesitan un lenguaje jurídico preciso.',
    'Taught by Dr. Iliana Valiullina, international law scholar and language teacher.': 'Impartidas por la Dra. Iliana Valiullina, académica de derecho internacional y profesora de idiomas.',
    'Research, publications, and university teaching are on the ': 'La investigación, las publicaciones y la docencia universitaria están en el ',
    'academic profile': 'perfil académico',
    'Academic': 'Perfil',
    'Full academic profile': 'Perfil académico completo',
    'PUBLIC PRICES': 'PRECIOS PÚBLICOS',
    'Legal English is $75 per 60-minute lesson. Academic English is $85. Professional language is $80. Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian). General Russian is $60. Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.': 'El inglés jurídico cuesta 75 $ por clase de 60 minutos. El inglés académico cuesta 85 $. La lengua profesional cuesta 80 $. El ruso para negocios cuesta 90 $ (ruso profesional para clientes, empresas y negociaciones). El ruso para juristas cuesta 120 $ (ruso jurídico). El ruso general cuesta 60 $. Las clases individuales de 60 minutos aparecen en la página de clases de idiomas, y hay una consulta gratuita de 15 minutos.',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies.': 'Soy académica de derecho internacional y profesora de idiomas, especializada en derecho internacional público, derechos humanos y regulación jurídica de tecnologías emergentes.',
    'I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026).': 'Recientemente concluí un nombramiento como profesora asociada en el Centro Universitario de Brasília (CEUB) (junio de 2025–junio de 2026).',
    'Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'Desde mayo de 2026 soy profesora de Derecho (Lecturer in Law) a tiempo parcial y en línea a través de UNICAF (Chipre), donde imparto Derecho Penal Internacional (UNICAF en colaboración con la University of East London) y Justicia Juvenil (Youth Justice) de grado (Universidad de Zambia).',
    'I also hold an LL.M. in General Law from the University of Arizona James E. Rogers College of Law (2024 to 2025), a Postgraduate Diploma in Law (with Commendation) from Leeds Beckett University (2022 to 2025), a Master\'s degree in law, UN Program \'International human rights protection\' (First Class Honours), from Ural State Law University (2015 to 2017), and a Bachelor\'s degree in law (First Class Honours) from Ural State Law University (2011 to 2014).': 'También cuento con un LL.M. en Derecho general por el James E. Rogers College of Law de la Universidad de Arizona (2024 a 2025), un Postgraduate Diploma in Law (con mención Commendation) por la Universidad Leeds Beckett (2022 a 2025), un máster en Derecho, programa de la ONU «International human rights protection» (First Class Honours), por la Universidad Estatal de Derecho de los Urales (2015 a 2017), y un grado en Derecho (First Class Honours) por la Universidad Estatal de Derecho de los Urales (2011 a 2014).',
    'Postdoctoral Fellow in AI and International Law, University of Catania (October 2024 to October 2025).': 'Investigadora posdoctoral en IA y derecho internacional, Universidad de Catania (octubre de 2024 a octubre de 2025).',
    'Research Assistant, Institute for Philosophical Studies, Europe (IPSE), Belgium (June to September 2024).': 'Asistente de investigación, Institute for Philosophical Studies, Europe (IPSE), Bélgica (junio a septiembre de 2024).',
    'I also translate between Russian and English, and hold a qualification as an English translator in professional communications from Ural State Law University (2017).': 'También traduzco entre el ruso y el inglés, y tengo una cualificación de traductora de inglés en comunicación profesional por la Universidad Estatal de Derecho de los Urales (2017).',
    'I have taught English privately, in paid one-to-one lessons, for more than five years. I studied for degrees taught in English and hold a TOEFL certificate.': 'He enseñado inglés de forma particular, en clases individuales de pago, durante más de cinco años. Estudié titulaciones impartidas en inglés y tengo un certificado TOEFL.',
    'I work in English, Russian, Spanish and Portuguese, and also speak Bashkir, Tatar and Italian, with conversational Arabic.': 'Trabajo en inglés, ruso, español y portugués, y también hablo baskir, tártaro e italiano, con árabe conversacional.',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'Cuento con tres cualificaciones de nivel doctoral: el programa de doctorado en Derecho Internacional Público y Relaciones Internacionales de la Universidad de Sevilla (2023), en cotutela con la Universidad Sapienza de Roma, el programa de doctorado en Lingüística del Instituto de Lingüística de la Academia Rusa de Ciencias (2022), y un doctorado en Derecho Internacional y Europeo por la Universidad Estatal de Derecho de los Urales (2020), con el título de Candidata en Ciencias Jurídicas por la Universidad Federal de Kazán (2021).',
    'My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'Mi investigación actual examina la IA médica, el estándar de diligencia y la seguridad del paciente en el derecho de responsabilidad civil de la Unión Europea. Soy autora de cuatro monografías y más de treinta y siete artículos académicos sobre derechos lingüísticos de las minorías, doctrina internacional de derechos humanos y legislación lingüística.',
    'Legal English students': 'Estudiantes de inglés jurídico',
    'What students say': 'Lo que dicen los estudiantes',
    'It was a very positive experience. I especially liked reviewing grammar in a legal context and applying it to practical situations.': 'Fue una experiencia muy positiva. Me gustó especialmente repasar la gramática en un contexto jurídico y aplicarla a situaciones prácticas.',
    'I highly recommend this course to professionals seeking to strengthen their Legal English and enhance their communication skills in an international legal environment.': 'Recomiendo mucho este curso a los profesionales que quieren reforzar su inglés jurídico y mejorar su comunicación en un entorno jurídico internacional.',
    'This course is highly stimulating for improving one\'s knowledge of legal English.': 'Este curso es muy estimulante para mejorar el conocimiento del inglés jurídico.',
    'I am an international law scholar and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Soy académica de derecho internacional e investigadora posdoctoral especializada en derecho internacional público, derechos humanos y regulación jurídica de tecnologías emergentes. Recientemente concluí un nombramiento como profesora asociada en el Centro Universitario de Brasília (CEUB) (junio de 2025–junio de 2026). Cuento con',
    'In the 2025/26 academic year I taught the following courses at Brasília University Centre (CEUB).': 'En el año académico 2025/26 impartí los siguientes cursos en el Centro Universitario de Brasília (CEUB).',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies. Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia). I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Soy académica de derecho internacional y profesora de idiomas, especializada en derecho internacional público, derechos humanos y regulación jurídica de tecnologías emergentes. Desde mayo de 2026 soy profesora de Derecho (Lecturer in Law) a tiempo parcial y en línea a través de UNICAF (Chipre), donde imparto Derecho Penal Internacional (UNICAF en colaboración con la University of East London) y Justicia Juvenil (Youth Justice) de grado (Universidad de Zambia). Recientemente concluí un nombramiento como profesora asociada en el Centro Universitario de Brasília (CEUB) (junio de 2025–junio de 2026). Cuento con',
    'Since May 2026 I have taught online, part-time, via UNICAF (Cyprus): International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'Desde mayo de 2026 imparto docencia en línea, a tiempo parcial, a través de UNICAF (Chipre): Derecho Penal Internacional (UNICAF en colaboración con la University of East London) y Justicia Juvenil (Youth Justice) de grado (Universidad de Zambia).',
    'Speaking / Guest Lecture': 'Conferencia / clase invitada',
    'Academic Profile • Dr. Iliana Valiullina': 'Perfil académico • Dra. Iliana Valiullina',
    'ACADEMIC PROFILE': 'PERFIL ACADÉMICO',
    'LESSONS &amp; PROGRAMMES': 'CLASES Y PROGRAMAS',
    'Legal language, courses, and academic support': 'Lenguaje jurídico, cursos y apoyo académico',
    'Legal English and Russian for Lawyers are the principal teaching offer. Language lessons, intensive programmes, Russian law courses, and academic coaching are listed below.': 'El inglés jurídico y el ruso para juristas constituyen la oferta principal de enseñanza. Las clases de idiomas, los programas intensivos, los cursos de derecho ruso y el acompañamiento académico se indican a continuación.',
    'Legal English, Russian for Lawyers, Academic English, professional language, and General Russian. Public USD prices.': 'Inglés jurídico, ruso para juristas, inglés académico, lengua profesional y ruso general. Precios públicos en USD.',
    'View lessons and prices': 'Ver clases y precios',
    'Language': 'Idioma'
  },
  ru: {
    'Legal English &amp; Russian for Lawyers': 'Юридический английский и русский для юристов',
    'Academic English': 'Академический английский',
    'Language lessons and academic support': 'Языковые занятия и академическая поддержка',
    'Legal English, Academic English, and language lessons are the principal teaching offer. Academic coaching, intensive programmes, and Russian law courses are listed below.': 'Юридический английский, академический английский и языковые занятия — основное направление преподавания. Академическое сопровождение, интенсивы и курсы по российскому праву указаны ниже.',
    'Legal English, Academic English, professional language, General Russian, and Russian for Lawyers. Public USD prices.': 'Юридический английский, академический английский, профессиональный язык, общий русский и русский для юристов. Открытые цены в долларах США.',
    'Language lessons': 'Языковые занятия',
    'Programmes': 'Интенсивы',
    'Courses': 'Курсы',
    'Coaching': 'Сопровождение',
    'Book a free 15-minute consultation': 'Записаться на бесплатную консультацию 15 минут',
    'Book a free 15-minute consult': 'Бесплатная консультация 15 мин',
    'More pages': 'Другие страницы',
    'Public lesson prices': 'Открытые цены на занятия',
    'Russian for Lawyers · $120/60min': 'Русский для юристов · 120 $/60 мин',
    'Legal English $75/60min': 'Юридический английский 75 $/60 мин',
    'Academic English $85': 'Академический английский 85 $',
    'Professional language $80': 'Профессиональный язык 80 $',
    'Russian for Business $90': 'Русский для бизнеса 90 $',
    'General Russian $60': 'Общий русский 60 $',
    'Book on Cal.com': 'Записаться на Cal.com',
    'Legal English · Russian for Lawyers': 'Юридический английский · Русский для юристов',
    'Legal English and': 'Юридический английский и',
    'Russian for Lawyers': 'Русский для юристов',
    'One-to-one lessons for lawyers, researchers, and professionals who need precise legal language.': 'Индивидуальные занятия для юристов, исследователей и специалистов, которым нужен точный юридический язык.',
    'Taught by Dr. Iliana Valiullina, international law scholar and language teacher.': 'Преподает д-р Иляна Валиуллина, исследователь международного права и преподаватель языков.',
    'Research, publications, and university teaching are on the ': 'Исследования, публикации и университетское преподавание — в ',
    'academic profile': 'академическом профиле',
    'Academic': 'Профиль',
    'Full academic profile': 'Полный академический профиль',
    'PUBLIC PRICES': 'ОТКРЫТЫЕ ЦЕНЫ',
    'Legal English is $75 per 60-minute lesson. Academic English is $85. Professional language is $80. Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian). General Russian is $60. Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.': 'Юридический английский — 75 $ за занятие 60 минут. Академический английский — 85 $. Профессиональный язык — 80 $. Русский для бизнеса — 90 $ (профессиональный русский для клиентов, компаний и переговоров). Русский для юристов — 120 $ (юридический русский). Общий русский — 60 $. Отдельные занятия по 60 минут указаны на странице языковых занятий, и доступна бесплатная консультация на 15 минут.',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies.': 'Я исследователь международного права и преподаватель языков, специализирующийся на международном публичном праве, правах человека и правовом регулировании новых технологий.',
    'I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026).': 'Недавно я завершила работу в должности доцента в Университетском центре Бразилиа (CEUB) (июнь 2025–июнь 2026).',
    'Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'С мая 2026 года я работаю преподавателем права (Lecturer in Law) на условиях частичной занятости в онлайн-формате через UNICAF (Кипр): преподаю международное уголовное право (UNICAF в партнерстве с Университетом Восточного Лондона) и курс бакалавриата «Ювенальная юстиция» (Youth Justice) для Университета Замбии.',
    'I also hold an LL.M. in General Law from the University of Arizona James E. Rogers College of Law (2024 to 2025), a Postgraduate Diploma in Law (with Commendation) from Leeds Beckett University (2022 to 2025), a Master\'s degree in law, UN Program \'International human rights protection\' (First Class Honours), from Ural State Law University (2015 to 2017), and a Bachelor\'s degree in law (First Class Honours) from Ural State Law University (2011 to 2014).': 'Также у меня есть LL.M. in General Law юридического колледжа имени Джеймса Э. Роджерса Университета Аризоны (с 2024 по 2025 год), Postgraduate Diploma in Law (with Commendation) Университета Лидс Беккет (с 2022 по 2025 год), степень магистра права по программе ООН «International human rights protection» (First Class Honours) Уральского государственного юридического университета (с 2015 по 2017 год) и степень бакалавра права (First Class Honours) Уральского государственного юридического университета (с 2011 по 2014 год).',
    'Postdoctoral Fellow in AI and International Law, University of Catania (October 2024 to October 2025).': 'Постдокторант по искусственному интеллекту и международному праву, Университет Катании (с октября 2024 года по октябрь 2025 года).',
    'Research Assistant, Institute for Philosophical Studies, Europe (IPSE), Belgium (June to September 2024).': 'Научный ассистент, Institute for Philosophical Studies, Europe (IPSE), Бельгия (с июня по сентябрь 2024 года).',
    'I also translate between Russian and English, and hold a qualification as an English translator in professional communications from Ural State Law University (2017).': 'Я также перевожу между русским и английским и имею квалификацию переводчика английского языка в сфере профессиональной коммуникации Уральского государственного юридического университета (2017).',
    'I have taught English privately, in paid one-to-one lessons, for more than five years. I studied for degrees taught in English and hold a TOEFL certificate.': 'Я преподаю английский частным образом, на платных индивидуальных занятиях, более пяти лет. Я училась на программах на английском языке и имею сертификат TOEFL.',
    'I work in English, Russian, Spanish and Portuguese, and also speak Bashkir, Tatar and Italian, with conversational Arabic.': 'Я работаю на английском, русском, испанском и португальском, а также говорю на башкирском, татарском и итальянском, с разговорным арабским.',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'У меня три квалификации докторского уровня: программа PhD по международному публичному праву и международным отношениям Севильского университета (2023), в совместном научном руководстве (cotutelle) с Римским университетом Сапиенца, программа PhD по лингвистике Института языкознания Российской академии наук (2022) и PhD по международному и европейскому праву Уральского государственного юридического университета (2020), со степенью кандидата юридических наук Казанского федерального университета (2021).',
    'My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'Мое текущее исследование посвящено медицинскому ИИ, стандарту должной осмотрительности и безопасности пациентов в деликтном праве Европейского союза. Я автор четырех монографий и более тридцати семи научных статей о языковых правах меньшинств, международной доктрине прав человека и языковом законодательстве.',
    'Legal English students': 'Студенты юридического английского',
    'What students say': 'Что говорят студенты',
    'It was a very positive experience. I especially liked reviewing grammar in a legal context and applying it to practical situations.': 'Это был очень позитивный опыт. Особенно понравилось повторение грамматики в юридическом контексте и ее применение на практике.',
    'I highly recommend this course to professionals seeking to strengthen their Legal English and enhance their communication skills in an international legal environment.': 'Очень рекомендую этот курс специалистам, которые хотят укрепить юридический английский и улучшить коммуникацию в международной юридической среде.',
    'This course is highly stimulating for improving one\'s knowledge of legal English.': 'Этот курс очень полезен для углубления знания юридического английского.',
    'I am an international law scholar and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Я исследователь международного права и постдокторант, специализирующийся на международном публичном праве, правах человека и правовом регулировании новых технологий. Недавно я завершила работу в должности доцента в Университетском центре Бразилиа (CEUB) (июнь 2025–июнь 2026). У меня есть',
    'In the 2025/26 academic year I taught the following courses at Brasília University Centre (CEUB).': 'В 2025/26 учебном году я преподавала следующие курсы в Университетском центре Бразилиа (CEUB).',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies. Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia). I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'Я исследователь международного права и преподаватель языков, специализирующийся на международном публичном праве, правах человека и правовом регулировании новых технологий. С мая 2026 года я работаю преподавателем права (Lecturer in Law) на условиях частичной занятости в онлайн-формате через UNICAF (Кипр): преподаю международное уголовное право (UNICAF в партнерстве с Университетом Восточного Лондона) и курс бакалавриата «Ювенальная юстиция» (Youth Justice) для Университета Замбии. Недавно я завершила работу в должности доцента в Университетском центре Бразилиа (CEUB) (июнь 2025–июнь 2026). У меня есть',
    'Since May 2026 I have taught online, part-time, via UNICAF (Cyprus): International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'С мая 2026 года я преподаю онлайн на условиях частичной занятости через UNICAF (Кипр): международное уголовное право (UNICAF в партнерстве с Университетом Восточного Лондона) и курс бакалавриата «Ювенальная юстиция» (Youth Justice) для Университета Замбии.',
    'Speaking / Guest Lecture': 'Выступление / приглашенная лекция',
    'Academic Profile • Dr. Iliana Valiullina': 'Академический профиль • Д-р Иляна Валиуллина',
    'ACADEMIC PROFILE': 'АКАДЕМИЧЕСКИЙ ПРОФИЛЬ',
    'LESSONS &amp; PROGRAMMES': 'ЗАНЯТИЯ И ПРОГРАММЫ',
    'Legal language, courses, and academic support': 'Юридический язык, курсы и академическая поддержка',
    'Legal English and Russian for Lawyers are the principal teaching offer. Language lessons, intensive programmes, Russian law courses, and academic coaching are listed below.': 'Юридический английский и русский для юристов — основное направление преподавания. Языковые занятия, интенсивы, курсы по российскому праву и академическое сопровождение указаны ниже.',
    'Legal English, Russian for Lawyers, Academic English, professional language, and General Russian. Public USD prices.': 'Юридический английский, русский для юристов, академический английский, профессиональный язык и общий русский. Открытые цены в долларах США.',
    'View lessons and prices': 'Смотреть занятия и цены',
    'Language': 'Язык'
  },
  zh: {
    'Legal English &amp; Russian for Lawyers': '法律英语与律师俄语',
    'Academic English': '学术英语',
    'Language lessons and academic support': '语言课程与学术支持',
    'Legal English, Academic English, and language lessons are the principal teaching offer. Academic coaching, intensive programmes, and Russian law courses are listed below.': '法律英语、学术英语与语言课程是主要教学内容。学术辅导、强化项目与俄罗斯法课程见下列说明。',
    'Legal English, Academic English, professional language, General Russian, and Russian for Lawyers. Public USD prices.': '法律英语、学术英语、专业语言、通用俄语与律师俄语。公开美元价格。',
    'Language lessons': '语言课程',
    'Programmes': '项目',
    'Courses': '课程',
    'Coaching': '辅导',
    'Book a free 15-minute consultation': '预约免费 15 分钟咨询',
    'Book a free 15-minute consult': '预约免费 15 分钟咨询',
    'More pages': '更多页面',
    'Public lesson prices': '公开课程价格',
    'Russian for Lawyers · $120/60min': '律师俄语 · 120 美元/60分钟',
    'Legal English $75/60min': '法律英语 75 美元/60分钟',
    'Academic English $85': '学术英语 85 美元',
    'Professional language $80': '专业语言 80 美元',
    'Russian for Business $90': '商务俄语 90 美元',
    'General Russian $60': '通用俄语 60 美元',
    'Book on Cal.com': '在 Cal.com 预约',
    'Legal English · Russian for Lawyers': '法律英语 · 律师俄语',
    'Legal English and': '法律英语与',
    'Russian for Lawyers': '律师俄语',
    'One-to-one lessons for lawyers, researchers, and professionals who need precise legal language.': '面向律师、研究人员和专业人士的一对一课程，注重准确的法律语言。',
    'Taught by Dr. Iliana Valiullina, international law scholar and language teacher.': '由国际法学者兼语言教师 Iliana Valiullina 博士授课。',
    'Research, publications, and university teaching are on the ': '研究、出版物与大学教学见',
    'academic profile': '学术简介',
    'Academic': '学术',
    'Full academic profile': '完整学术简介',
    'PUBLIC PRICES': '公开价格',
    'Legal English is $75 per 60-minute lesson. Academic English is $85. Professional language is $80. Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian). General Russian is $60. Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.': '法律英语为每节 60 分钟 75 美元。学术英语为 85 美元。专业语言为 80 美元。商务俄语为 90 美元（面向客户、公司与谈判的专业俄语）。律师俄语为 120 美元（法律俄语）。通用俄语为 60 美元。60 分钟单节课见语言课程页面，并可预约免费 15 分钟咨询。',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies.': '我是国际法学者和语言教师，专注于国际公法、人权以及新兴技术的法律规制。',
    'I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026).': '我最近结束了在巴西利亚大学中心（CEUB）的副教授任期（2025年6月至2026年6月）。',
    'Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': '自2026年5月起，我通过 UNICAF（塞浦路斯）担任兼职在线法学讲师（Lecturer in Law），讲授国际刑法（UNICAF 与东伦敦大学合作）以及赞比亚大学本科课程“少年司法”（Youth Justice）。',
    'I also hold an LL.M. in General Law from the University of Arizona James E. Rogers College of Law (2024 to 2025), a Postgraduate Diploma in Law (with Commendation) from Leeds Beckett University (2022 to 2025), a Master\'s degree in law, UN Program \'International human rights protection\' (First Class Honours), from Ural State Law University (2015 to 2017), and a Bachelor\'s degree in law (First Class Honours) from Ural State Law University (2011 to 2014).': '我还拥有亚利桑那大学詹姆斯·E·罗杰斯法学院普通法法学硕士（LL.M. in General Law，2024年至2025年）、利兹贝克特大学法律研究生文凭（Postgraduate Diploma in Law，with Commendation，2022年至2025年）、乌拉尔国立法律大学法学硕士（联合国项目「International human rights protection」，First Class Honours，2015年至2017年），以及乌拉尔国立法律大学法学学士（First Class Honours，2011年至2014年）。',
    'Postdoctoral Fellow in AI and International Law, University of Catania (October 2024 to October 2025).': '卡塔尼亚大学人工智能与国际法博士后研究员（2024年10月至2025年10月）。',
    'Research Assistant, Institute for Philosophical Studies, Europe (IPSE), Belgium (June to September 2024).': '研究助理，Institute for Philosophical Studies, Europe (IPSE)，比利时（2024年6月至9月）。',
    'I also translate between Russian and English, and hold a qualification as an English translator in professional communications from Ural State Law University (2017).': '我也能在俄语和英语之间翻译，并持有乌拉尔国立法律大学职业传播英语译员资格（2017）。',
    'I have taught English privately, in paid one-to-one lessons, for more than five years. I studied for degrees taught in English and hold a TOEFL certificate.': '我从事付费一对一私人英语教学已超过五年。我攻读的学位以英语授课，并持有托福（TOEFL）证书。',
    'I work in English, Russian, Spanish and Portuguese, and also speak Bashkir, Tatar and Italian, with conversational Arabic.': '我以英语、俄语、西班牙语和葡萄牙语工作，也会说巴什基尔语、鞑靼语和意大利语，并具备会话水平的阿拉伯语。',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': '我拥有三项博士层级资历：塞维利亚大学国际公法与国际关系博士项目（2023），与罗马萨皮恩扎大学联合培养，俄罗斯科学院语言学研究所语言学博士项目（2022），以及乌拉尔国立法律大学国际与欧洲法博士学位（2020），并附喀山联邦大学法学副博士学位（2021）。',
    'My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': '目前的研究关注欧盟侵权法中的医疗人工智能、注意义务标准与患者安全。我已出版四部专著，并发表三十七篇以上关于少数群体语言权利、国际人权理论和语言立法的学术文章。',
    'Legal English students': '法律英语学员',
    'What students say': '学员怎么说',
    'It was a very positive experience. I especially liked reviewing grammar in a legal context and applying it to practical situations.': '这是一次非常好的体验。我特别喜欢在法律语境中复习语法，并把它用到实际情境中。',
    'I highly recommend this course to professionals seeking to strengthen their Legal English and enhance their communication skills in an international legal environment.': '我非常推荐这门课程给希望加强法律英语、提升国际法律环境中沟通能力的专业人士。',
    'This course is highly stimulating for improving one\'s knowledge of legal English.': '这门课程对提高法律英语知识很有帮助。',
    'I am an international law scholar and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': '我是国际法学者和博士后研究员，专注于国际公法、人权以及新兴技术的法律规制。我最近结束了在巴西利亚大学中心（CEUB）的副教授任期（2025年6月至2026年6月）。我拥有',
    'In the 2025/26 academic year I taught the following courses at Brasília University Centre (CEUB).': '在 2025/26 学年，我在巴西利亚大学中心（CEUB）教授了以下课程。',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies. Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia). I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': '我是国际法学者和语言教师，专注于国际公法、人权以及新兴技术的法律规制。自2026年5月起，我通过 UNICAF（塞浦路斯）担任兼职在线法学讲师（Lecturer in Law），讲授国际刑法（UNICAF 与东伦敦大学合作）以及赞比亚大学本科课程“少年司法”（Youth Justice）。我最近结束了在巴西利亚大学中心（CEUB）的副教授任期（2025年6月至2026年6月）。我拥有',
    'Since May 2026 I have taught online, part-time, via UNICAF (Cyprus): International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': '自2026年5月起，我通过 UNICAF（塞浦路斯）兼职在线授课：国际刑法（UNICAF 与东伦敦大学合作）以及赞比亚大学本科课程“少年司法”（Youth Justice）。',
    'Speaking / Guest Lecture': '演讲 / 客座讲座',
    'Academic Profile • Dr. Iliana Valiullina': '学术简介 • Iliana Valiullina 博士',
    'ACADEMIC PROFILE': '学术简介',
    'LESSONS &amp; PROGRAMMES': '课程与项目',
    'Legal language, courses, and academic support': '法律语言、课程与学术支持',
    'Legal English and Russian for Lawyers are the principal teaching offer. Language lessons, intensive programmes, Russian law courses, and academic coaching are listed below.': '法律英语与律师俄语是主要教学内容。语言课程、强化项目、俄罗斯法课程与学术辅导见下列说明。',
    'Legal English, Russian for Lawyers, Academic English, professional language, and General Russian. Public USD prices.': '法律英语、律师俄语、学术英语、专业语言与通用俄语。公开美元价格。',
    'View lessons and prices': '查看课程与价格',
    'Language': '语言'
  },
  ar: {
    'Legal English &amp; Russian for Lawyers': 'الإنجليزية القانونية والروسية للمحامين',
    'Academic English': 'الإنجليزية الأكاديمية',
    'Language lessons and academic support': 'دروس اللغة والدعم الأكاديمي',
    'Legal English, Academic English, and language lessons are the principal teaching offer. Academic coaching, intensive programmes, and Russian law courses are listed below.': 'الإنجليزية القانونية والإنجليزية الأكاديمية ودروس اللغة هي العرض التدريسي الرئيسي. الإرشاد الأكاديمي والبرامج المكثفة ودورات القانون الروسي مذكورة أدناه.',
    'Legal English, Academic English, professional language, General Russian, and Russian for Lawyers. Public USD prices.': 'الإنجليزية القانونية، الإنجليزية الأكاديمية، اللغة المهنية، الروسية العامة، والروسية للمحامين. أسعار معلنة بالدولار الأمريكي.',
    'Language lessons': 'دروس اللغة',
    'Programmes': 'البرامج',
    'Courses': 'الدورات',
    'Coaching': 'الإرشاد',
    'Book a free 15-minute consultation': 'احجز استشارة مجانية لمدة 15 دقيقة',
    'Book a free 15-minute consult': 'احجز استشارة مجانية 15 دقيقة',
    'More pages': 'المزيد من الصفحات',
    'Public lesson prices': 'أسعار الدروس المعلنة',
    'Russian for Lawyers · $120/60min': 'الروسية للمحامين · 120 $/60 دقيقة',
    'Legal English $75/60min': 'الإنجليزية القانونية 75 $/60 دقيقة',
    'Academic English $85': 'الإنجليزية الأكاديمية 85 $',
    'Professional language $80': 'اللغة المهنية 80 $',
    'Russian for Business $90': 'الروسية للأعمال 90 $',
    'General Russian $60': 'الروسية العامة 60 $',
    'Book on Cal.com': 'احجز على Cal.com',
    'Legal English · Russian for Lawyers': 'الإنجليزية القانونية · الروسية للمحامين',
    'Legal English and': 'الإنجليزية القانونية و',
    'Russian for Lawyers': 'الروسية للمحامين',
    'One-to-one lessons for lawyers, researchers, and professionals who need precise legal language.': 'دروس فردية للمحامين والباحثين والمهنيين الذين يحتاجون إلى لغة قانونية دقيقة.',
    'Taught by Dr. Iliana Valiullina, international law scholar and language teacher.': 'تُدرّسها د. إليانا فاليولينا، باحثة في القانون الدولي ومعلّمة لغات.',
    'Research, publications, and university teaching are on the ': 'البحث والمنشورات والتدريس الجامعي موجودة في ',
    'academic profile': 'الملف الأكاديمي',
    'Academic': 'أكاديمي',
    'Full academic profile': 'الملف الأكاديمي الكامل',
    'PUBLIC PRICES': 'أسعار معلنة',
    'Legal English is $75 per 60-minute lesson. Academic English is $85. Professional language is $80. Russian for Business is $90 (professional Russian for clients, companies, and negotiations). Russian for Lawyers is $120 (legal Russian). General Russian is $60. Single 60-minute lessons are listed on the language lessons page, and a free 15-minute consultation is available.': 'الإنجليزية القانونية بسعر 75 دولاراً للدرس الواحد (60 دقيقة). الإنجليزية الأكاديمية 85 دولاراً. اللغة المهنية 80 دولاراً. الروسية للأعمال 90 دولاراً (روسية مهنية للعملاء والشركات والمفاوضات). الروسية للمحامين 120 دولاراً (روسية قانونية). الروسية العامة 60 دولاراً. الدروس الفردية لمدة 60 دقيقة على صفحة دروس اللغة، وتتوفر استشارة مجانية لمدة 15 دقيقة.',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies.': 'أنا باحثة في القانون الدولي ومعلّمة لغات، متخصصة في القانون الدولي العام وحقوق الإنسان والتنظيم القانوني للتقنيات الناشئة.',
    'I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026).': 'أنهيت مؤخراً تعييناً كأستاذة مشاركة في مركز جامعة برازيليا (CEUB) (يونيو 2025–يونيو 2026).',
    'Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'منذ مايو 2026 أعمل محاضرةً في القانون (Lecturer in Law) بدوام جزئي عبر الإنترنت من خلال UNICAF (قبرص)، حيث أدرّس القانون الجنائي الدولي (UNICAF بالشراكة مع جامعة شرق لندن) ومقرر قضاء الأحداث (Youth Justice) لمرحلة البكالوريوس (جامعة زامبيا).',
    'I also hold an LL.M. in General Law from the University of Arizona James E. Rogers College of Law (2024 to 2025), a Postgraduate Diploma in Law (with Commendation) from Leeds Beckett University (2022 to 2025), a Master\'s degree in law, UN Program \'International human rights protection\' (First Class Honours), from Ural State Law University (2015 to 2017), and a Bachelor\'s degree in law (First Class Honours) from Ural State Law University (2011 to 2014).': 'أحمل أيضاً LL.M. في القانون العام من كلية الحقوق جيمس إي. روجرز بجامعة أريزونا (2024 إلى 2025)، ودبلوم دراسات عليا في القانون (Postgraduate Diploma in Law، مع مرتبة Commendation) من جامعة ليدز بيكيت (2022 إلى 2025)، ودرجة ماجستير في القانون، برنامج الأمم المتحدة «International human rights protection» (First Class Honours)، من جامعة الأورال الحكومية للقانون (2015 إلى 2017)، ودرجة بكالوريوس في القانون (First Class Honours) من جامعة الأورال الحكومية للقانون (2011 إلى 2014).',
    'Postdoctoral Fellow in AI and International Law, University of Catania (October 2024 to October 2025).': 'زميلة ما بعد الدكتوراه في الذكاء الاصطناعي والقانون الدولي، جامعة كاتانيا (أكتوبر 2024 إلى أكتوبر 2025).',
    'Research Assistant, Institute for Philosophical Studies, Europe (IPSE), Belgium (June to September 2024).': 'مساعدة بحث، Institute for Philosophical Studies, Europe (IPSE)، بلجيكا (يونيو إلى سبتمبر 2024).',
    'I also translate between Russian and English, and hold a qualification as an English translator in professional communications from Ural State Law University (2017).': 'أترجم أيضاً بين الروسية والإنجليزية، وأحمل مؤهلاً كمترجمة للإنجليزية في الاتصالات المهنية من جامعة الأورال الحكومية للقانون (2017).',
    'I have taught English privately, in paid one-to-one lessons, for more than five years. I studied for degrees taught in English and hold a TOEFL certificate.': 'درّست الإنجليزية بشكل خاص، في دروس فردية مدفوعة، لأكثر من خمس سنوات. درست في برامج تُدرَّس بالإنجليزية وأحمل شهادة TOEFL.',
    'I work in English, Russian, Spanish and Portuguese, and also speak Bashkir, Tatar and Italian, with conversational Arabic.': 'أعمل بالإنجليزية والروسية والإسبانية والبرتغالية، وأتحدث أيضاً البشكيرية والتترية والإيطالية، مع عربية للمحادثة.',
    'I hold three doctoral-level qualifications: the PhD Program in International Public Law and International Relations at the University of Seville (2023), in cotutelle with Sapienza University of Rome, the PhD Program in Linguistics at the Institute of Linguistics of the Russian Academy of Sciences (2022), and a PhD in International and European Law from Ural State Law University (2020), with the Candidate of Legal Science from Kazan Federal University (2021).': 'أحمل ثلاثة مؤهلات على مستوى الدكتوراه: برنامج الدكتوراه في القانون الدولي العام والعلاقات الدولية في جامعة إشبيلية (2023)، بإشراف مشترك (cotutelle) مع جامعة سابينزا في روما، وبرنامج الدكتوراه في اللسانيات في معهد اللسانيات التابع للأكاديمية الروسية للعلوم (2022)، ودكتوراه في القانون الدولي والأوروبي من جامعة الأورال الحكومية للقانون (2020)، مع درجة المرشحة في العلوم القانونية من جامعة قازان الفدرالية (2021).',
    'My current research examines medical AI, the standard of care, and patient safety in European Union tort law. I am the author of four monographs and more than thirty-seven scholarly articles on minority language rights, international human rights doctrine, and language legislation.': 'يركز بحثي الحالي على الذكاء الاصطناعي الطبي ومعيار الرعاية وسلامة المرضى في قانون المسؤولية التقصيرية في الاتحاد الأوروبي. أنا مؤلفة أربع دراسات أحادية وأكثر من سبعة وثلاثين مقالاً علمياً حول حقوق لغات الأقليات، ونظرية حقوق الإنسان الدولية، والتشريعات اللغوية.',
    'Legal English students': 'طلاب الإنجليزية القانونية',
    'What students say': 'ماذا يقول الطلاب',
    'It was a very positive experience. I especially liked reviewing grammar in a legal context and applying it to practical situations.': 'كانت تجربة إيجابية جداً. أعجبني بشكل خاص مراجعة القواعد في سياق قانوني وتطبيقها على مواقف عملية.',
    'I highly recommend this course to professionals seeking to strengthen their Legal English and enhance their communication skills in an international legal environment.': 'أوصي بشدة بهذه الدورة للمهنيين الذين يسعون إلى تعزيز الإنجليزية القانونية وتحسين مهارات التواصل في بيئة قانونية دولية.',
    'This course is highly stimulating for improving one\'s knowledge of legal English.': 'هذه الدورة محفزة جداً لتحسين المعرفة بالإنجليزية القانونية.',
    'I am an international law scholar and postdoctoral research fellow specializing in international public law, human rights, and the legal regulation of emerging technologies. I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'أنا باحثة في القانون الدولي وباحثة ما بعد الدكتوراه، متخصصة في القانون الدولي العام وحقوق الإنسان والتنظيم القانوني للتقنيات الناشئة. أنهيت مؤخراً تعييناً كأستاذة مشاركة في مركز جامعة برازيليا (CEUB) (يونيو 2025–يونيو 2026). أحمل',
    'In the 2025/26 academic year I taught the following courses at Brasília University Centre (CEUB).': 'في السنة الأكاديمية 2025/26 درّست المقررات التالية في مركز جامعة برازيليا (CEUB).',
    'I am an international law scholar and language teacher specializing in international public law, human rights, and the legal regulation of emerging technologies. Since May 2026 I have been a part-time online Lecturer in Law via UNICAF (Cyprus), teaching International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia). I recently completed an appointment as Associate Professor at Brasília University Centre (CEUB) (June 2025–June 2026). I hold': 'أنا باحثة في القانون الدولي ومعلّمة لغات، متخصصة في القانون الدولي العام وحقوق الإنسان والتنظيم القانوني للتقنيات الناشئة. منذ مايو 2026 أعمل محاضرةً في القانون (Lecturer in Law) بدوام جزئي عبر الإنترنت من خلال UNICAF (قبرص)، حيث أدرّس القانون الجنائي الدولي (UNICAF بالشراكة مع جامعة شرق لندن) ومقرر قضاء الأحداث (Youth Justice) لمرحلة البكالوريوس (جامعة زامبيا). أنهيت مؤخراً تعييناً كأستاذة مشاركة في مركز جامعة برازيليا (CEUB) (يونيو 2025–يونيو 2026). أحمل',
    'Since May 2026 I have taught online, part-time, via UNICAF (Cyprus): International Criminal Law (UNICAF in partnership with the University of East London) and undergraduate Youth Justice (University of Zambia).': 'منذ مايو 2026 أدرّس عبر الإنترنت بدوام جزئي من خلال UNICAF (قبرص): القانون الجنائي الدولي (UNICAF بالشراكة مع جامعة شرق لندن) ومقرر قضاء الأحداث (Youth Justice) لمرحلة البكالوريوس (جامعة زامبيا).',
    'Speaking / Guest Lecture': 'محاضرة / درس ضيف',
    'Academic Profile • Dr. Iliana Valiullina': 'الملف الأكاديمي • د. إليانا فاليولينا',
    'ACADEMIC PROFILE': 'الملف الأكاديمي',
    'LESSONS &amp; PROGRAMMES': 'الدروس والبرامج',
    'Legal language, courses, and academic support': 'اللغة القانونية والدورات والدعم الأكاديمي',
    'Legal English and Russian for Lawyers are the principal teaching offer. Language lessons, intensive programmes, Russian law courses, and academic coaching are listed below.': 'الإنجليزية القانونية والروسية للمحامين هما العرض التدريسي الرئيسي. دروس اللغة والبرامج المكثفة ودورات القانون الروسي والإرشاد الأكاديمي مذكورة أدناه.',
    'Legal English, Russian for Lawyers, Academic English, professional language, and General Russian. Public USD prices.': 'الإنجليزية القانونية، الروسية للمحامين، الإنجليزية الأكاديمية، اللغة المهنية، والروسية العامة. أسعار معلنة بالدولار الأمريكي.',
    'View lessons and prices': 'عرض الدروس والأسعار',
    'Language': 'اللغة'
  }
};

const runtimeTranslations = {
  fr: {
    'Sending...': 'Envoi...',
    'Thank you. Your message has been received.': 'Merci. Votre message a bien été reçu.',
    'Switch to dark mode': 'Passer au mode sombre',
    'Switch to light mode': 'Passer au mode clair',
    'Choose website language': 'Choisir la langue du site',
    'Website inquiry': 'Demande depuis le site',
    'Website visitor': 'Visiteur du site',
    'Form provider rejected the submission.': 'Le service de formulaire a refusé l’envoi.',
    'I would like to leave a verified review. I booked or worked with you for: \\n\\nWhat I found most useful was: \\n\\nI am happy for this feedback to be published with my name / initials: ': 'Je souhaite laisser un avis vérifié. J’ai réservé ou travaillé avec vous pour : \\n\\nCe que j’ai trouvé le plus utile : \\n\\nJ’accepte que cet avis soit publié avec mon nom / mes initiales : '
  },
  es: {
    'Sending...': 'Enviando...',
    'Thank you. Your message has been received.': 'Gracias. Su mensaje ha sido recibido.',
    'Switch to dark mode': 'Cambiar a modo oscuro',
    'Switch to light mode': 'Cambiar a modo claro',
    'Choose website language': 'Elegir idioma del sitio',
    'Website inquiry': 'Consulta desde el sitio web',
    'Website visitor': 'Visitante del sitio web',
    'Form provider rejected the submission.': 'El proveedor del formulario rechazó el envío.',
    'I would like to leave a verified review. I booked or worked with you for: \\n\\nWhat I found most useful was: \\n\\nI am happy for this feedback to be published with my name / initials: ': 'Me gustaría dejar una opinión verificada. Reservé o trabajé con usted para: \\n\\nLo que me resultó más útil fue: \\n\\nAcepto que esta opinión se publique con mi nombre / iniciales: '
  },
  ru: {
    'Sending...': 'Отправка...',
    'Thank you. Your message has been received.': 'Спасибо. Ваше сообщение получено.',
    'Switch to dark mode': 'Переключить на темный режим',
    'Switch to light mode': 'Переключить на светлый режим',
    'Choose website language': 'Выбрать язык сайта',
    'Website inquiry': 'Запрос с сайта',
    'Website visitor': 'Посетитель сайта',
    'Form provider rejected the submission.': 'Сервис формы отклонил отправку.',
    'I would like to leave a verified review. I booked or worked with you for: \\n\\nWhat I found most useful was: \\n\\nI am happy for this feedback to be published with my name / initials: ': 'Я хочу оставить подтвержденный отзыв. Я бронировал(а) или работал(а) с вами по теме: \\n\\nСамым полезным было: \\n\\nЯ согласен/согласна, чтобы этот отзыв был опубликован с моим именем / инициалами: '
  },
  zh: {
    'Sending...': '正在发送...',
    'Thank you. Your message has been received.': '谢谢。您的信息已收到。',
    'Switch to dark mode': '切换到深色模式',
    'Switch to light mode': '切换到浅色模式',
    'Choose website language': '选择网站语言',
    'Website inquiry': '网站咨询',
    'Website visitor': '网站访客',
    'Form provider rejected the submission.': '表单服务拒绝了此次提交。',
    'I would like to leave a verified review. I booked or worked with you for: \\n\\nWhat I found most useful was: \\n\\nI am happy for this feedback to be published with my name / initials: ': '我想留下经过验证的评价。我预约或合作的内容是：\\n\\n我认为最有帮助的是：\\n\\n我同意以我的姓名 / 缩写发布此反馈：'
  },
  ar: {
    'Sending...': 'جارٍ الإرسال...',
    'Thank you. Your message has been received.': 'شكراً لك. تم استلام رسالتك.',
    'Switch to dark mode': 'التبديل إلى الوضع الداكن',
    'Switch to light mode': 'التبديل إلى الوضع الفاتح',
    'Choose website language': 'اختر لغة الموقع',
    'Website inquiry': 'استفسار من الموقع',
    'Website visitor': 'زائر الموقع',
    'Form provider rejected the submission.': 'رفض مزود النموذج الإرسال.',
    'I would like to leave a verified review. I booked or worked with you for: \\n\\nWhat I found most useful was: \\n\\nI am happy for this feedback to be published with my name / initials: ': 'أرغب في ترك مراجعة موثقة. لقد حجزت أو عملت معك في: \\n\\nأكثر ما وجدته مفيداً هو: \\n\\nأوافق على نشر هذه الملاحظات باسمي / بالأحرف الأولى من اسمي: '
  }
};

function replaceAllLiteral(source, from, to) {
  return source.split(from).join(to);
}

function protectBlocks(html, pattern, prefix, store) {
  return html.replace(pattern, (match) => {
    const key = `___${prefix}_${store.length}___`;
    store.push(match);
    return key;
  });
}

function restoreBlocks(html, prefix, store) {
  store.forEach((value, index) => {
    html = html.replace(`___${prefix}_${index}___`, value);
  });
  return html;
}

function replaceVisibleText(html, translations) {
  const protectedScripts = [];
  const protectedSvg = [];
  html = protectBlocks(html, /<script[\s\S]*?<\/script>/gi, 'SCRIPT', protectedScripts);
  html = protectBlocks(html, /<svg[\s\S]*?<\/svg>/gi, 'SVG', protectedSvg);

  const entries = Object.entries(translations).sort((a, b) => b[0].length - a[0].length);
  html = html.replace(/>([^<>]+)</g, (match, text) => {
    let next = text;
    for (const [from, to] of entries) {
      next = replaceAllLiteral(next, from, to);
    }
    return `>${next}<`;
  });

  html = restoreBlocks(html, 'SVG', protectedSvg);
  html = restoreBlocks(html, 'SCRIPT', protectedScripts);
  return html;
}

const HREFLANG_ORIGIN = 'https://drilianavaliullina.com';

function absoluteHreflangHref(path) {
  return path.startsWith(HREFLANG_ORIGIN) ? path : `${HREFLANG_ORIGIN}${path}`;
}

function makeHreflangRelative(html) {
  return html.replace(
    /(<link rel="alternate" hreflang="[^"]+" href=")(\/[^"]*")/g,
    `$1${HREFLANG_ORIGIN}$2`
  );
}

function applyRelativeHreflang(html, pagePath) {
  const links = languageLinksFor(pagePath);
  const order = ['en', 'ar', 'zh', 'fr', 'ru', 'es'];
  const tags = order
    .map((code) => `    <link rel="alternate" hreflang="${code}" href="${absoluteHreflangHref(links[code])}">`)
    .concat(`    <link rel="alternate" hreflang="x-default" href="${absoluteHreflangHref(links.en)}">`);
  return html.replace(
    /(?:    <link rel="alternate" hreflang="[^"]+" href="[^"]+">\n)+/,
    `${tags.join('\n')}\n`
  );
}

function localizeBookingLinks(html, code) {
  return html.replace(/href="\/lessons\//g, `href="/${code}/lessons/`);
}

function localizeLeadLessonsNav(html, code) {
  html = html.replace(
    /href="\/lessons\/"( class="nav-link nav-link-lead)/g,
    `href="/${code}/lessons/"$1`
  );
  html = html.replace(
    /<a href="\/lessons\/" class="mobile-nav-link py-1 text-\[#0D3B66\] font-semibold">/,
    `<a href="/${code}/lessons/" class="mobile-nav-link py-1 text-[#0D3B66] font-semibold">`
  );
  html = html.replace(
    /<a href="\/lessons\/" class="mobile-nav-link py-1 text-\[#4B5563\]">/,
    `<a href="/${code}/lessons/" class="mobile-nav-link py-1 text-[#4B5563]">`
  );
  return html;
}

function localizeLinks(html, code) {
  const servicePaths = [
    'online-intensive-programmes',
    'online-courses-russian-law',
    'language-lessons',
    'academic-coaching',
    'academic'
  ];
  for (const slug of servicePaths) {
    html = html.replace(new RegExp(`(<a\\b[^>]*\\bhref=")/${slug}/`, 'g'), `$1/${code}/${slug}/`);
  }
  html = html.replace(/href="#(about|research|teaching|services|publications|contact)"/g, `href="/${code}/#$1"`);
  html = html.replace(/href="\/#(about|research|teaching|services|publications|contact)"/g, `href="/${code}/#$1"`);
  return html;
}

function languageLinksFor(pagePath) {
  const suffix = pagePath === '/' ? '/' : pagePath;
  return {
    en: suffix,
    ar: suffix === '/' ? '/ar/' : `/ar${suffix}`,
    zh: suffix === '/' ? '/zh/' : `/zh${suffix}`,
    fr: suffix === '/' ? '/fr/' : `/fr${suffix}`,
    ru: suffix === '/' ? '/ru/' : `/ru${suffix}`,
    es: suffix === '/' ? '/es/' : `/es${suffix}`
  };
}

function updateLanguageSwitcher(html, current, pagePath = '/') {
  const labels = {
    en: 'EN · English',
    ar: 'AR · العربية',
    zh: 'ZH · 中文',
    fr: 'FR · Français',
    ru: 'RU · Русский',
    es: 'ES · Español'
  };
  const links = languageLinksFor(pagePath);
  const inner = Object.entries(labels)
    .map(([code, label]) => `                            <a href="${links[code]}" class="block rounded-2xl px-4 py-2.5 hover:bg-[#FAF9F6] text-[#0D3B66] font-semibold">${label}</a>`)
    .join('\n');
  html = html.replace(
    /(<div class="w-44 rounded-3xl border border-\[#E5E2D9\] bg-white shadow-md p-3 text-sm">)[\s\S]*?(<\/div>)/,
    `$1\n${inner}\n                        $2`
  );
  html = html.replace(/aria-label="Choose website language">EN/g, `aria-label="Choose website language">${current}`);
  return html;
}

for (const [code, cfg] of Object.entries(languages)) {
  let html = english;
  html = html.replace('<html lang="en">', `<html lang="${cfg.lang}" dir="${cfg.dir}">`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${cfg.meta}">`);
  html = html.replace(/<link rel="canonical" href="https:\/\/drilianavaliullina.com\/">/, `<link rel="canonical" href="https://drilianavaliullina.com/${code}/">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${cfg.title}</title>`);
  html = html.replace(/<meta property="og:site_name" content="[^"]*">/, `<meta property="og:site_name" content="${cfg.siteName}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${cfg.title}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${cfg.meta}">`);
  html = html.replace(/<meta property="og:url" content="https:\/\/drilianavaliullina.com\/">/, `<meta property="og:url" content="https://drilianavaliullina.com/${code}/">`);
  html = html.replace(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${cfg.locale}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${cfg.title}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${cfg.meta}">`);
  html = makeHreflangRelative(html);
  html = applyRelativeHreflang(html, '/');
  html = localizeLinks(html, code);
  html = localizeLeadLessonsNav(html, code);
  html = html.replace(/href="\/lessons\/"/g, `href="/${code}/lessons/"`);
  html = updateLanguageSwitcher(html, cfg.button);

  html = replaceVisibleText(html, { ...cfg.translations, ...leadCopy[code], ...runtimeTranslations[code] });
  html = html.replace(/aria-label="More pages"/g, `aria-label="${leadCopy[code]['More pages']}"`);
  html = html.replace(/aria-label="Public lesson prices"/g, `aria-label="${leadCopy[code]['Public lesson prices']}"`);
  html = html.replace(/aria-label="Choose website language"/g, `aria-label="${runtimeTranslations[code]['Choose website language']}"`);
  html = html.replace(/aria-label="Switch to dark mode"/g, `aria-label="${runtimeTranslations[code]['Switch to dark mode']}"`);
  html = html.replace(/aria-label', isDark \? 'Switch to light mode' : 'Switch to dark mode'/g, `aria-label', isDark ? '${runtimeTranslations[code]['Switch to light mode']}' : '${runtimeTranslations[code]['Switch to dark mode']}'`);

  html = localizeBookingLinks(html, code);
  fs.mkdirSync(path.join(root, 'public', code), { recursive: true });
  fs.writeFileSync(path.join(root, 'public', code, 'index.html'), html);
}

const academicEnglish = fs.readFileSync(path.join(root, 'public', 'academic', 'index.html'), 'utf8');
const academicMeta = {
  fr: {
    title: 'Profil académique • Dr Iliana Valiullina',
    meta: 'Profil académique de Dr Iliana Valiullina : recherche, enseignement universitaire en 2025/26 et publications.'
  },
  es: {
    title: 'Perfil académico • Dra. Iliana Valiullina',
    meta: 'Perfil académico de la Dra. Iliana Valiullina: investigación, docencia universitaria en 2025/26 y publicaciones.'
  },
  ru: {
    title: 'Академический профиль • Д-р Иляна Валиуллина',
    meta: 'Академический профиль д-ра Иляны Валиуллиной: исследования, университетское преподавание в 2025/26 и публикации.'
  },
  zh: {
    title: '学术简介 • Iliana Valiullina 博士',
    meta: 'Iliana Valiullina 博士的学术简介：研究、2025/26 学年大学教学与出版物。'
  },
  ar: {
    title: 'الملف الأكاديمي • د. إليانا فاليولينا',
    meta: 'الملف الأكاديمي لد. إليانا فاليولينا: البحث والتدريس الجامعي في 2025/26 والمنشورات.'
  }
};

for (const [code, cfg] of Object.entries(languages)) {
  let html = academicEnglish;
  const pageMeta = academicMeta[code];
  html = html.replace('<html lang="en">', `<html lang="${cfg.lang}" dir="${cfg.dir}">`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${pageMeta.meta}">`);
  html = html.replace(/<link rel="canonical" href="https:\/\/drilianavaliullina.com\/academic\/">/, `<link rel="canonical" href="https://drilianavaliullina.com/${code}/academic/">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${pageMeta.title}</title>`);
  html = html.replace(/<meta property="og:site_name" content="[^"]*">/, `<meta property="og:site_name" content="${cfg.siteName}">`);
  html = html.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${pageMeta.title}">`);
  html = html.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${pageMeta.meta}">`);
  html = html.replace(/<meta property="og:url" content="https:\/\/drilianavaliullina.com\/academic\/">/, `<meta property="og:url" content="https://drilianavaliullina.com/${code}/academic/">`);
  html = html.replace(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${cfg.locale}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${pageMeta.title}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${pageMeta.meta}">`);
  html = html.replace(/<a href="\/"/g, `<a href="/${code}/"`);
  html = makeHreflangRelative(html);
  html = applyRelativeHreflang(html, '/academic/');
  html = localizeLinks(html, code);
  html = localizeLeadLessonsNav(html, code);
  html = updateLanguageSwitcher(html, cfg.button, '/academic/');
  html = replaceVisibleText(html, { ...cfg.translations, ...leadCopy[code], ...runtimeTranslations[code] });
  html = html.replace(/aria-label="Choose website language"/g, `aria-label="${runtimeTranslations[code]['Choose website language']}"`);
  html = html.replace(/aria-label="Switch to dark mode"/g, `aria-label="${runtimeTranslations[code]['Switch to dark mode']}"`);
  html = html.replace(/aria-label', isDark \? 'Switch to light mode' : 'Switch to dark mode'/g, `aria-label', isDark ? '${runtimeTranslations[code]['Switch to light mode']}' : '${runtimeTranslations[code]['Switch to dark mode']}'`);

  html = html.replace(
    '"url": "https://drilianavaliullina.com/academic/"',
    `"url": "https://drilianavaliullina.com/${code}/academic/"`
  );

  html = localizeBookingLinks(html, code);

  fs.mkdirSync(path.join(root, 'public', code, 'academic'), { recursive: true });
  fs.writeFileSync(path.join(root, 'public', code, 'academic', 'index.html'), html);
}
