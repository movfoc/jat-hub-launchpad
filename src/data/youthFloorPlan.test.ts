/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { youthFloorPlan } from "./youthFloorPlan";

test("marketplace contains original 44 plus four replacement and two singing-facing tables", () => assert.equal(youthFloorPlan.tables.length, 50));
test("photo booth is beside the L-shaped tables at the bottom-left of the singing area", () => {
  const booth = youthFloorPlan.photoBooth;
  const endTable = youthFloorPlan.tables.find(table => table.id === 50);
  assert.ok(endTable);
  if (!endTable) return;
  assert.equal(booth.x, endTable.x + endTable.width);
  assert.ok(booth.x >= youthFloorPlan.singingDancing.x);
  assert.ok(booth.x + booth.width < youthFloorPlan.singingDancing.x + youthFloorPlan.singingDancing.width / 2);
  assert.equal(booth.y + booth.height, 954);
  assert.ok(booth.y >= youthFloorPlan.singingDancing.y);
});
test("registration has two JatHub CIC tables against the wall without blocking the entrance", () => {
  assert.equal(youthFloorPlan.registrationTables.length, 2);
  youthFloorPlan.registrationTables.forEach(table => {
    assert.equal(table.assignedTo, "JatHub CIC");
    assert.ok(table.x >= youthFloorPlan.photoBooth.x + youthFloorPlan.photoBooth.width);
    assert.ok(table.x + table.width < youthFloorPlan.entrance.x);
    assert.equal(table.y + table.height, 954);
    assert.equal(table.width, youthFloorPlan.tableDimensions.width);
    assert.equal(table.height, youthFloorPlan.tableDimensions.height);
  });
});
test("four tables replace the previous booth footprint in an L shape", () => {
  const tables = youthFloorPlan.tables.filter(table => table.zone === "booth-replacement");
  assert.equal(tables.length, 4);
  assert.deepEqual(tables.map(table => table.id), [47, 48, 49, 50]);
  assert.equal(tables[0]?.x, tables[1]?.x);
  assert.equal(tables[1]?.x, tables[2]?.x);
  assert.equal(tables[2]?.y, tables[3]?.y);
  assert.equal((tables[2]?.x ?? 0) + (tables[2]?.width ?? 0), tables[3]?.x);
  assert.ok((tables[0]?.y ?? 0) < (tables[1]?.y ?? 0));
  assert.ok((tables[1]?.y ?? 0) < (tables[2]?.y ?? 0));
});
test("two additional tables sit below 34–35 and 36–37 facing singing", () => {
  const additions = youthFloorPlan.tables.filter(table => table.zone === "singing-facing");
  assert.equal(additions.length, 2);
  assert.deepEqual(additions.map(table => table.id), [45, 46]);
  [[34, 35], [36, 37]].forEach((ids, index) => {
    const pair = youthFloorPlan.tables.filter(table => ids.includes(table.id));
    const extra = additions[index];
    assert.ok(extra);
    if (!extra) return;
    assert.equal(pair.length, 2);
    assert.equal(extra.x + extra.width / 2, ((pair[0]?.x ?? 0) + (pair[1]?.x ?? 0) + (pair[1]?.width ?? 0)) / 2);
    assert.ok(pair.every(table => table.y + table.height < extra.y));
    assert.equal(extra.rotated, false);
    assert.ok(extra.y + extra.height <= youthFloorPlan.singingDancing.y);
  });
});
test("every table including presentation and registration has a unique consecutive number", () => {
  assert.equal(youthFloorPlan.allTables.length, 54);
  assert.deepEqual(youthFloorPlan.allTables.map(table => table.id), Array.from({length: 54}, (_, index) => index + 1));
  assert.deepEqual(youthFloorPlan.presentationTables.map(table => table.id), [51, 52]);
  assert.deepEqual(youthFloorPlan.registrationTables.map(table => table.id), [53, 54]);
});
test("yoga court 02 contains exactly 10 mats within its footprint", () => {
  assert.equal(youthFloorPlan.yogaMats.length, 10);
  youthFloorPlan.yogaMats.forEach(mat => {
    assert.ok(mat.x >= 85 && mat.x + mat.width <= 475);
    assert.ok(mat.y >= 540 && mat.y + mat.height <= 540 + youthFloorPlan.courtDimensions.height);
  });
});
test("courts 02, 03 and 04 have waiting points outside their bottom-right corners", () => {
  assert.deepEqual(youthFloorPlan.waitingPoints.map(point => point.courtNumber).sort(), ["02", "03", "04"]);
  youthFloorPlan.waitingPoints.forEach(point => {
    const court = youthFloorPlan.courts.find(item => item.id === point.courtId);
    assert.ok(court);
    if (!court) return;
    assert.ok(point.x > 475 && point.x + point.width < youthFloorPlan.marketplace.x);
    assert.ok(point.y >= court.y + youthFloorPlan.courtDimensions.height / 2);
    assert.ok(point.y + point.height <= court.y + youthFloorPlan.courtDimensions.height);
  });
});
test("S-shaped flow starts at bottom and ends at top", () => {
  const flow = youthFloorPlan.marketplaceFlow;
  assert.ok(flow.start.y > flow.end.y);
  assert.ok(flow.path.startsWith(`M ${flow.start.x} ${flow.start.y}`));
  assert.ok(flow.path.endsWith(`985 735 V ${flow.end.y}`));
});
test("S-shaped flow starts directly above registration table 54", () => {
  const table54 = youthFloorPlan.allTables.find(table => table.id === 54);
  assert.ok(table54);
  if (!table54) return;
  assert.equal(youthFloorPlan.marketplaceFlow.start.x, table54.x + table54.width / 2);
  assert.ok(youthFloorPlan.marketplaceFlow.start.y < table54.y);
});
test("S-shaped flow passes between tables 13 and 34", () => {
  const table13 = youthFloorPlan.allTables.find(table => table.id === 13);
  const table34 = youthFloorPlan.allTables.find(table => table.id === 34);
  assert.ok(table13 && table34);
  if (!table13 || !table34) return;
  const aisle = youthFloorPlan.marketplaceFlow.leftAisle;
  assert.ok(aisle.x > table13.x + table13.width);
  assert.ok(aisle.x < table34.x);
  assert.ok(aisle.y > table13.y + table13.height);
  assert.ok(youthFloorPlan.marketplaceFlow.path.includes(` ${aisle.x} ${aisle.y} V 270`));
});
test("S-shaped lower U-turn passes below table 46", () => {
  const table46 = youthFloorPlan.allTables.find(table => table.id === 46);
  assert.ok(table46);
  if (!table46) return;
  const turn = youthFloorPlan.marketplaceFlow.lowerTurn;
  assert.ok(turn.y > table46.y + table46.height);
  assert.ok(turn.x < table46.x);
  assert.ok(youthFloorPlan.marketplaceFlow.path.includes(` ${turn.x} ${turn.y} H 960`));
});
test("perimeter has six top tables and seven on each side", () => {
  assert.deepEqual(["top", "left", "right"].map(zone => youthFloorPlan.tables.filter(table => table.zone === zone).length), [6,7,7]);
});
test("centre contains two paired columns with six rows as sketched", () => {
  assert.deepEqual([1,2,3,4,5,6].map(row => youthFloorPlan.tables.filter(table => table.zone === "centre" && table.row === row).length), [4,4,4,4,4,4]);
});
test("each central pair touches side-to-side with gaps between rows", () => {
  [1,2,3,4,5,6].forEach(row => {
    const tables = youthFloorPlan.tables.filter(table => table.zone === "centre" && table.row === row);
    [0,2].forEach(index => {
      const table = tables[index];
      assert.ok(table);
      if (!table) return;
      assert.equal(table.x + table.width, tables[index + 1]?.x);
      assert.equal(table.y, tables[index + 1]?.y);
      const nextRow = youthFloorPlan.tables.find(next => next.zone === "centre" && next.row === row + 1 && next.x === table.x);
      if (nextRow) assert.ok(table.y + table.height < nextRow.y);
    });
  });
});
test("central tables run parallel to tables 7 through 13", () => {
  const side = youthFloorPlan.tables.find(table => table.id === 7);
  assert.ok(side);
  if (!side) return;
  youthFloorPlan.tables.filter(table => table.zone === "centre").forEach(table => {
    assert.equal(table.rotated, true);
    assert.equal(table.width, side.width);
    assert.equal(table.height, side.height);
    assert.ok(table.height > table.width);
  });
});
test("side tables rotate the same 4 by 6 foot footprint", () => {
  youthFloorPlan.tables.filter(table => table.zone === "left" || table.zone === "right").forEach(table => {
    assert.equal(table.width, youthFloorPlan.tableDimensions.height);
    assert.equal(table.height, youthFloorPlan.tableDimensions.width);
  });
});
test("table footprints do not overlap", () => {
  youthFloorPlan.allTables.forEach((a, index) => youthFloorPlan.allTables.slice(index + 1).forEach(b => {
    assert.ok(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y, `Tables ${a.id} and ${b.id} overlap`);
  }));
});
test("each table measures 4 by 6 feet", () => {
  assert.equal(youthFloorPlan.tableDimensions.widthFeet, 4);
  assert.equal(youthFloorPlan.tableDimensions.lengthFeet, 6);
});
test("courts use the standard 13.4 by 6.1 metre proportions", () => {
  assert.equal(youthFloorPlan.courtDimensions.lengthMetres, 13.4);
  assert.equal(youthFloorPlan.courtDimensions.widthMetres, 6.1);
  assert.ok(Math.abs(youthFloorPlan.courtDimensions.width / youthFloorPlan.courtDimensions.height - 13.4 / 6.1) < 0.000001);
});
test("courts and tables use the same physical scale", () => {
  assert.ok(Math.abs(youthFloorPlan.tableDimensions.width / youthFloorPlan.courtDimensions.width - (6 * 0.3048) / 13.4) < 0.000001);
  assert.ok(Math.abs(youthFloorPlan.tableDimensions.height / youthFloorPlan.courtDimensions.height - (4 * 0.3048) / 6.1) < 0.000001);
});
test("uploaded allocations cover every table", () => {
  assert.equal(youthFloorPlan.tableAllocations.length, 47);
  assert.deepEqual(youthFloorPlan.allTables.filter(table => table.assignedTo === null).map(table => table.id), []);
  const assignments = new Map(youthFloorPlan.allTables.map(table => [table.id, table.assignedTo]));
  assert.equal(assignments.get(1), "Surrey Sport Park");
  assert.equal(assignments.get(33), "Yusumi Bake");
  assert.equal(assignments.get(41), "Soulful Moment");
  assert.equal(assignments.get(42), "Soulful Moment");
  assert.equal(assignments.get(43), "Crafting Smiles");
  assert.equal(assignments.get(16), "Chess Society");
  assert.equal(assignments.get(17), "Chess Society");
  assert.equal(assignments.get(40), "Just Right 啱啱好");
  assert.equal(assignments.get(45), "Fundraising Table");
  assert.equal(assignments.get(46), "JatPoint");
  [47, 48, 49, 50].forEach(id => assert.equal(assignments.get(id), "Tree of Life"));
  assert.equal(assignments.get(51), "Panel / Stag TV");
  assert.equal(assignments.get(52), "Panel / Stag TV");
  assert.equal(assignments.get(53), "JatHub CIC");
  assert.equal(assignments.get(54), "JatHub CIC");
});
test("audience seating has no specified capacity", () => assert.equal(youthFloorPlan.audienceCapacity, null));
test("four courts follow the requested bottom-to-top activities", () => {
  assert.deepEqual([...youthFloorPlan.courts].reverse().map(court => court.id), ["audience", "yoga", "badminton", "pickleball-basketball"]);
});
test("court 04 is pickleball and basketball shooting while court 03 is badminton", () => {
  const court04 = youthFloorPlan.courts.find(court => court.y === 152);
  const court03 = youthFloorPlan.courts.find(court => court.y === 346);
  assert.equal(court04?.id, "pickleball-basketball");
  assert.equal(court04?.name, "Pickleball & basketball shooting");
  assert.equal(court03?.id, "badminton");
  assert.equal(court03?.name, "Badminton");
});
test("court 04 changes to basketball shooting after 3:00 PM", () => {
  assert.deepEqual(youthFloorPlan.courts.find(court => court.id === "pickleball-basketball")?.changeover, {time: "15:00", activity: "Basketball shooting"});
});
test("screen is mounted at the top centre of the hall", () => {
  assert.equal(youthFloorPlan.screen.x + youthFloorPlan.screen.width / 2, 570);
  assert.equal(youthFloorPlan.screen.y, 39);
});
test("two presentation tables sit in front of the screen", () => {
  assert.equal(youthFloorPlan.presentationTables.length, 2);
  assert.ok(youthFloorPlan.presentationTables.every(table => table.y > youthFloorPlan.screen.y + youthFloorPlan.screen.height));
});
test("upper marketplace ends before singing and contains all original and singing-facing tables", () => {
  assert.equal(youthFloorPlan.marketplace.y, 152);
  assert.equal(youthFloorPlan.marketplace.y + youthFloorPlan.marketplace.height, youthFloorPlan.singingDancing.y);
  assert.ok(youthFloorPlan.tables.filter(table => table.zone !== "booth-replacement").every(table => table.y >= 152 && table.y + table.height <= youthFloorPlan.singingDancing.y));
});
test("audience seating is court 01 on the left", () => {
  const audience = youthFloorPlan.courts.find(court => court.id === "audience");
  assert.equal(audience?.y, 734);
});
test("singing, dancing and playing area is on the right aligned with court 01", () => {
  assert.equal(youthFloorPlan.singingDancing.y, 734);
  assert.equal(youthFloorPlan.singingDancing.x, 595);
});
test("main entrance is at the bottom-right beside the singing, dancing and playing area", () => {
  assert.equal(youthFloorPlan.entrance.x, 974);
  assert.equal(youthFloorPlan.entrance.y, 944);
});

test("latest uploaded allocation assigns table 20 to Cotton Puff Charms", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 20)?.assignedTo, "Cotton Puff Charms");
});
test("latest uploaded allocation assigns table 21 to Chellie (Jewelry)", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 21)?.assignedTo, "Chellie (Jewelry)");
});
test("latest uploaded allocation assigns table 23 to Iman Crafted", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 23)?.assignedTo, "Iman Crafted");
});
test("latest uploaded allocation assigns table 24 to Merry Sparkle Jewelry", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 24)?.assignedTo, "Merry Sparkle Jewelry");
});
test("latest uploaded allocation assigns table 28 to Sacred Sounds", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 28)?.assignedTo, "Sacred Sounds");
});
test("latest uploaded allocation assigns table 33 to Yusumi Bake", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 33)?.assignedTo, "Yusumi Bake");
});
test("latest uploaded allocation assigns table 37 to First Love Surrey Society", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 37)?.assignedTo, "First Love Surrey Society");
});
test("latest uploaded allocation assigns table 46 to JatPoint", () => {
  assert.equal(youthFloorPlan.allTables.find(table => table.id === 46)?.assignedTo, "JatPoint");
});
