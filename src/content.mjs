// Every fact on the site lives here. `sources` holds keys into SOURCES;
// build.mjs refuses to build if a timeline entry has none.

import { SOURCES_2 } from './reign.mjs';
export * from './reign.mjs';

export const SOURCES = {
  ...SOURCES_2,
  blerf: ['Biographical Legacy and Research Foundation', 'https://blerf.org/index.php/biography/sulu-gambari-justice-ibrahim-kolapo/'],
  dt80: ['Daily Trust, 26 April 2020', 'https://dailytrust.com/?p=801750'],
  imam84: ['Ilorin.info, 22 April 2024', 'https://ilorin.info/fullnews.php?id=34634'],
  wiki: ['Wikipedia, Ibrahim Sulu-Gambari', 'https://en.wikipedia.org/wiki/Ibrahim_Sulu-Gambari'],
  wikiEmirate: ['Wikipedia, Ilorin Emirate', 'https://en.wikipedia.org/wiki/Ilorin_Emirate'],
  sh30: ['The State House, 11 November 2025', 'https://statehouse.gov.ng/president-tinubu-congratulates-emir-of-ilorin-dr-sulu-gambari-on-the-30th-anniversary-of-his-ascension-to-the-throne/'],
  sh31: ['The State House, 11 November 2026', 'https://statehouse.gov.ng/president-tinubu-hails-emir-of-ilorin-dr-ibrahim-sulu-gambari-on-his-31st-anniversary-on-the-throne/'],
  buk: ['Daily Trust, on the Bayero University chancellorship', 'https://dailytrust.com/?p=1394973'],
  acw: ['A Common Word, list of signatories', 'https://www.acommonword.com/signatories/'],
  uni30: ['University of Ilorin, 30th anniversary message', 'https://www.unilorin.edu.ng/egbewole-greets-emir-on-30th-coronation-anniversary/'],
  uni50: ['University of Ilorin, on the visit to the palace', 'https://www.unilorin.edu.ng/?p=35955'],
  tvc66: ['TVC News, 1 October 2026', 'https://www.tvcnews.tv/nigeria-at-66-emir-of-ilorin-says-diversity-must-unite-not-divide-nigerians/'],
  prn: ['PRNigeria, 26 November 2026', 'https://prnigeria.com/2026/11/26/emir-ilorin-mourns-two-senior/'],
};

