// Which picture stands beside which entry, by the entry's title. The build stops if a title no longer exists.
export const BESIDE = {
  reign: {
    'Called home': 'appeal', 'Chancellor at Awka': 'unizik', 'A rapper at the palace': 'jay-z', 'The chiefs call on the Governor': 'ahmed',
    'The Central Mosque opens': 'mosque-2012', 'The President visits': 'jonathan', 'Buhari, the candidate': 'buhari', 'Twenty years': 'emir-72',
    'The senior Balogun': 'balogun-gambari', 'Aisha Buhari': 'aisha-buhari', 'Kano comes home': 'kano-crowd', 'A library': 'emir-69',
    'Nine titles': 'emir-31', 'Tafida and Alanamu': 'baraje', 'Balogun Agba': 'emir-75', 'Chancellor of Bayero': 'buk', 'A world heritage of horsemen': 'horseman',
    'Imam Gambari Mosque': 'imam-gambari-mosque', 'The Sardauna is turbaned': 'emir-76', 'The first Sarauniya': 'shagaya',
  },
  guests: {
    'President Goodluck Jonathan': 'jonathan', 'Muhammadu Buhari': 'buhari', 'Vice President Namadi Sambo': 'sambo', 'General Abdulsalami Abubakar': 'abdulsalami',
    'Vice President Kashim Shettima': 'emir-76', 'Aisha Buhari, wife of the President': 'aisha-buhari', 'Aminu Ado Bayero, Emir of Kano': 'kano-crowd', 'Jay-Z': 'jay-z',
  },
  story: {
    'Court of Appeal': 'appeal', 'Chancellor at Awka': 'unizik', 'The mosque renewed': 'central-mosque',
    'Chancellor at Kano': 'buk', 'Thirty years': 'emir-09', 'A Sardauna': 'emir-76', 'Nigeria at 66': 'emir-06', 'Thirty-one years': 'emir-07',
  },
  history: { 'The first four Baloguns': 'four-drums', 'The siege of Offa': 'offa', 'Under colonial rule': 'abdulkadir', 'Between north and south': 'durbar-street' },
  achievements: {
    'He rebuilt the great mosques': 'central-mosque', 'He brought back the Durbar': 'emir-70', 'He wore three chancellors’ gowns': 'buk',
    'He kept people talking': 'emir-33', 'He opened up the titles': 'nagode', 'He paid a trumpeter’s school fees': 'kakaki',
  },
  associations: { 'Ilorin Emirate Stakeholders Forum': 'school-project', 'Ilorin Emirate Students Union': 'students-union' },
  lately: {
    'A doctorate for the Chief Imam': 'emir-39', 'The first Sarauniya': 'shagaya', 'Two elders mourned': 'balogun-gambari',
    'Thirty-one years crowned': 'emir-10', 'The Sardauna of Ilorin': 'emir-76', 'The thirteenth Chief Imam': 'emir-38',
  },
  messages: { 'On loss': 'emir-13', 'On Nigeria at 66': 'emir-06', 'On learning': 'emir-19' },
};

// Further pictures for a governor, and rows of pictures for a section.
export const GOVERNOR_PICTURES = {
  'AbdulRahman AbdulRazaq': ['emir-44', 'emir-25', 'emir-49'],
  'Abdulfatah Ahmed': ['ahmed'],
  'Bukola Saraki': ['emir-16', 'emir-17'],
};
export const ROWS = {
  throne: ['emir-73', 'emir-68', 'emir-43'], bench: ['emir-01', 'emir-03', 'appeal'], chancellor: ['unizik', 'buk'], honours: ['emir-42', 'emir-59'],
  opened: ['mosque-2012', 'emir-69', 'imam-gambari-mosque'],
  tributes: ['emir-60', 'emir-24', 'emir-18'],
  universities: ['kwasu', 'alhikmah'],
  palace: ['emir-20', 'emir-21', 'emir-29'],
};
// Faces above the list of turbanings: picture, name, title
export const TURBANED = [
  ['shagaya', 'Hajiya Bola Shagaya', 'Sarauniya'], ['emir-76', 'Governor AbdulRazaq', 'Sardauna'], ['sarkin-gobir', 'Yakubu Gobir', 'Sarkin Gobir'], ['nagode', 'Dr Abdulkadir Tunji Nagode', 'Dan Amana'],
  ['olohunoje', 'Alhaji Ajimobi', 'Magaji, Olohunoje family'], ['baraje', 'Abubakar Baraje', 'Tafida'], ['emir-31', 'Saliu Mustapha', 'Turaki'], ['jay-z', 'Jay-Z', 'Serikin Waka'],
];
