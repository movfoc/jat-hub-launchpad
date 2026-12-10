const unitsPerMetre = 390 / 13.4;
const tableHeight = 4 * 0.3048 * unitsPerMetre;
const tableWidth = 6 * 0.3048 * unitsPerMetre;
const centralColumnPositions = [707, 707 + tableHeight, 865, 865 + tableHeight];
const tablePositions = [
  ...Array.from({ length: 6 }, (_, column) => ({ zone: "top", row: 0, x: 630 + column * 64, y: 198, rotated: false })),
  ...Array.from({ length: 7 }, (_, row) => ({ zone: "left", row: row + 1, x: 610, y: 270 + row * 64, rotated: true })),
  ...Array.from({ length: 24 }, (_, index) => ({ zone: "centre", row: Math.floor(index / 4) + 1, x: centralColumnPositions[index % 4] ?? 707, y: 285 + Math.floor(index / 4) * 70, rotated: true })),
  ...Array.from({ length: 7 }, (_, row) => ({ zone: "right", row: row + 1, x: 1017, y: 270 + row * 64, rotated: true })),
  { zone: "singing-facing", row: 7, x: 707 + tableHeight - tableWidth / 2, y: 697, rotated: false },
  { zone: "singing-facing", row: 7, x: 865 + tableHeight - tableWidth / 2, y: 697, rotated: false },
  { zone: "booth-replacement", row: 1, x: 492, y: 954 - tableHeight - 2 * tableWidth - 2, rotated: true },
  { zone: "booth-replacement", row: 2, x: 492, y: 954 - tableHeight - tableWidth - 1, rotated: true },
  { zone: "booth-replacement", row: 3, x: 492, y: 954 - tableHeight, rotated: false },
  { zone: "booth-replacement", row: 3, x: 492 + tableWidth, y: 954 - tableHeight, rotated: false },
];

export const tableAllocations = [
  { tableNumbers: [1], party: "Surrey Sport Park" },
  { tableNumbers: [2], party: "Game Design Course" },
  { tableNumbers: [3], party: "Computer Society" },
  { tableNumbers: [4], party: "Roblox society" },
  { tableNumbers: [5], party: "BakerEgg" },
  { tableNumbers: [6], party: "MaliMaly Durian" },
  { tableNumbers: [7], party: "Sport in mind" },
  { tableNumbers: [8], party: "Oakleaf Enterprise" },
  { tableNumbers: [9], party: "Eikon Charity" },
  { tableNumbers: [10], party: "One You Surrey" },
  { tableNumbers: [11], party: "The Vine Centre" },
  { tableNumbers: [12], party: "Karate for Mental Health CIC" },
  { tableNumbers: [13], party: "Guildford Borough Council" },
  { tableNumbers: [14], party: "Herballife" },
  { tableNumbers: [15], party: "Surrey Business School" },
  { tableNumbers: [16, 17], party: "Chess Society" },
  { tableNumbers: [18], party: "OUGH IN" },
  { tableNumbers: [19], party: "Kim Barden Therapies" },
  { tableNumbers: [20], party: "Cotton Puff Charms" },
  { tableNumbers: [21], party: "Chellie (Jewelry)" },
  { tableNumbers: [22], party: "Beyond the Map" },
  { tableNumbers: [23], party: "Iman Crafted" },
  { tableNumbers: [24], party: "Merry Sparkle Jewelry" },
  { tableNumbers: [25], party: "Jolly Little Finds" },
  { tableNumbers: [26], party: "BeeLieve Foundation" },
  { tableNumbers: [27], party: "MYRN silk" },
  { tableNumbers: [28], party: "Sacred Sounds" },
  { tableNumbers: [29], party: "Pokemon TCG" },
  { tableNumbers: [30], party: "East to West Charity" },
  { tableNumbers: [31], party: "Coco Treasure" },
  { tableNumbers: [32], party: "Crochet by Libby" },
  { tableNumbers: [33], party: "Yusumi Bake" },
  { tableNumbers: [34], party: "NHS" },
  { tableNumbers: [35], party: "Honey Honey Bee" },
  { tableNumbers: [36], party: "Xander’s Soap" },
  { tableNumbers: [37], party: "First Love Surrey Society" },
  { tableNumbers: [38], party: "Farrbetterclothing" },
  { tableNumbers: [39], party: "Summer’s Cafe" },
  { tableNumbers: [40], party: "Just Right 啱啱好" },
  { tableNumbers: [41, 42], party: "Soulful Moment" },
  { tableNumbers: [43], party: "Crafting Smiles" },
  { tableNumbers: [44], party: "Terance Balloon" },
  { tableNumbers: [45], party: "Fundraising Table" },
  { tableNumbers: [46], party: "JatPoint" },
  { tableNumbers: [47, 48, 49, 50], party: "Tree of Life" },
  { tableNumbers: [51, 52], party: "Panel / Stag TV" },
  { tableNumbers: [53, 54], party: "JatHub CIC" },
] as const;
const tableAssignments = new Map(tableAllocations.flatMap(({ tableNumbers, party }) => tableNumbers.map(tableNumber => [tableNumber, party] as const)));