// Caption, alt text and focal point. Credit and licence come from photos.json.
export const PHOTOS = {
  horseman: ['At the palace gate', 'A horseman in red robes and turban driving a white carriage past the white and green palace at Ilorin', 'The Emir’s horseman drives a carriage past the palace during the Ilorin Durbar, June 2025.', '50% 40%'],
  carriage: ['Under the umbrella', 'Attendants in red turbans around a horse carriage shaded by a large tasselled umbrella', 'The Emir’s horse carriage and its attendants during the Ilorin Durbar, June 2025.', '40% 50%'],
  riders: ['The riders', 'Three horsemen in bright patterned robes and turbans, one holding a sword across his chest', 'Horsemen at the Ilorin Durbar, June 2025.', '60% 35%'],
  guards: ['The old guard', 'Palace guards in red, green and yellow robes and turbans seen from behind and in profile', 'Old palace guards during the Ilorin Durbar, June 2025.', '50% 40%'],
  greeting: ['The salute', 'A horseman in a dark indigo turban and embroidered robe pointing from the saddle', 'A Durbar rider in Ilorin, August 2019. The photographer titled the picture “Greeting to the king”.', '50% 25%'],
  drum: ['The beat', 'A hand resting on the red skin of a round yellow drum', 'Drummers during the Ilorin Durbar, June 2025.', '50% 50%'],
  'durbar-street': ['Walking in', 'Men in striped robes and turbans walking towards the arcaded palace front', 'The Ilorin Emirate Durbar, June 2025.', '50% 60%'],
  sword: ['Silver and indigo', 'A hand with a ring gripping the silver hilt of a sword over embroidered indigo cloth', 'A rider holding his sword during the Ilorin Durbar, June 2025.', '50% 50%'],
  aerial: ['Mosque and palace', 'Ilorin Central Mosque with its gold dome and minarets, the palace and the city behind, seen from the air', 'Ilorin Central Mosque and the Emir’s palace from the air.', '50% 55%'],
  palace: ['The long view', 'The wide white front of the palace at the end of an empty forecourt', 'The palace of the Emir of Ilorin, September 2019.', '50% 60%'],
  mosque: ['Four minarets', 'The minarets and domes of Ilorin Central Mosque against a blue sky', 'Ilorin Central Mosque, April 2021.', '50% 70%'],
  seat: ['The royal seat', 'Two embroidered cushions standing on a patterned carpet in front of a draped seat', 'The royal seat of the Ilorin Emirate, covered, as it is whenever the Emir is absent. November 2025.', '50% 60%'],
  kakaki: ['Kakaki', 'A long metal trumpet standing upright in a courtyard', 'The kakaki, a metal trumpet blown to open and close important occasions in the emirate.', '50% 60%'],
  tambari: ['Tambari', 'An old wooden kettledrum laced with rope', 'A tambari drum of the Ilorin Emirate, November 2025.', '50% 50%'],
  gate: ['His father’s gate', 'Ilorin Central Mosque behind the ornamental Sheikh Sulu Gambari Gate', 'The Sheikh Sulu Gambari Gate at Ilorin Central Mosque, named for the ninth Emir.', '50% 60%'],
  market: ['The market, 1951', 'Black and white photograph of a cyclist crossing the Ilorin marketplace, a goat beside them and the palace gate in the distance', 'Ilorin marketplace in front of a gate to the Emir’s palace, photographed by Lorenzo Dow Turner in 1951.', '40% 60%'],
  abdulkadir: ['His grandfather', 'Black and white portrait of Emir Abdulkadir in white robes and turban, an attendant behind him', 'Abdulkadir, the eighth Emir of Ilorin and Ibrahim Sulu-Gambari’s maternal grandfather, photographed by E. H. Duckworth.', '50% 25%'],
  trumpet: ['Above the crowd', 'A man in purple robes blowing a long trumpet upward against a blue sky', 'A trumpeter on the march to the race course during the Ilorin Durbar, June 2025.', '65% 60%'],
  'young-guards': ['Dressing for the parade', 'Young palace guards in red, yellow and green robes standing in a doorway', 'Young palace guards dressing for the Durbar parade, June 2025.', '50% 50%'],
};

