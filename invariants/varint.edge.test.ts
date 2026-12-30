import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readVarint, serialize, toVarint } from "./attrmap.ts";

describe("127 is one byte and 128 is two", () => {
  it("splits at 128 and refuses int8 128", () => {
    assert.deepEqual(toVarint(127n), [0x7f]);
    assert.deepEqual(toVarint(128n), [0x80, 0x01]);
    assert.equal(readVarint(Uint8Array.from([0x80, 0x01]), 0).value, 128n);

    const format = [{ name: "flag", type: "int8" as const }];
    assert.equal(serialize({ flag: 127 }, format)[1], 254);
    assert.throws(() => serialize({ flag: 128 }, format), /int8 out of range/);
    assert.throws(() => serialize({ flag: -129 }, format), /int8 out of range/);
  });
});
