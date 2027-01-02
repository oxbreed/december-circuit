import test from "node:test";
import assert from "node:assert/strict";
import { measuredPath, eligibleAnalyticsRequest, approximateEdgeCountry, referrerOrigin, parseGa4VisitorReports } from "../app/visitor-measurement.ts";
test("only public production consented same-origin analytics requests",()=>{
  const request = (origin, url="https://www.dirtydecember.info/api/analytics/pageview") => new Request(url,{headers:origin?{origin}:{}});
  assert.equal(eligibleAnalyticsRequest(request("https://www.dirtydecember.info"),true),true);
  for (const [r,c] of [[request("https://www.dirtydecember.info"),false],[request(null),true],[request("https://evil.example"),true],[request("https://preview.vercel.app","https://preview.vercel.app/api/analytics/pageview"),true]]) assert.equal(eligibleAnalyticsRequest(r,c),false);
});
test("canonical path and country validation; do not retain referrer query",()=>{
  assert.equal(measuredPath("/lagos?email=a%40example.com"),"/lagos");
  for (const path of ["/admin","/admin/insights","/api/analytics","/auth/callback","/preview","/sign-in","/go/expedia","//other","/\\other"]) assert.equal(measuredPath(path),null);
  assert.equal(measuredPath("/lagos"),"/lagos");
  assert.equal(approximateEdgeCountry("ng"),"NG");
  for(const c of [null,"XX","ZZ","","123","T1"]) assert.equal(approximateEdgeCountry(c),null);
  assert.equal(referrerOrigin("https://example.com/a?q=secret"),"https://example.com");
  assert.equal(referrerOrigin("file:///a"),null);
});
const metricValues = (...n) => n.map(value=>({value:String(value)}));
const row=(dimensions, n)=>({dimensionValues:dimensions.map(value=>({value})),metricValues:metricValues(n)});
test("whole-period GA4 active users not daily sums; country/city are pageviews",()=>{
  const result=parseGa4VisitorReports({reports:[
    {rows:[{metricValues:metricValues(3,5,17)}]},
    {rows:[row(["20261230"],8),row(["20261231"],9)]},
    {rows:[row(["Nigeria"],11),row(["United Kingdom"],6)]},
    {rows:[row(["Nigeria","Lagos"],9),row(["United Kingdom","London"],6),row(["Nigeria","Abuja"],2)]}
  ]});
  assert.equal(result.users,3); assert.equal(result.sessions,5); assert.equal(result.pageViews,17);
  assert.deepEqual(result.series,[{day:"2026-12-30",value:8},{day:"2026-12-31",value:9}]);
  assert.deepEqual(result.cities,[{label:"Lagos, Nigeria",views:9},{label:"London, United Kingdom",views:6}]);
  assert.equal(result.noData,false);
});
test("empty provider data is explicit; partial or malformed result fails",()=>{
  assert.equal(parseGa4VisitorReports({reports:[{},{},{},{}]}).noData,true);
  assert.throws(()=>parseGa4VisitorReports({reports:[{}]}));
  assert.throws(()=>parseGa4VisitorReports({reports:[{rows:[{metricValues:metricValues("bad",5,17)}]},{},{},{}]}));
  assert.equal(parseGa4VisitorReports({reports:[{}, {}, {metadata:{subjectToThresholding:true}},{}]}).thresholded,true);
});

test("country list includes every reported country rather than only the top ten",()=>{
  const countryRows=Array.from({length:12},(_,i)=>row(["Country "+i],i+1));
  const report={reports:[{}, {}, {rows:countryRows,rowCount:12},{}]};
  const parsed=parseGa4VisitorReports(report);
  assert.equal(parsed.countries.length,12);
  assert.throws(()=>parseGa4VisitorReports({reports:[{}, {}, {rows:countryRows,rowCount:13},{}]}));
});