export const CHAPTERS = [
  { id: 'roots', year: '1940', name: 'Roots', teaser: 'Born into the house of Alimi', photo: 'market',
    lead: 'A prince on both sides: grandson of one Emir, first son of another.',
    events: [
      ['22 Apr 1940', 'Born in Ilorin', 'Ibrahim Kolapo Sulu-Gambari is born on a Monday, the first child of his parents. His father, then a prince, would become the ninth Emir. His mother was the eldest daughter of the eighth, Abdulkadir.', ['imam84', 'dt80']],
      ['The line', 'From Shehu Alimi', 'The family descends from Sheikh Alimi, the scholar from whom the emirate traces its ruling house. The seventh Emir, Shuaibu Bawa, was his great-grandfather through both parents.', ['dt80', 'wiki']],
    ] },
  { id: 'scholar', year: '1953', name: 'Scholar', teaser: 'From Omu-Aran to the Middle Temple', photo: 'emir-02',
    lead: 'Omu-Aran, Offa, Rutland, London. Then home, with the law.',
    events: [
      ['1953 to 1956', 'Native Authority School, Omu-Aran', 'His schooling begins in Omu-Aran, in what is now Kwara State.', ['blerf', 'wiki']],
      ['1956 to 1960', 'Offa Grammar School', 'He moves to Offa for his secondary education and finishes in the year of Nigeria’s independence.', ['blerf', 'wiki']],
      ['1961 to 1963', 'Oakham and Westminster', 'In England he attends Oakham School in Rutland, then the City of Westminster College in London.', ['blerf', 'wiki']],
      ['1960s', 'Middle Temple, London University, Law School', 'He trains at the Middle Temple and studies law at the University of London, then completes his training at the Nigerian Law School. The sources disagree on the exact years, so none is given here.', ['blerf', 'wiki']],
      ['1966 and 1967', 'Two portraits', 'A local newspaper later published portraits of him in a graduate’s cap, dated 1966, and in a barrister’s wig, dated 1967. The Durbar committee’s profile has him called to the bar in 1968.', ['four', 'durE']],
    ] },
  { id: 'solicitor', year: '1976', name: 'Solicitor', teaser: 'Solicitor-General of Gongola State', photo: 'emir-01',
    lead: 'Public service first, in the north-east, a long way from the palace.',
    events: [
      ['1976', 'Solicitor-General, Gongola State', 'He serves as Permanent Secretary and Solicitor-General of Gongola, the state later divided into Adamawa and Taraba.', ['blerf', 'imam84']],
    ] },
  { id: 'judge', year: '1977', name: 'Judge', teaser: 'Eighteen years on the bench', photo: 'emir-03',
    lead: 'Eighteen years on the bench, twelve of them at the Court of Appeal.',
    events: [
      ['1977', 'Acting judge in three states', 'He sits as acting judge in the High Courts of Bauchi, Borno and Gongola.', ['blerf']],
      ['1978 to 1983', 'High Court of Borno State', 'His official residence in Maiduguri becomes known as an “Ilorin Embassy”, open to students and travellers from home.', ['blerf', 'imam84']],
      ['1983', 'Court of Appeal', 'He is made a Justice of the Court of Appeal, sitting first in the Ibadan Division.', ['blerf', 'imam84']],
      ['To 1995', 'Presiding Justice, Lagos', 'He goes on to preside over the Lagos Division, the post he gives up to take the throne.', ['wiki', 'imam84']],
    ] },
  { id: 'ciroma', year: '1984', name: 'Ciroma', teaser: 'Turbaned by his father', photo: 'guards',
    lead: 'A title from his father, held alongside the robes of a judge.',
    events: [
      ['1984', 'Ciroman Ilorin', 'His father, Emir Zulkarnaini Muhammadu Gambari, turbans him as Ciroma of Ilorin while he is still a serving appeal judge.', ['dt80', 'wiki']],
      ['1992', 'The ninth Emir dies', 'His father’s reign, begun in 1959, comes to an end. The throne passes to his maternal uncle, Aliyu Abdulkadir.', ['imam84', 'wikiEmirate']],
    ] },
  { id: 'emir', year: '1995', name: 'Emir', teaser: 'The eleventh on the throne', photo: 'emir-04',
    lead: 'Appointed on a Monday in August. Crowned on the eleventh of the eleventh.',
    events: [
      ['28 Aug 1995', 'The eleventh Emir', 'Eleven days after the death of his uncle, his appointment is announced. He leaves the Court of Appeal. A 2024 tribute describes him as the first university graduate to sit on the throne.', ['imam84', 'dt80']],
      ['11 Nov 1995', 'The coronation', 'He is crowned in Ilorin. The date is kept every year as the anniversary of the reign.', ['dt80', 'sh31']],
      ['2001 to 2015', 'Chancellor at Awka', 'For fourteen years he is Chancellor of Nnamdi Azikiwe University in Anambra State, before moving to the University of Agriculture, Makurdi.', ['dt80', 'buk']],
      ['2006', 'Eleven titles', 'On his eleventh anniversary he turbans eleven people. Among them are Bukola Saraki, as Turaki, and his own eldest son, Abubakar Bature, as Ciroma.', ['wiki']],
      ['13 Oct 2007', 'A Common Word', 'He is listed among the 138 original Muslim signatories of an open letter to the leaders of the world’s churches. The list gives his judicial title, not his crown.', ['acw', 'wiki']],
      ['2012', 'The mosque renewed', 'He leads the renovation of Ilorin Central Mosque, built under his father, with the support of the state government.', ['dt80']],
    ] },
  { id: 'now', year: '2026', name: 'Now', teaser: 'Thirty-one years and counting', photo: 'emir-38',
    lead: 'Still on the throne, still a chancellor, still asking for peace.',
    events: [
      ['2 Mar 2024', 'Chancellor at Kano', 'Bayero University, Kano, sets this date to install him as its fifth Chancellor.', ['buk', 'wiki']],
      ['11 Nov 2025', 'Thirty years', 'The thirtieth anniversary brings messages from the President, the Governor and the University of Ilorin, itself turning fifty.', ['sh30', 'uni30']],
      ['10 July 2026', 'A new Chief Imam', 'He turbans Sheikh Muhammad Bashir Dasuki, aged 42, as the thirteenth Chief Imam of Ilorin.', ['ci26', 'ci26b']],
      ['16 Sept 2026', 'A Sardauna', 'Governor AbdulRahman AbdulRazaq is turbaned Sardauna of Ilorin at the palace.', ['sa26']],
      ['1 Oct 2026', 'Nigeria at 66', 'His Independence Day message asks Nigerians to treat their diversity as a strength, and to live together in tolerance.', ['tvc66']],
      ['11 Nov 2026', 'Thirty-one years', 'President Tinubu marks the anniversary, recalling his service on the bench and as chairman of the state’s traditional rulers.', ['sh31']],
    ] },
];

