const unitsPerMetre = 390 / 13.4;
const tableHeight = 4 * 0.3048 * unitsPerMetre;
const tableWidth = 6 * 0.3048 * unitsPerMetre;
const centralColumnPositions = [707, 707 + tableHeight, 865, 865 + tableHeight];
const tablePositions = [
  ...Array.from({ length: 6 }, (_, column) => ({ zone: "top", row: 0, x: 630 + column * 64, y: 198, rotated: false })),
  ...Array.from({ length: 7 }, (_, row) => ({ zone: "left", row: row + 1, x: 610, y: 270 + row * 64, rotated: true })),
  ...Array.from({ length: 24 }, (_, index) => ({ zone: "centre", row: Math.floor(index / 4) + 1, x: centralColumnPositions[index % 4] ?? 707, y: 285 + Math.floor(index / 4) * 70, rotated: true })),
  ...Array.from({ length: 7 }, (_, row) => ({ zone: "right", row: row + 1, x: 1017, y: 270 + row * 64, rotated: true })),
];

export const youthFloorPlan = {
  unitsPerMetre,
  courtDimensions: { lengthMetres: 13.4, widthMetres: 6.1, width: 390, height: 6.1 * unitsPerMetre },
  tableDimensions: { lengthFeet: 6, widthFeet: 4, width: 6 * 0.3048 * unitsPerMetre, height: 4 * 0.3048 * unitsPerMetre },
  chairCount: 150,
  screen: { x: 440, y: 39, width: 260, height: 10 },
  presentationTables: [{ x: 490, y: 76 }, { x: 605, y: 76 }],
  marketplace: { x: 595, y: 152, width: 472, height: 388 + 6.1 * unitsPerMetre },
  singingDancing: { x: 595, y: 734, width: 472, height: 6.1 * unitsPerMetre },
  entrance: { x: 974, y: 944, width: 100 },
  photoBooth: { x: 492, y: 806, width: 85, height: 90 },
  registration: { x: 905, y: 954 - tableHeight, width: tableWidth, height: tableHeight },
  yogaMats: Array.from({ length: 15 }, (_, index) => ({ x: 155 + (index % 5) * 51, y: 620 + Math.floor(index / 5) * 27, width: 34, height: 20 })),
  waitingPoints: [
    { courtId: "pickleball-basketball", courtNumber: "04", x: 488, y: 274, width: 90, height: 50 },
    { courtId: "badminton", courtNumber: "03", x: 488, y: 468, width: 90, height: 50 },
    { courtId: "yoga", courtNumber: "02", x: 488, y: 662, width: 90, height: 50 },
  ],
  marketplaceFlow: {
    start: { x: 985, y: 715 }, end: { x: 985, y: 260 },
    path: "M 985 715 H 700 Q 680 715 680 695 V 270 Q 680 245 705 245 H 795 Q 820 245 820 270 V 675 Q 820 700 845 700 H 960 Q 985 700 985 675 V 260",
  },
  courts: [
    { id: "pickleball-basketball", name: "Pickleball & basketball shooting", y: 152, detail: "Court 4 · Pickleball and basketball shooting activities." },
    { id: "badminton", name: "Badminton", y: 346, detail: "Court 3 · Active badminton court." },
    { id: "yoga", name: "Yoga & interactive games", y: 540, detail: "Court 2 · Yoga and interactive games with 15 mats." },
    { id: "audience", name: "Audience seating", y: 734, detail: "Court 1 · 150 audience chairs facing the top-centre wall-mounted screen." },
  ],
  tables: tablePositions.map((position, index) => ({
    ...position, id: index + 1,
    width: position.rotated ? tableHeight : tableWidth,
    height: position.rotated ? tableWidth : tableHeight,
    assignedTo: null,
  })),
};
