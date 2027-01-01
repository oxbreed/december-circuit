import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
const read = (file: string) => readFileSync("app/components/"+file+".tsx","utf8");
test("mobile navigation opens without autofocus on text input and preserves focus trap", () => {
  const s=read("header-menu");
  assert.match(s,/closeRef\.current\?\.focus\(\{ preventScroll: true \}\)/);
  assert.doesNotMatch(s,/setTimeout\(\(\) => searchRef\.current\?\.focus/);
  assert.match(s,/aria-modal="true"/);
  assert.match(s,/event\.key === "Escape"/);
  assert.match(s,/flex flex-wrap items-center justify-between gap-x-3 gap-y-1/);
});
test("search responses cannot reopen dismissed panels and combobox active results have IDs", () => {
  for(const name of ["header-search","hero-search"]) {
    const s=read(name), request=s.slice(s.indexOf("fetch("),s.indexOf("}, 180)"));
    assert.ok(request.includes("setPayload("));
    assert.doesNotMatch(request,/setOpen\(true\)/);
    assert.match(s,/aria-activedescendant=/);
    assert.match(s,/id=\{\`\$\{listId\}-option-\$\{index\}\`\}/);
    assert.match(s,/enterKeyHint="search"/);
    assert.match(s,/max-h-\[min\(36dvh,18rem\)\]/);
  }
});
test("mobile homepage stays compact while larger breakpoints retain original desktop spacing", () => {
  const s=read("home-hero");
  assert.match(s,/gap-5 px-5 pb-6 pt-5 md:grid-cols/);
  assert.match(s,/md:gap-8 md:px-8 md:py-11 lg:gap-12 lg:py-14/);
  assert.match(s,/HomeHeroVisual/);
  assert.match(s,/Explore Lagos/);
  assert.match(s,/Browse places/);
});
