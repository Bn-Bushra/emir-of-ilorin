// The walk, in four chapters. The light moves from afternoon to sunset, one step with each chapter.
// A stop: [id, place, title, text, picture, 3D view (camera x,y,z then the point it looks at), way there from the stop before, indoors?]
// Text says only what the pictures show or what the site already cites. Every way was checked for walls by casting rays through the model.
export const CHAPTERS = [
  ['The square', [
    ['air', 'Both', 'Side by side', 'The Central Mosque stands on the left and the Emir’s palace on the right, facing west. One road runs between them.', 'aerial', [6.5, 62, 132.3, 33.1, 4, 37.8], []],
    ['kofar', 'Palace', 'Kofar Sheikh Alimi', 'A white gatehouse on the road west of the palace, with green bands, horned corners and a gold dome.', 'tour-kofar', [-75, 2.1, 91.8, -90.2, 4.6, 86.3], [[-18, 44, 136], [-48, 16, 122], [-62, 5, 106]]],
    ['beere', 'Palace', 'The house of Daudu Beere', 'Across the open ground, a red-brown house stands behind its long wall. The green sign reads Kofar Daudu Beere.', 'tour-beere', [10, 2.4, 127, 34, 4.2, 148.5], [[-58, 3.4, 102], [-34, 4, 111], [-8, 3.4, 121]]],
    ['front', 'Palace', 'The palace front', 'A long white wall of pointed arches, trimmed in green. The gold words over the gate are from the Quran: a greeting of peace from a merciful Lord.', 'tour-front', [22.1, 3.6, 80.9, 45.8, 5, 66.1], [[10, 3.4, 111], [15, 3.6, 95]]],
    ['pillars', 'Palace', 'The four pillars', 'Four carved posts stand inside a round green wall before the gate. The palace guide told reporters that an Emir set up one after each of four wars he won, and that drums hang on them.', 'tour-pillars', [46.4, 3.3, 67.2, 40.9, 0.5, 64.4], [[31, 3.6, 78], [41, 3.6, 73]]],
  ]],
  ['The palace', [
    ['hall', 'Palace', 'Shehu Abdulkadir Hall', 'Past the gate is an inner court, and a hall with a name the eighth Emir also bore.', 'tour-hall', [67, 2.42, 66.1, 86, 3.3, 73.3], [[49.5, 3, 66.3], [53.4, 2.5, 65.2], [58, 2.5, 64.3], [62.7, 2.5, 63.6]]],
    ['throne', 'Palace', 'The painted arch', 'Inside, carved chairs stand before a painted arch in pink, gold and stone.', 'tour-throne', [78.8, 2.6, 74.7, 85.9, 2.8, 74.1], [], true],
    ['light', 'Palace', 'Under the chandelier', 'Crystal tiers hang from a yellow ceiling, edged in red.', 'tour-chandelier', [80.3, 2.6, 76.8, 85.9, 3.4, 73.5], [], true],
    ['chambers', 'Palace', 'Shehu Shitta Chambers', 'Round green arches look down on the court, over the name in gold letters.', 'tour-chambers', [67, 2.4, 70, 73.4, 4, 82], [[74, 2.6, 71]]],
    ['villa', 'Palace', 'Sultan Saad Abubakar III Villa', 'A villa of pink stone behind the court, with balustrades, fan palms and one great dome. Its board carries the Sultan’s name.', 'tour-villa', [163, 2.6, 147, 184, 3.2, 159], [[66.5, 9, 70], [76, 24, 80], [112, 27, 116], [148, 11, 139]]],
    ['stables', 'Palace', 'The stables', 'Horses are kept behind the palace, in long, low ranges of stalls round an earth yard with big trees.', 'tour-stable', [241, 2, 121, 242.5, 1.4, 142], [[166, 12, 141], [196, 21, 128], [226, 14, 118]]],
  ]],
  ['The south lane', [
    ['shitta', 'Palace', 'Kofar Shitta', 'A leaning white arch over a blue steel gate closes the lane south of the palace.', 'tour-shitta', [50.5, 2, 88, 58.4, 4.4, 107.7], [[232, 16, 118], [180, 38, 112], [100, 34, 92], [58, 15, 78], [48, 4, 80]]],
    ['old', 'Palace', 'The old palace mosque', 'A small domed mosque behind its wall, painted to look like brick. The plaque over its door gives the year 1351 of the Hijra, about 1932.', 'tour-old', [46, 5.4, 96, 42, 3.6, 106], []],
  ]],
  ['The mosque', [
    ['gate', 'Mosque', 'Sheikh Alimi Gate', 'Gate 1 of the mosque is named for Sheikh Alimi, whose family has ruled since the first Emir.', 'tour-gate', [54, 2.4, 24.5, 40, 4.6, 16.5], [[43, 5, 84], [34, 4.5, 72], [36, 4, 56], [45, 3.6, 42]]],
    ['court', 'Mosque', 'The mosque court', 'Palms, clipped hedges and four minarets. The main dome is gold, over grey half-domes.', 'tour-court', [14, 3.4, 46, 2, 12, 11], [[51, 7, 28], [43, 15, 38], [28, 14, 41], [17, 8, 41]]],
    ['arcade', 'Mosque', 'The shaded side', 'Striped arches run along this side, with sago palms in front.', 'tour-arcade', [-10, 3, -40, 11, 6.5, -20], [[16.5, 8, 41], [28, 13, 37], [38, 13, 14], [42, 9, -8], [30, 7, -34], [9, 5, -43]]],
    ['door', 'Mosque', 'The carved door', 'Wooden stars on the leaves, and a verse about those who tend the mosques of God above them.', 'tour-door', [13.9, 3, 44.3, 7.4, 3.6, 27.5], [[9, 5, -43], [30, 7, -34], [42, 9, -8], [38, 13, 14], [28, 13, 37], [16.5, 7, 41.5]], true],
    ['lantern', 'Mosque', 'The brass lantern', 'A pierced lantern hangs from a ceiling painted with leaves.', 'tour-lantern', [12.1, 3, 41.3, 7.4, 6, 27.5], [], true],
    ['library', 'Mosque', 'The library', 'Shelves of scholarship under a panel of blue and gold lettering. The Emir opened the library in August 2020.', 'tour-library', [18.6, 3, 40.8, 7.4, 4, 27.5], [], true],
  ]],
];
export const STOPS = CHAPTERS.flatMap(([, stops]) => stops);