export const NUMBERS = [
  ['11th', 'Emir of Ilorin, in a line that begins with the sons of Shehu Alimi', 'emirate.html#rulers'],
  ['{reign}', 'years on the throne, counted from 28 August 1995', 'story.html#emir'],
  ['12', 'years at the Court of Appeal, 1983 to 1995, the last of them presiding in Lagos', 'story.html#judge'],
  ['14', 'years as Chancellor of Nnamdi Azikiwe University, Awka, 2001 to 2015', 'offices.html#chancellor'],
  ['3', 'federal universities that have had him as Chancellor: Awka, Makurdi and Kano', 'offices.html#chancellor'],
  ['138', 'Muslim leaders and scholars who signed A Common Word in 2007, with him among them', 'story.html#emir'],
];

export const RULERS = [
  ['1', 'Abdusalami', 'son of Alimi', '1824 to 1842'],
  ['2', 'Shita', 'son of Alimi', '1842 to 1860'],
  ['3', 'Zubayru', 'son of Abdusalami', '1860 to 1868'],
  ['4', 'Aliyu', 'son of Shita', '1868 to 1891'],
  ['5', 'Moma', 'son of Zubayru', '1891 to 1896'],
  ['6', 'Sulaymanu', 'son of Aliyu', '1896 to 1914'],
  ['7', 'Shuaibu Bawa', 'son of Zubayru', '1915 to 1919'],
  ['8', 'Abdulkadir', 'son of Shuaibu Bawa', '1920 to 1959'],
  ['9', 'Zulkarnaini Gambari', 'grandson of Shuaibu Bawa', '1959 to 1992'],
  ['10', 'Aliyu', 'son of Abdulkadir', '1992 to 1995'],
  ['11', 'Ibrahim Sulu-Gambari', 'son of Zulkarnaini', '1995 to today'],
];