const tables = tablePositions.map((position, index) => ({
  ...position, id: index + 1,
  width: position.rotated ? tableHeight : tableWidth,
  height: position.rotated ? tableWidth : tableHeight,
  assignedTo: tableAssignments.get(index + 1) ?? null,
}));
const presentationTables = [490, 605].map((x, index) => ({
  id: tables.length + index + 1, x, y: 76, width: tableWidth, height: tableHeight,
  zone: "presentation", assignedTo: tableAssignments.get(tables.length + index + 1) ?? null,
}));
const registrationTables = [866, 866 + tableWidth].map((x, index) => ({
  id: tables.length + presentationTables.length + index + 1, x, y: 954 - tableHeight,
  width: tableWidth, height: tableHeight, zone: "registration", assignedTo: tableAssignments.get(tables.length + presentationTables.length + index + 1) ?? null,
}));
const flowStart = { x: 866 + tableWidth * 1.5, y: 865 };
const flowLeftAisle = { x: 680, y: 840 };
const flowLowerTurn = { x: 845, y: 760 };

export const youthFloorPlan = {
  unitsPerMetre,
  courtDimensions: { lengthMetres: 13.4, widthMetres: 6.1, width: 390, height: 6.1 * unitsPerMetre },
  tableDimensions: { lengthFeet: 6, widthFeet: 4, width: 6 * 0.3048 * unitsPerMetre, height: 4 * 0.3048 * unitsPerMetre },
  audienceCapacity: null,
  illustrativeSeating: { rows: 10, columns: 15 },
  screen: { x: 440, y: 39, width: 260, height: 10 },
  presentationTables,
  marketplace: { x: 595, y: 152, width: 472, height: 582 },
  singingDancing: { x: 595, y: 734, width: 472, height: 6.1 * unitsPerMetre },
  entrance: { x: 974, y: 944, width: 100 },
  photoBooth: { x: 492 + tableWidth + tableWidth, y: 864, width: 70, height: 90 },
  registrationTables,
  yogaMats: Array.from({ length: 10 }, (_, index) => ({ x: 155 + (index % 5) * 51, y: 620 + Math.floor(index / 5) * 27, width: 34, height: 20 })),
  waitingPoints: [
    { courtId: "pickleball-basketball", courtNumber: "04", x: 488, y: 274, width: 90, height: 50 },
    { courtId: "badminton", courtNumber: "03", x: 488, y: 468, width: 90, height: 50 },
    { courtId: "yoga", courtNumber: "02", x: 488, y: 662, width: 90, height: 50 },
  ],
  marketplaceFlow: {
    start: flowStart, leftAisle: flowLeftAisle, lowerTurn: flowLowerTurn, end: { x: 985, y: 260 },
    path: `M ${flowStart.x} ${flowStart.y} H 705 Q ${flowLeftAisle.x} ${flowStart.y} ${flowLeftAisle.x} ${flowLeftAisle.y} V 270 Q 680 245 705 245 H 795 Q 820 245 820 270 V 735 Q 820 ${flowLowerTurn.y} ${flowLowerTurn.x} ${flowLowerTurn.y} H 960 Q 985 760 985 735 V 260`,
  },
  courts: [
    { id: "pickleball-basketball", name: "Pickleball & basketball shooting", y: 152, changeover: { time: "15:00", activity: "Basketball shooting" }, detail: "Court 4 · Pickleball, changing to basketball shooting after 3:00 PM." },
    { id: "badminton", name: "Badminton", y: 346, detail: "Court 3 · Active badminton court." },
    { id: "yoga", name: "Interactive Area", y: 540, detail: "Court 2 · Interactive Area with 10 yoga mats." },
    { id: "audience", name: "Audience seating", y: 734, detail: "Court 1 · Audience seating facing the top-centre wall-mounted screen. Seating positions are indicative; capacity is not specified." },
  ],
  tables,
  tableAllocations,
  allTables: [...tables, ...presentationTables, ...registrationTables],
};
