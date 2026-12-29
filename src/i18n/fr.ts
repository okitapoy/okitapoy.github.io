import type { SiteContent } from './types';

export const fr: SiteContent = {
  locale: 'fr',
  htmlLang: 'fr',
  meta: {
    title: 'Christian Koy Okitapoy · Développeur logiciel',
    description:
      'Développeur logiciel bilingue à Montréal. Orchestration de processus et de workflows, intégration de systèmes et livraison full stack avec une assistance IA maîtrisée.',
  },
  skip: 'Aller au contenu',
  nav: {
    work: 'Projets',
    experience: 'Expérience',
    resume: 'CV',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Fermer',
    language: 'Langue',
    languageSwitch: 'English',
  },
  hero: {
    kicker: 'Développeur logiciel',
    name: 'Christian Koy Okitapoy',
    title: 'Orchestration de processus et de workflows.',
    lead: 'Développeur logiciel axé sur l’orchestration de processus, l’intégration et la livraison full stack. Je construis des systèmes qui coordonnent le travail entre plusieurs produits, avec un usage rigoureux de l’IA et une attention constante aux personnes qui dépendent du résultat.',
    location: 'Montréal, QC',
    primaryCta: 'Voir les projets',
    secondaryCta: 'Me joindre',
  },
  facts: {
    title: 'En bref',
    items: [
      { label: 'Focus', value: 'Orchestration de processus et de workflows' },
      { label: 'Frontend', value: 'Angular d’abord, puis React et Vue' },
      { label: 'Backend', value: '.NET / C#, API, microservices' },
      { label: 'Langues', value: 'Français natif · anglais bilingue' },
    ],
  },
  about: {
    title: 'À propos',
    paragraphs: [
      'Je suis développeur logiciel bilingue à Montréal. Je travaille sur tout le parcours de livraison : comprendre le processus, construire le logiciel, le tester et le soutenir en production.',
      'Chez TELUS Santé, mon titre officiel est analyste développeur. Je conçois des solutions de workflow et d’intégration avec Camunda 8, BPMN, des microservices C#/.NET et Azure Service Bus. Je développe aussi des API et des interfaces web, je contribue à la QA, et je déploie avec Docker, Helm, Octopus Deploy et Kubernetes.',
      'Auparavant, chez La GRICS, j’ai travaillé sur Mozaïk-Portail, la plateforme scolaire québécoise utilisée par les centres de services scolaires, les enseignants, les élèves et les parents. J’ai contribué à la première inscription, y compris la logique qui détermine l’école de quartier à partir d’une adresse.',
    ],
  },
  skills: {
    title: 'Compétences',
    intro: 'Les outils que j’utilise pour mener un processus de l’analyse jusqu’à la production.',
    groups: [
      { title: 'Langages', items: ['C#', 'Java', 'JavaScript', 'TypeScript'] },
      { title: 'Backend', items: ['.NET', 'ASP.NET Core', 'API REST', 'Microservices'] },
      { title: 'Frontend', items: ['Angular', 'React', 'Vue'] },
      { title: 'Workflow', items: ['Camunda 8', 'BPMN', 'Azure Service Bus'] },
      { title: 'Qualité', items: ['Tests unitaires', 'Tests d’intégration', 'Tests automatisés', 'TDD', 'Tests de performance'] },
      { title: 'Livraison', items: ['Docker', 'Kubernetes', 'Helm', 'Octopus Deploy', 'Git', 'CI/CD'] },
      { title: 'Pratique', items: ['Agile', 'Support en production', 'Développement assisté par l’IA, avec relecture'] },
    ],
  },
  work: {
    title: 'Projets choisis',
    intro: 'Deux récits qui montrent ma façon de travailler : une fonction publique en éducation, et un système actuel d’intégration et de processus.',
    viewAll: 'Voir tous les projets',
    read: 'Lire l’étude de cas',
    studies: [
      {
        slug: 'mozaik-premiere-inscription',
        kicker: 'La GRICS · Mozaïk-Portail',
        title: 'Première inscription scolaire, du papier au numérique',
        summary:
          'Contribution au passage de la première inscription en ligne, y compris la règle qui détermine l’école de quartier à partir de l’adresse.',
        role: 'Développeur full stack junior',
        period: '2021 – 2023',
        stack: ['Full stack', 'Base de données', 'Tests d’intégration', 'Tests de performance'],
        problem:
          'Les parents inscrivaient un enfant pour la première fois sur papier. La nouvelle fonction devait leur permettre de faire cette inscription en ligne, tout en gardant l’affectation scolaire liée à l’adresse et aux programmes particuliers comme le sport ou les arts.',
        work: [
          'Travail dans une équipe Agile autogérée. Les développeurs prenaient en charge l’analyse, le développement et les tests, sans Scrum Master ni QA dédiés.',
          'Contribution sur toute la pile : base de données, backend et frontend pour le parcours de première inscription.',
          'Création de la fonction qui détermine l’école de quartier à partir d’une adresse, avec des exceptions pour les besoins particuliers.',
          'Rédaction de tests d’intégration automatisés et de tests de performance pour ce parcours.',
        ],
        outcome:
          'Les parents peuvent faire la première inscription en ligne dans Mozaïk-Portail. L’école proposée est déterminée à partir de l’adresse, ce qui a remplacé un processus papier par un parcours numérique guidé.',
      },
      {
        slug: 'workflow-sante',
        kicker: 'TELUS Santé · Intégration de processus',
        title: 'Un microservice .NET qui garde plusieurs systèmes synchronisés',
        summary:
          'Conception et maintenance d’un service de workflow qui coordonne plusieurs produits avec Camunda, Azure Service Bus et des API.',
        role: 'Analyste développeur',
        period: '2023 – aujourd’hui',
        stack: ['C# / .NET', 'Camunda 8', 'Azure Service Bus', 'Docker', 'Kubernetes', 'Octopus Deploy'],
        problem:
          'Un processus d’affaires devait rester cohérent entre plusieurs produits. Lorsqu’un élément changeait dans un système, les dossiers liés dans les autres systèmes devaient être mis à jour sans perdre le fil du processus.',
        work: [
          'Participation à la création et à la maintenance d’un microservice .NET responsable de ce processus.',
          'Utilisation de Camunda 8 et de BPMN pour orchestrer le workflow.',
          'Connexion du service aux autres produits par Azure Service Bus et des appels API.',
          'Utilisation de déclencheurs pour qu’un changement dans un système mette à jour les entités liées dans un autre.',
          'Déploiement avec Docker, Helm, Kubernetes et Octopus Deploy, puis soutien en production.',
          'Utilisation de GitHub Copilot dans Visual Studio pour avancer plus vite, puis relecture de chaque changement pour la justesse, la sécurité et la maintenabilité.',
        ],
        outcome:
          'Le processus peut s’exécuter entre plusieurs systèmes avec une couche d’orchestration claire, une messagerie fiable et un chemin de déploiement en production.',
      },
    ],
  },
  experience: {
    title: 'Expérience',
    intro: 'Travail actuel sur les workflows en santé, livraison full stack en éducation, et une longue expérience en relation client.',
    jobs: [
      {
        company: 'TELUS Santé',
        location: 'Montréal, QC',
        role: 'Analyste développeur',
        dates: 'Mai 2023 – aujourd’hui',
        summary: 'Workflow, intégration, livraison full stack, tests et support en production.',
        bullets: [
          'Conception et maintenance de solutions de workflow avec Camunda 8 et BPMN dans des microservices C#/.NET.',
          'Intégration des produits par Azure Service Bus et des API pour garder les systèmes liés synchronisés.',
          'Développement d’API backend et d’interfaces web avec Angular, React et Vue.',
          'Contribution à la QA : tests manuels, suites automatisées, tests unitaires et d’intégration.',
          'Utilisation de GitHub Copilot dans Visual Studio et VS Code, puis relecture de chaque changement avant la livraison.',
          'Déploiement d’images Docker avec Octopus Deploy et Helm sur Kubernetes, et soutien en production.',
        ],
      },
      {
        company: 'La GRICS',
        location: 'Montréal, QC',
        role: 'Développeur full stack junior',
        dates: 'Mai 2021 – mai 2023',
        summary: 'Travail full stack sur Mozaïk-Portail dans une équipe Agile autogérée.',
        bullets: [
          'Travail sur l’analyse, le développement, les tests et la livraison avec l’équipe de projet.',
          'Contribution à Mozaïk-Portail, utilisé par les centres de services scolaires, les enseignants, les élèves et les parents.',
          'Participation à la première inscription, y compris l’affectation de l’école de quartier selon l’adresse.',
          'Travail sur la base de données, le backend, le frontend, les tests d’intégration et les tests de performance.',
          'Intégration d’API tierces pour enrichir les fonctionnalités.',
        ],
      },
      {
        company: 'TELUS',
        location: 'Montréal, QC',
        role: 'Gestion de comptes clients',
        dates: 'Septembre 2012 – mai 2021',
        summary: 'Support client à volume élevé et communication claire avec les parties prenantes.',
        bullets: [
          'Résolution efficace des problèmes dans un environnement à volume élevé.',
          'Développement des habitudes de communication que j’utilise encore avec les équipes produit et les utilisateurs.',
        ],
      },
    ],
  },
  education: {
    title: 'Formation',
    items: [
      { title: 'Bacc. en informatique', detail: 'Université du Québec à Montréal · 2021' },
      { title: 'AEC, technicien sonore', detail: 'Collège Musitechnique · 2004' },
    ],
  },
  community: {
    title: 'Communauté',
    role: 'Entraîneur principal, basketball',
    detail: 'École secondaire Monseigneur-Parent, Saint-Hubert, QC · 2023 – aujourd’hui',
  },
  contact: {
    title: 'Contact',
    intro: 'Écrivez-moi à okitapoydev@gmail.com, sur LinkedIn, ou envoyez un court message ici. Je réponds habituellement en deux jours ouvrables.',
    linkedin: 'M’écrire sur LinkedIn',
    github: 'GitHub',
    reply: 'Parlez-moi un peu du projet ou du poste. Je réponds habituellement en deux jours ouvrables.',
    formTitle: 'Envoyer un message',
    name: 'Nom',
    email: 'Courriel',
    company: 'Entreprise',
    message: 'Message',
    submit: 'Envoyer',
    sending: 'Envoi…',
    success: 'Merci. Votre message a été envoyé.',
    error: 'Le message n’a pas pu être envoyé. Veuillez plutôt utiliser LinkedIn.',
    unavailable: 'Le formulaire n’est pas encore branché. Veuillez utiliser LinkedIn pour le moment.',
    required: 'Veuillez remplir les champs obligatoires.',
    invalidEmail: 'Veuillez entrer une adresse courriel valide.',
  },
  resume: {
    title: 'CV',
    intro: 'Un résumé public de mon expérience. Le téléphone et le courriel personnel n’apparaissent pas ici. Contact : okitapoydev@gmail.com',
    print: 'Imprimer cette page',
    languages: 'Français (natif) · anglais (bilingue)',
  },
  footer: {
    note: 'Développeur logiciel · Montréal',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Cette page n’existe pas. Vous pouvez revenir à l’accueil.',
    home: 'Retour à l’accueil',
  },
  paths: {
    home: '/fr',
    work: '/fr/projets',
    experience: '/fr/experience',
    resume: '/fr/cv',
    contact: '/fr/contact',
  },
};