export const HISTORY = [
  ['Before 1800', 'The sharpening stone', 'Tradition holds that the town takes its name from a stone where hunters sharpened their blades. A hermit named Ojo Isekuse lived beside it, then the family of Asaju. Bariba settlers came and went. By the start of the nineteenth century Yoruba, Fulani and Hausa families lived side by side.', ['wikiEmirate']],
  ['About 1810', 'Afonja, Solagberu and Alimi', 'Afonja, a warlord of Oyo, breaks with his king and makes Ilorin his base. He seeks help from Solagberu, a powerful Muslim chief of the town, and from Salih Janta, the travelling scholar remembered as Shehu Alimi. Together they hold off the forces of Oyo.', ['wikiEmirate', 'kogi']],
  ['Early 1800s', 'The first four Baloguns', 'When the Nupe commander Majia marches on Ilorin, four contingents meet him: Hausa, Fulani, and two of Yoruba. Their leaders become the first Baloguns. One paper dates the attack to about 1808.', ['ijoh', 'durJ']],
  ['From the 1820s', 'An emirate', 'Shehu Alimi never takes the title of Emir. After his death his son Abdusalami does, and Ilorin joins the Sokoto Caliphate under Gwandu. Afonja is killed in the struggle for the town. Accounts differ on when Alimi died, from the early 1820s to 1831.', ['wikiEmirate', 'kogi']],
  ['1830s', 'The wards', 'The first Emir gives each Balogun political charge of a ward, as well as its soldiers. Each people keeps its own leaders under one throne. The pattern survives today.', ['ijoh', 'durH']],
  ['1838', 'Osogbo', 'After defeats at Ogbomosho and then Osogbo, where Ibadan wins, the emirate’s push to the south comes to an end.', ['wikiEmirate']],
  ['1800s', 'The market in people', 'The wars fed a trade in human beings. Ilorin was one of its great markets, sending captives north across the Sahara and later south to the coast.', ['wikiEmirate']],
  ['To 1891', 'The siege of Offa', 'Ilorin’s army, led by Balogun Karara, camps around Offa for years. The town falls in 1891.', ['kogi']],
  ['Feb 1897', 'The British attack', 'The Royal Niger Company shells the city on 15 February. Three days later Emir Sulaymanu signs a treaty that makes him its vassal.', ['kogi']],
  ['1900 to 1959', 'Under colonial rule', 'A British Resident arrives in 1900 and the old power of the Baloguns is broken. From 1919 Abdulkadir reigns for forty years, the longest of any Emir.', ['kogi', 'cor']],
  ['1967', 'Capital of a state', 'Kwara State is created with Ilorin as its capital. Reforms in the following years leave the emirate with the five local governments it has today.', ['cor', 'ti24']],
  ['Today', 'Between north and south', 'A largely Yoruba-speaking city with an emirate at its heart, Ilorin is often described as the gateway between northern and southern Nigeria.', ['wikiEmirate', 'dt80']],
];

export const OFFICES = [
  { id: 'throne', name: 'The throne', rows: [
    ['1995 to today', 'Emir of Ilorin', 'Eleventh of the line', ['dt80']],
    ['1995 to today', 'Chairman, Kwara State Council of Chiefs', 'Also reported as the Council of Traditional Rulers', ['wiki', 'uni50']],
    ['1984', 'Ciroma of Ilorin', 'Turbaned by his father', ['dt80']] ] },
  { id: 'bench', name: 'The bench', rows: [
    ['To 1995', 'Presiding Justice, Court of Appeal', 'Lagos Division', ['wiki', 'imam84']],
    ['From 1983', 'Justice, Court of Appeal', 'Ibadan Division, then Lagos', ['blerf', 'imam84']],
    ['1978 to 1983', 'Judge, High Court of Borno State', 'Maiduguri', ['blerf']],
    ['1977', 'Acting Judge, High Courts', 'Bauchi, Borno and Gongola', ['blerf']],
    ['1976', 'Permanent Secretary and Solicitor-General', 'Gongola State', ['blerf']] ] },
  { id: 'chancellor', name: 'The gown', rows: [
    ['From 2024', 'Chancellor, Bayero University, Kano', 'The fifth', ['buk', 'sh30']],
    ['From 2015', 'Chancellor, University of Agriculture, Makurdi', 'Benue State', ['dt80', 'buk']],
    ['2001 to 2015', 'Chancellor, Nnamdi Azikiwe University, Awka', 'Anambra State', ['dt80']] ] },
  { id: 'honours', name: 'Honour & service', rows: [
    ['National honour', 'Commander of the Order of the Federal Republic', 'CFR', ['imam84', 'uni30']],
    ['2007', 'Signatory, A Common Word', 'One of 138', ['acw']],
    ['2014', 'Delegate, National Conference', 'He later urged that its report be implemented', ['dt80']],
    ['Founder', 'Shehu Alimi Foundation for Peace and Development', 'Run by an eleven-member committee', ['dt80']],
    ['Earlier', 'National Vice-Chairman, Nigerian Football Association', 'He also listed lawn tennis among his pastimes', ['acw', 'blerf']] ] },
];

