export interface MusicSheet {
  id: string;
  title: string;
  composer: string;
  level: string;
  duration: string;
  pdfUrl: string;
  audioUrl: string;
  coverImage: string;
  tags: string[];
}

export const featuredSheets: MusicSheet[] = [
  {
    id: "1",
    title: "Sonate au Clair de Lune",
    composer: "Ludwig van Beethoven",
    level: "Intermédiaire",
    duration: "15:30",
    pdfUrl: "/sheet1.pdf",
    audioUrl: "/audio1.mp3",
    coverImage: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Piano", "Classique", "Sonate"]
  },
  {
    id: "2",
    title: "La Fille aux Cheveux de Lin",
    composer: "Claude Debussy",
    level: "Intermédiaire",
    duration: "3:45",
    pdfUrl: "/sheet2.pdf",
    audioUrl: "/audio2.mp3",
    coverImage: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Piano", "Impressionnisme"]
  },
  {
    id: "3",
    title: "Étude Op. 10, No. 3",
    composer: "Frédéric Chopin",
    level: "Avancé",
    duration: "4:20",
    pdfUrl: "/sheet3.pdf",
    audioUrl: "/audio3.mp3",
    coverImage: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Piano", "Romantique", "Étude"]
  },
  {
    id: "4",
    title: "Les Quatre Saisons - Printemps",
    composer: "Antonio Vivaldi",
    level: "Intermédiaire-Avancé",
    duration: "10:30",
    pdfUrl: "/sheet4.pdf",
    audioUrl: "/audio4.mp3",
    coverImage: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Violon", "Baroque", "Concerto"]
  },
  {
    id: "5",
    title: "Gymnopédie No. 1",
    composer: "Erik Satie",
    level: "Débutant-Intermédiaire",
    duration: "3:15",
    pdfUrl: "/sheet5.pdf",
    audioUrl: "/audio5.mp3",
    coverImage: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    tags: ["Piano", "Moderne", "Ambiance"]
  }
];

export const testimonials = [
  {
    id: "1",
    name: "Émilie Dupont",
    role: "Professeure de piano",
    text: "Cette méthode a révolutionné ma façon d'enseigner. Mes élèves progressent beaucoup plus rapidement grâce au défilement automatique synchronisé avec l'audio.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "2",
    name: "Thomas Martin",
    role: "Étudiant au conservatoire",
    text: "Pouvoir créer des boucles sur les passages difficiles et synchroniser ma partition avec l'audio a été une révélation pour ma pratique quotidienne.",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "3",
    name: "Sophie Laurent",
    role: "Musicienne amateur",
    text: "Enfin une solution simple et efficace pour apprendre de nouveaux morceaux. Les repères et le défilement automatique m'ont fait gagner un temps précieux.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
  }
];

export const features = [
  {
    id: "1",
    title: "Synchronisation intelligente",
    description: "Synchronisez parfaitement vos partitions PDF avec vos fichiers audio MP3 pour un apprentissage optimal",
    icon: "music-note",
  },
  {
    id: "2",
    title: "Défilement automatique",
    description: "Oubliez les interruptions pour tourner la page. Le défilement se fait automatiquement au rythme de la musique",
    icon: "arrow-right",
  },
  {
    id: "3",
    title: "Boucles personnalisées",
    description: "Créez des boucles sur les passages difficiles pour les répéter autant de fois que nécessaire",
    icon: "repeat",
  },
  {
    id: "4",
    title: "Repères visuels",
    description: "Ajoutez des repères sur votre partition pour identifier facilement les différentes sections",
    icon: "bookmark",
  },
  {
    id: "5",
    title: "Bibliothèque personnelle",
    description: "Organisez votre collection de partitions et accédez-y depuis n'importe quel appareil",
    icon: "library",
  },
  {
    id: "6",
    title: "Mode hors-ligne",
    description: "Téléchargez vos partitions et fichiers audio pour les utiliser sans connexion internet",
    icon: "download",
  }
];

export const faqs = [
  {
    question: "Quels formats de fichiers sont supportés ?",
    answer: "Notre application prend en charge les fichiers PDF pour les partitions et les fichiers MP3 pour l'audio. Nous prévoyons d'ajouter d'autres formats dans les prochaines mises à jour."
  },
  {
    question: "Comment fonctionne la synchronisation entre la partition et l'audio ?",
    answer: "Vous définissez des points de repère dans la partition et les liez aux moments correspondants dans le fichier audio. Notre algorithme s'occupe ensuite de synchroniser le défilement automatique."
  },
  {
    question: "Est-ce que je peux utiliser l'application sur plusieurs appareils ?",
    answer: "Oui, vous pouvez accéder à votre compte et à toutes vos partitions synchronisées depuis n'importe quel appareil compatible (ordinateur, tablette ou smartphone)."
  },
  {
    question: "Comment créer une boucle sur un passage spécifique ?",
    answer: "Il suffit de sélectionner le début et la fin du passage que vous souhaitez répéter dans la partition, puis de cliquer sur le bouton 'Créer une boucle'. Vous pouvez définir le nombre de répétitions ou opter pour une boucle infinie."
  },
  {
    question: "Est-ce que je peux partager mes partitions synchronisées avec d'autres utilisateurs ?",
    answer: "Oui, vous pouvez partager vos partitions synchronisées avec d'autres utilisateurs de la plateforme. Ils pourront visualiser et utiliser vos configurations de synchronisation et vos repères."
  }
];
