const REEL_DETAILS = [
  {
    id: 'DTrkXgGk7KM',
    title: 'School sports',
    thumbnail: '/images/reels/01.jpg',
    tags: ['#aais', '#SportsInSchool', '#BeyondTheClassroom', '#HolisticEducation', '#fyp'],
  },
  {
    id: 'DcdrZBnRQbq',
    title: 'Campus life',
    thumbnail: '/images/reels/02.jpg',
    tags: [
      '#akshararbolinternationalschool',
      '#reggioemiliaapproach',
      '#schooldesign',
      '#greenarchitecture',
      '#fyp',
    ],
  },
  {
    id: 'DcJHFitMe-z',
    title: 'The school journey',
    thumbnail: '/images/reels/03.jpg',
    tags: [
      '#akshararbolinternationalschool',
      '#holisticeducation',
      '#futurereadykids',
      '#admissionopen',
      '#fyp',
    ],
  },
  {
    id: 'DfUaE1DBtbr',
    title: 'School celebrations',
    thumbnail: '/images/reels/04.jpg',
    tags: ['#akshararbolinternationalschool', '#aais', '#schoolstories', '#sangamam', '#learningjourney'],
  },
  {
    id: 'DdoQqK1s6TV',
    title: 'Parent voices',
    thumbnail: '/images/reels/05.jpg',
    tags: [
      '#ourschoolourstory',
      '#parentvoices',
      '#findingtherightfit',
      '#schoolthatfeelsright',
      '#beyondacademics',
    ],
  },
];

export const REELS = REEL_DETAILS.map((reel) => ({
  ...reel,
  url: `https://www.instagram.com/reel/${reel.id}/`,
  embedUrl: `https://www.instagram.com/reel/${reel.id}/embed`,
}));
