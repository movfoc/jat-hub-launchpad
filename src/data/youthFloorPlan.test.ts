/// <reference types="node" />
import { test } from "node:test";
import assert from "node:assert/strict";
import { youthFloorPlan } from "./youthFloorPlan";

test("marketplace contains 44 tables as confirmed", () => assert.equal(youthFloorPlan.tables.length, 44));
test("photo booth sits bottom-centre beside left audience seating", () => {
  const booth = youthFloorPlan.photoBooth;
  assert.ok(booth.x > 85 + youthFloorPlan.courtDimensions.width);
  assert.ok(booth.x + booth.width < youthFloorPlan.singingDancing.x);
  assert.ok(booth.y >= 734 && booth.y + booth.height <= 734 + youthFloorPlan.courtDimensions.height);
});
test("registration table is near the bottom-right entrance without blocking it", () => {
  const table = youthFloorPlan.registration;
  assert.ok(table.x >= 900 && table.y >= 800);
  assert.ok(table.x + table.width < youthFloorPlan.entrance.x);
  assert.equal(table.y + table.height, 954);
  assert.equal(table.width, youthFloorPlan.tableDimensions.width);
  assert.equal(table.height, youthFloorPlan.tableDimensions.height);
});
test("yoga court 02 contains exactly 15 mats within its footprint", () => {
  assert.equal(youthFloorPlan.yogaMats.length, 15);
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
  assert.ok(flow.path.endsWith(`985 675 V ${flow.end.y}`));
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
  youthFloorPlan.tables.forEach((a, index) => youthFloorPlan.tables.slice(index + 1).forEach(b => {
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
test("marketplace tables remain unassigned", () => assert.ok(youthFloorPlan.tables.every(table => table.assignedTo === null)));
test("audience has 150 chairs", () => assert.equal(youthFloorPlan.chairCount, 150));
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
test("screen is mounted at the top centre of the hall", () => {
  assert.equal(youthFloorPlan.screen.x + youthFloorPlan.screen.width / 2, 570);
  assert.equal(youthFloorPlan.screen.y, 39);
});
test("two presentation tables sit in front of the screen", () => {
  assert.equal(youthFloorPlan.presentationTables.length, 2);
  assert.ok(youthFloorPlan.presentationTables.every(table => table.y > youthFloorPlan.screen.y + youthFloorPlan.screen.height));
});
test("marketplace spans only the upper three court footprints", () => {
  assert.equal(youthFloorPlan.marketplace.y, 152);
  assert.equal(youthFloorPlan.marketplace.y + youthFloorPlan.marketplace.height, (540 + youthFloorPlan.courtDimensions.height));
  assert.ok(youthFloorPlan.tables.every(table => table.y >= 152 && table.y + table.height <= (540 + youthFloorPlan.courtDimensions.height)));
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