// Reported in our own words; the one short quotation is marked.
export const TRIBUTES = [
  { text: '“…a man of honour and dignity.”', who: 'Bola Ahmed Tinubu', role: 'President of Nigeria', date: '11 November 2025', src: 'sh30', quote: true },
  { text: 'Credited him with building a more united emirate in a city of many peoples, and called his reign peaceful and progressive.', who: 'AbdulRahman AbdulRazaq', role: 'Governor of Kwara State', date: '26 April 2020', src: 'dt80' },
  { text: 'Said more than ten universities had opened across Kwara during the reign, and described him as a father to all.', who: 'Wahab Egbewole, SAN', role: 'Vice-Chancellor, University of Ilorin', date: '11 November 2025', src: 'uni30' },
  { text: 'Saw in the Bayero appointment a recognition of his leadership and of a long commitment to education.', who: 'Abdul-Rasheed Na’Allah', role: 'Vice-Chancellor, University of Abuja', date: 'February 2024', src: 'buk' },
  { text: 'Thanked the Emir for giving the University a calm and supportive home, and Ilorin for a name it carries with pride.', who: 'Jacob Abiodun Aluko', role: 'Chairman of Council, University of Ilorin', date: '24 November 2025', src: 'uni50' },
  { text: 'Recalled a judge’s house in Maiduguri that took in students from Ilorin, and a host who was always glad to see them.', who: 'Yusuf Bolakale Lawal', role: 'Former president, Third Estate Group', date: '22 April 2024', src: 'imam84' },
];

export const MESSAGES = [
  ['26 Nov 2026', 'On loss', 'Mourning the Balogun Gambari and the Daudu of Bode Saadu, he asked their families to stay united and steadfast in prayer.', ['prn']],
  ['1 Oct 2026', 'On Nigeria at 66', 'He asked citizens to see the country’s diversity as strength, and to renew their commitment to building it.', ['tvc66']],
  ['24 Nov 2025', 'On learning', 'Receiving the University of Ilorin at the palace, he praised an institution whose achievements speak for it, and recalled the scholarship of Sheikh Alimi.', ['uni50']],
];

export const LATELY = [
  ['12 December 2026', 'A doctorate for the Chief Imam', 'The Emir congratulates Sheikh Dasuki on an honorary degree from Kwara State University.', ['kw26']],
  ['4 December 2026', 'The first Sarauniya', 'The President congratulates Hajiya Bola Shagaya, turbaned as the first Sarauniya of Ilorin.', ['bs26']],
  ['26 November 2026', 'Two elders mourned', 'The Emir mourns the Balogun Gambari, second-ranking member of the Emirate Council, who died at 96, and the Daudu of Bode Saadu, his uncle.', ['prn']],
  ['11 November 2026', 'Thirty-one years crowned', 'The President congratulates him on the anniversary and commends his work for peace in Ilorin and beyond.', ['sh31']],
  ['16 September 2026', 'The Sardauna of Ilorin', 'Governor AbdulRazaq is turbaned at the palace, with the Vice President leading the guests.', ['sa26']],
  ['10 July 2026', 'The thirteenth Chief Imam', 'Sheikh Muhammad Bashir Dasuki is turbaned at 42.', ['ci26', 'ci26b']],
];

