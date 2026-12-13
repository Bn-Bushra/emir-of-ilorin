// The walk: [id, place, title, text, picture, 3D view (camera x,y,z then the point it looks at), indoors?]
// Text says only what the pictures show or what the site already cites.
export const STOPS = [
  ['air', 'Both', 'Side by side', 'The Central Mosque stands on the left and the Emir’s palace on the right, facing west. One road runs between them.', 'aerial', [6.5, 62, 132.3, 33.1, 4, 37.8]],
  ['front', 'Palace', 'The palace front', 'A long white wall of pointed arches, trimmed in green. The gold words over the gate are from the Quran: a greeting of peace from a merciful Lord.', 'tour-front', [22.1, 3.6, 80.9, 45.8, 5, 66.1]],
  ['pillars', 'Palace', 'The four pillars', 'Four carved posts stand inside a round green wall before the gate. The palace guide told reporters that an Emir set up one after each of four wars he won, and that drums hang on them.', 'tour-pillars', [46.4, 3.3, 67.2, 40.9, 0.5, 64.4]],
  ['hall', 'Palace', 'Shehu Abdulkadir Hall', 'Past the gate is an inner court, and a hall with a name the eighth Emir also bore.', 'tour-hall', [68, 2.3, 71, 86.5, 3.6, 73.5]],
  ['throne', 'Palace', 'The painted arch', 'Inside, carved chairs stand before a painted arch in pink, gold and stone.', 'tour-throne', [78.8, 2.6, 74.7, 85.9, 2.8, 74.1], true],
  ['light', 'Palace', 'Under the chandelier', 'Crystal tiers hang from a yellow ceiling, edged in red.', 'tour-chandelier', [80.3, 2.6, 76.8, 85.9, 3.4, 73.5], true],
  ['stables', 'Palace', 'The stables', 'Horses are kept behind the palace, in long, low ranges of stalls round an earth yard with big trees.', 'tour-stable', [241, 2, 121, 242.5, 1.4, 142]],
  ['gate', 'Mosque', 'Sheikh Alimi Gate', 'Gate 1 of the mosque is named for Sheikh Alimi, whose family has ruled since the first Emir.', 'tour-gate', [53.4, 2.6, 23.0, 39.9, 4, 16.5]],
  ['court', 'Mosque', 'The mosque court', 'Palms, clipped hedges and four minarets. The main dome is gold, over grey half-domes.', 'tour-court', [-1.5, 5, 59.1, 1.2, 13, 11.2]],
  ['arcade', 'Mosque', 'The shaded side', 'Striped arches run along the east side, with sago palms in front.', 'tour-arcade', [38.1, 3.6, 7.7, 21.0, 4.6, 10.3]],
  ['door', 'Mosque', 'The carved door', 'Wooden stars on the leaves, and a verse about those who tend the mosques of God above them.', 'tour-door', [13.9, 3, 44.3, 7.4, 3.6, 27.5], true],
  ['lantern', 'Mosque', 'The brass lantern', 'A pierced lantern hangs from a ceiling painted with leaves.', 'tour-lantern', [12.1, 3, 41.3, 7.4, 6, 27.5], true],
  ['library', 'Mosque', 'The library', 'Shelves of scholarship under a panel of blue and gold lettering. The Emir opened the library in August 2020.', 'tour-library', [18.6, 3, 40.8, 7.4, 4, 27.5], true],
];
