// Draft date: Saturday, August 8, 2026
export const DRAFT_DATE = new Date(2026, 7, 8, 10, 0, 0)

// Countdown background photo
// Drop your photo at public/images/new-braunfels.jpg, then set this to '/images/new-braunfels.jpg'
export const COUNTDOWN_PHOTO = '/images/new-braunfels.png'

export const championships = [
  { year: 2015, champion: 'Nestor Mejia' },
  { year: 2016, champion: 'Daniel Fenton' },
  { year: 2017, champion: 'Daniel Fenton' },
  { year: 2018, champion: 'Randall Royall' },
  { year: 2019, champion: 'Nathan Goldman' },
  { year: 2020, champion: 'Travis White' },
  { year: 2021, champion: 'Travis White' },
  { year: 2022, champion: 'Toni Pavlovic' },
  { year: 2023, champion: 'Randall Royall' },
  { year: 2024, champion: 'Randall Royall' },
  { year: 2025, champion: 'Omid Shirazi' },
]

export const originalMembers = [
  'Daniel Fenton',
  'Toni Pavlovic',
  'John Marrow',
  'Travis White',
  'Randall Royall',
  'John Gahn',
  'Jesse Strayhaught',
]

export const expansionMembers = ['Hasib Hamdi', 'Omid Shirazi', 'Andrew Demeris']

export const leagueTimeline = [
  {
    year: 2010,
    title: 'League Founded',
    description: 'The TopG Fantasy Football League is established with 7 founding members.',
    type: 'founding',
  },
  {
    year: 2015,
    title: 'League Expansion',
    description: 'Three new members join, expanding the league to 10 active teams.',
    type: 'expansion',
  },
  {
    year: 2018,
    title: 'In Memoriam: John Gahn',
    description:
      'John Gahn, a founding member and beloved part of our league, passed away following the 2017 season. Nathan Goldman joined in 2018 as his replacement.',
    type: 'memorial',
  },
]

export const memories = [
  {
    date: 'December 6, 2016',
    title: 'The Perfect Drought',
    description: 'John Gahn goes 0–13 on the season — an unprecedented winless campaign that became instant league legend.',
  },
  {
    date: 'November 11, 2018',
    title: 'The Amari Cooper Miracle',
    description: 'John Marrow was down 30 points to Tbird. Amari Cooper then erupted for 56 points to pull off one of the greatest comebacks in league history.',
  },
  {
    date: 'August 28, 2021',
    title: 'Bottle for Bottle',
    description: 'The "Bottle for Bottle" tradition is born during the Lake Livingston draft weekend in Livingston, TX.',
  },
  {
    date: 'December 27, 2021',
    title: 'Back-to-Back Champion',
    description: 'Tbird secures back-to-back championships and cements the longest win streak in league history.',
  },
]

// Photos: drop files in public/images/, then set photo: '/images/filename.jpg'
export const drafts = [
  {
    year: 2026,
    city: 'New Braunfels, TX',
    venue: 'TBD',
    date: 'August 8, 2026',
    note: 'The 2026 draft weekend is on the horizon. Check the countdown for details.',
    upcoming: true,
    photo: null,
    gradient: 'linear-gradient(135deg, #0a2010 0%, #1a4a20 40%, #1e6030 100%)',
  },
  {
    year: 2025,
    city: 'West Columbia, TX',
    venue: 'River House',
    date: null,
    note: 'A riverside weekend on the Brazos River.',
    photo: '/images/draft-2025.JPG',
    gradient: 'linear-gradient(135deg, #140a28 0%, #2d1260 50%, #3d1878 100%)',
  },
  {
    year: 2024,
    city: 'Blanco, TX',
    venue: 'River House',
    date: null,
    note: 'Hill Country vibes on the Blanco River — crystal clear water and perfect draft conditions.',
    photo: '/images/draft-2024.JPG',
    gradient: 'linear-gradient(135deg, #071828 0%, #0e2d50 50%, #133d6e 100%)',
  },
  {
    year: 2023,
    city: 'Waelder, TX',
    venue: 'Exotic Ranch',
    date: null,
    note: 'Draft day surrounded by exotic wildlife on a sprawling Texas ranch.',
    photo: '/images/draft-2023.JPG',
    gradient: 'linear-gradient(135deg, #1e0e00 0%, #4a2200 50%, #6e3500 100%)',
  },
  {
    year: 2022,
    city: 'Woodville, TX',
    venue: 'Religious Camp Cabin',
    date: null,
    note: 'Rustic cabin vibes deep in the East Texas piney woods.',
    photo: '/images/draft-2022.JPG',
    gradient: 'linear-gradient(135deg, #0a1a0a 0%, #1a4020 50%, #245528 100%)',
  },
  {
    year: 2021,
    city: 'Lake Livingston, TX',
    venue: 'Lakehouse',
    date: 'August 28, 2021',
    note: 'The lakehouse where the Bottle for Bottle tradition was born. A legendary weekend.',
    photo: '/images/draft-2021.JPG',
    gradient: 'linear-gradient(135deg, #061428 0%, #0c2a55 50%, #103670 100%)',
  },
  {
    year: 2020,
    city: 'Hillsboro, TX',
    venue: "Ann Frank's House",
    date: 'September 6, 2020',
    note: 'A historic and unexpected COVID-era draft, somehow pulled off in style.',
    photo: '/images/draft-2020.JPG',
    gradient: 'linear-gradient(135deg, #0e0e1e 0%, #1a1a40 50%, #242460 100%)',
  },
]
