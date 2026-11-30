// Mantener las mismas claves que es.js. Si falta una, t() recurre al español.
const en = {
  language: {
    label: 'Language',
    es: 'Español',
    en: 'English',
  },
  header: {
    brand: 'My Portfolio',
    nav: {
      about: 'About me',
      coverLetter: 'Cover letter',
      storyboard: 'Storyboard',
      whiteboard: 'Whiteboard',
      projects: 'Projects',
      certifications: 'Certifications',
    },
    mainNavLabel: 'Main navigation',
    mobileNavLabel: 'Mobile navigation',
    userMenu: 'User menu',
    signedInAs: 'Signed in as',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    login: 'Login',
    adminPanel: 'Admin Panel',
    logout: 'Log out',
    loggingOut: 'Logging out...',
    logoutConfirm: 'Are you sure you want to log out?',
  },
  hero: {
    greeting: "Hi! I'm",
    tagline: 'Creative Front-End developer passionate about design.',
    intro: 'Explore my work and discover how I combine technology with creativity.',
  },
  footer: {
    rights: 'All rights reserved.',
  },
  // Words between asterisks are highlighted with the portfolio-accent class
  sections: {
    about: {
      title: 'About *Me*',
      downloadCv: 'Download CV',
    },
    coverLetter: {
      title: 'My Kawaii Cover Letter',
      subtitle: 'This is where I live, design and create ✨',
    },
    storyboard: {
      title: "Soraya's *Kawaii* Storyboard",
      subtitle: 'A front-end adventure',
      viewStory: 'View story →',
    },
    projects: {
      title: 'Featured *Projects*',
      viewDetails: 'View details',
      moreCount: '+{count} more',
      modal: {
        close: 'Close dialog',
        description: 'Description',
        details: 'More details',
        challenge: 'Technical challenges',
        learned: 'What I learned',
        live: 'View application',
        frontend: 'Frontend repository',
        backend: 'Backend repository',
      },
    },
    certifications: {
      title: '*Certifications*',
      subtitle: 'Continuous learning and certified training',
      recent: 'Recent',
      viewDetails: 'View details →',
      verify: 'Verify certificate',
      modal: {
        close: 'Close',
        issued: 'Issued: {date}',
        description: 'Description',
        skills: 'Skills acquired',
        achievements: 'Key achievements',
      },
    },
  },
};

export default en;
