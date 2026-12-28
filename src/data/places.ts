export const REGIONS = ['All', 'Asia', 'Europe', 'America', 'Oceania'] as const;
export type Region = (typeof REGIONS)[number];

export const YEARS = [1000, 1300, 1700, 2000] as const;
export const INIT_YEARS = [1000, 1300] as const;

export type Year = (typeof YEARS)[number];

export type Place = {
  id: string;
  title: string;
  region: Region;
  year: number;
  description: string;
  imageUrl: string;
};

export const places: Place[] = [
  {
    id: 'pisa',
    title: 'Italy, Pisa',
    region: 'Europe',
    year: 1173,
    description:
      "The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation. The tower is one of three structures in the Pisa's Cathedral Square (Piazza del Duomo), alongside the cathedral and the baptistery.",
    imageUrl: '/static/png/card-pisa.png'
  },
  {
    id: 'sagrada-familia',
    title: 'Spain, Sagrada Família',
    region: 'Europe',
    year: 1882,
    description:
      'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Catholic church in the world. Designed by Catalan architect Antoni Gaudí (1852–1926), in 2005 parts of the building were added to a UNESCO World Heritage Site.',
    imageUrl: '/static/png/card-sagrada-familia.png'
  },
  {
    id: 'fallingwater',
    title: 'US, Fallingwater',
    region: 'America',
    year: 1935,
    description:
      'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, about 70 miles (110 km) southeast of Pittsburgh in the United States, it is built partly over a waterfall on the Bear Run river. The house was a weekend retreat for the Kaufmann family.',
    imageUrl: '/static/png/card-fallingwater.png'
  },
  {
    id: 'saint-basils-cathedral',
    title: "Russia, Saint Basil's Cathedral",
    region: 'Europe',
    year: 1561,
    description:
      "The Cathedral of Vasily the Blessed (Russian: Собор Василия Блаженного, romanized: Sobor Vasiliya Blazhennogo), known in English as Saint Basil's Cathedral, is an Orthodox church in Red Square of Moscow, and is one of the most popular cultural symbols of Russia.",
    imageUrl: '/static/png/card-saint-basils.png'
  }
];
