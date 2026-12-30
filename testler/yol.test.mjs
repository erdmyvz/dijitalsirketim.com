import assert from "node:assert/strict";
import { test } from "node:test";
import { YOL } from "../src/data/site.ts";

test("herkese açık haritada her yol var olan bir yere çıkar", () => {
  const yerler = [...YOL.dallar.map((_, i) => i + 1), ...YOL.sonlar.map((s) => s.id)];
  for (const d of YOL.dallar)
    for (const y of d.durumlar) {
      assert.ok(y.git.length > 0, y.ad);
      for (const g of y.git) assert.ok(yerler.includes(g.hedef), `${y.ad} → ${g.hedef}`);
      // Panelin iç notları ve görüşme cümleleri herkese açık sayfaya sızmaz.
      for (const ic of ["yap", "soz", "dayanak", "belge"]) assert.equal(ic in y, false, `${y.ad}: ${ic}`);
    }
});
