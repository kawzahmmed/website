import alchemistCover from '../assets/images/cover_alchemist_1797011502557.jpg';
import shadowSlaveCover from '../assets/images/cover_shadow_slave_1797011501533.jpg';
import lordMysteriesCover from '../assets/images/cover_lord_mysteries_1797011502671.jpg';
import normalPeopleCover from '../assets/images/cover_normal_people_1797011502652.jpg';

export const books = [
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    year: 1988,
    genre: 'Philosophical Fiction',
    publisher: 'HarperCollins',
    length: '208 pages',
    status: 'Completed',
    coverClass: 'alchemist',
    coverImage: alchemistCover,
    tags: ['novel'],
    featured: true,
    blurb:
      'An Andalusian shepherd boy named Santiago journeys from Spain to the Egyptian desert after a recurring dream, learning to read omens and listen to his heart.',
    note:
      'A quiet reminder that setting out into the unknown changes the traveler far more than whatever treasure waits at the end.',
  },
  {
    id: 'shadow-slave',
    title: 'Shadow Slave',
    author: 'Guiltythree',
    year: 2022,
    genre: 'Dark Fantasy',
    publisher: 'Webnovel',
    length: 'Ongoing serial',
    status: 'Currently reading',
    coverClass: 'shadow-slave',
    coverImage: shadowSlaveCover,
    tags: ['webnovel'],
    blurb:
      'Raised in the bleak outskirts of a fractured world, Sunny awakens a treacherous shadow Aspect and must outwit the lethal trials of the Nightmare Spell.',
    note:
      'Relentless survival tension paired with rich lore, sharp pacing, and an unforgettable flawed protagonist.',
  },
  {
    id: 'lord-of-mysteries',
    title: 'Lord of Mysteries',
    author: 'Cuttlefish That Loves Diving',
    year: 2018,
    genre: 'Steampunk Mystery',
    publisher: 'Qidian / Webnovel',
    length: '1,432 chapters',
    status: 'Completed',
    coverClass: 'lord-mysteries',
    coverImage: lordMysteriesCover,
    tags: ['webnovel'],
    blurb:
      'Waking in a Victorian world of steam, fog, and hidden Beyonder pathways, Zhou Mingrui steps into Klein Moretti’s life and presides over secret gatherings above the Gray Fog.',
    note:
      'Masterclass worldbuilding where every potion formula, tarot alias, and historical clue clicks into place.',
  },
  {
    id: 'normal-people',
    title: 'Normal People',
    author: 'Sally Rooney',
    year: 2018,
    genre: 'Literary Fiction',
    publisher: 'Faber & Faber',
    length: '273 pages',
    status: 'Completed',
    coverClass: 'normal-people',
    coverImage: normalPeopleCover,
    tags: ['novel'],
    blurb:
      'Connell and Marianne drift toward and away from one another from coastal Sligo to Trinity College Dublin, navigating class, silence, and the quiet ways two people reshape each other.',
    note:
      'Understated dialogue that captures everything left unsaid between two people growing up.',
  },
];