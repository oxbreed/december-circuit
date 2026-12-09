import test from "node:test";
import assert from "node:assert/strict";
import { parseTrafficCountries, trafficTotals, trafficCsv } from "../app/traffic-report.ts";
const input = [{code:"GB",raw:9,automated:1},{code:"US",raw:7,automated:5},{code:"Unknown",raw:1,automated:0},{code:"IE",raw:1,automated:1}];
test("sums every country, including unknown and automation-only",()=>{
  assert.deepEqual(parseTrafficCountries(input,11),input);
  assert.deepEqual(trafficTotals(input),{raw:18,automated:7,filtered:11});
});
test("refuses incomplete or malformed data",()=>{
  assert.equal(parseTrafficCountries(input,12),undefined);
  for(const row of [null,input[0],{code:"=X",raw:1,automated:0},{code:"NG",raw:1,automated:2}]) assert.equal(parseTrafficCountries([...input,row],11),undefined);
});
test("CSV carries checked counts and method",()=>{
  const csv=trafficCsv(input,"2026-12-01T00:00:00.000Z","2026-12-08T00:00:00.000Z");
  assert.match(csv,/"GB","United Kingdom","8","1","9","72.73"/);
  assert.match(csv,/"IE","Ireland","0","1","1","0.00"/);
  assert.match(csv,/"All countries","11","7","18","100.00"/);
  assert.match(csv,/2026-12-08T00:00:00.000Z/);
  assert.match(csv,/not unique visitors or sessions/);
  assert.match(trafficCsv([],"start","end"),/"All countries","0","0","0","","start"/);
});
