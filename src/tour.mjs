// The walk: [id, place, title, text, picture, 3D view (camera x,y,z then the point it looks at), indoors?]
// Text says only what the pictures show or what the site already cites.
export const STOPS = [
  ['air', 'Both', 'Side by side', 'The Central Mosque stands on the left and the Emir’s palace closes the square ahead. One road runs between them.', 'aerial', [62, 62, 128, -2, 8, -14]],
  ['front', 'Palace', 'The palace front', 'A long white wall of pointed arches, trimmed in green. The gold words over the gate are from the Quran: a greeting of peace from a merciful Lord.', 'tour-front', [30, 7, -8, 30, 11, -62]],
  ['hall', 'Palace', 'Shehu Abdulkadir Hall', 'Past the gate is an inner court, and a hall with a name the eighth Emir also bore.', 'tour-hall', [21, 4.5, -80, 29, 4.6, -100]],
  ['throne', 'Palace', 'The painted arch', 'Inside, carved chairs stand before a painted arch in pink, gold and stone.', 'tour-throne', [30, 4, -88, 30, 3.5, -101], true],
  ['light', 'Palace', 'Under the chandelier', 'Crystal tiers hang from a yellow ceiling, edged in red.', 'tour-chandelier', [34, 4, -87, 30, 5, -101], true],
  ['stables', 'Palace', 'The stables', 'Horses are kept at the palace, in plain block stalls out of the sun.', 'tour-stable', [57, 7, -78, 67, 2, -92]],
  ['gate', 'Mosque', 'Sheikh Alimi Gate', 'Gate 1 of the mosque is named for Sheikh Alimi, whose family has ruled since the first Emir.', 'tour-gate', [23, 6, 52, 3, 5.4, 42]],
  ['court', 'Mosque', 'The mosque court', 'Palms, clipped hedges and four minarets. The main dome is gold, over grey half-domes.', 'tour-court', [-42, 5, 58, -42, 17, -2]],
  ['arcade', 'Mosque', 'The shaded side', 'Striped arches run along the east side, with sago palms in front.', 'tour-arcade', [-3, 5.5, 20, -20, 5, 1]],
  ['door', 'Mosque', 'The carved door', 'Wooden stars on the leaves, and a verse about those who tend the mosques of God above them.', 'tour-door', [-42, 4, 34, -42, 4, 22], true],
  ['lantern', 'Mosque', 'The brass lantern', 'A pierced lantern hangs from a ceiling painted with leaves.', 'tour-lantern', [-42, 5, 31, -42, 8, 22], true],
  ['library', 'Mosque', 'The library', 'Shelves of scholarship under a panel of blue and gold lettering. The Emir opened the library in August 2020.', 'tour-library', [-30, 5, 36, -42, 5, 22], true],
];