export const QUESTIONS = [
  { q: 'Who is the Emir of Ilorin?', a: 'Alhaji (Dr) Ibrahim Kolapo Sulu-Gambari, CFR. He is the eleventh Emir and has been on the throne since 1995.', tags: 'name current king ruler monarch', sources: ['dt80'] },
  { q: 'When was he born?', a: 'On Monday 22 April 1940, in Ilorin.', tags: 'age birthday old birth', sources: ['imam84', 'dt80'] },
  { q: 'When did he become Emir?', a: 'His appointment was announced on 28 August 1995 and he was crowned on 11 November 1995. The anniversary is celebrated on the November date.', tags: 'throne coronation crowned ascended accession reign year', sources: ['dt80', 'imam84'] },
  { q: 'What did he do before the throne?', a: 'He was a lawyer and a judge: Solicitor-General of Gongola State, a High Court judge in Borno, and from 1983 a Justice of the Court of Appeal. He was presiding over its Lagos Division when he was appointed Emir.', tags: 'job career work law lawyer judge court justice', sources: ['blerf', 'imam84'] },
  { q: 'Who were his parents?', a: 'His father was Zulkarnaini Muhammadu Gambari, the ninth Emir. His mother was the eldest daughter of Abdulkadir, the eighth Emir.', tags: 'father mother family grandfather royal', sources: ['imam84'] },
  { q: 'Who was Emir before him?', a: 'Aliyu Abdulkadir, his maternal uncle, who reigned from 1992 until his death in August 1995.', tags: 'predecessor previous uncle tenth', sources: ['imam84', 'wikiEmirate'] },
  { q: 'Where did he study?', a: 'In Omu-Aran and Offa, then at Oakham School and the City of Westminster College in England. He studied law at the Middle Temple and the University of London, and finished at the Nigerian Law School.', tags: 'school education university college degree london', sources: ['blerf', 'wiki'] },
  { q: 'Which universities has he been Chancellor of?', a: 'Nnamdi Azikiwe University, Awka, from 2001 to 2015; then the University of Agriculture, Makurdi; and now Bayero University, Kano.', tags: 'chancellor buk unizik bayero education', sources: ['dt80', 'buk'] },
  { q: 'Who was Shehu Alimi?', a: 'Salih Janta, an Islamic scholar who settled in Ilorin in the early nineteenth century. The ruling house descends from him, though the first Emir was his son Abdusalami.', tags: 'founder history fulani scholar sheikh', sources: ['wikiEmirate', 'dt80'] },
  { q: 'What is the Ilorin Durbar?', a: 'A yearly procession of horsemen who ride out to pay homage to the Emir. The Emir revived it in 2018.', tags: 'festival horses parade eid sallah event photographs', sources: ['dur25', 'wikiDurbar'] },
  { q: 'Which heads of state has he received?', a: 'President Goodluck Jonathan in March 2014 and President Muhammadu Buhari in February 2019. Buhari had also come as a guest to the coronation in 1995 and as a candidate in 2015.', tags: 'president jonathan buhari visit meeting leader tinubu', sources: ['jon', 'bu19b', 'cor', 'bu15'] },
  { q: 'What has he achieved?', a: 'He led the rebuilding of Ilorin Central Mosque and Imam Gambari Mosque, revived the Durbar, served as Chancellor of three federal universities, and stepped into disputes in 2013, 2015 and 2021.', tags: 'achievement record legacy success impact', sources: ['mq10', 'rec25', 'dur25', 'dt80', 'recon', 'of21'] },
  { q: 'What does the emirate comprise?', a: 'Ilorin town and ten districts, named in the constitution of its descendants’ union. Today they fall within five local governments: Asa, Ilorin East, Ilorin South, Ilorin West and Moro.', tags: 'area district local government map territory size towns', sources: ['iedC', 'iedU'] },
  { q: 'Who are the four Baloguns?', a: 'The Baloguns Gambari, Fulani, Alanamu and Ajikobi. Their forebears commanded the first army of Ilorin, and each heads a ward of the city.', tags: 'balogun war chief ward gambari fulani alanamu ajikobi', sources: ['ijoh', 'durH'] },
  { q: 'Who are the kingmakers?', a: 'Seven people, by the Durbar committee’s list: the Magajin Gari, the four Baloguns, the Magaji Aare and the Chief Imam. Wikipedia names the Baba Isale instead of the Magajin Gari.', tags: 'kingmaker choose select council elect succession', sources: ['durH', 'wikiEmirate'] },
  { q: 'Is this an official website?', a: 'No. It is an independent website about the Emir, built from published sources. It does not speak for the palace or the Emirate Council.', tags: 'official palace contact real author who made', sources: [] },
  { q: 'Where do the pictures come from?', a: 'From newspapers, broadcasters and public posts, each credited to whoever published it and linked to the original. The city and Durbar pictures are from Wikimedia Commons. If a picture is yours, ask and it will be credited differently or taken down.', tags: 'photo picture image credit copyright remove', sources: [] },
];
SOURCES.four = ['Royal News, 14 May 2021', 'https://royalnews.com.ng/4-most-amazing-pictures-of-emir-of-ilorin/'];
SOURCES.wikiDurbar = ['Wikimedia Commons, Ilorin Emirate Durbar', 'https://commons.wikimedia.org/wiki/File:Ilorin_Emirate_Durbar.jpg'];
