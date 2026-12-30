import { test, expect } from "@playwright/test";
const sizes = [320, 390, 768, 1440];
for(const width of sizes){
 test("responsive interactions at "+width, async({page})=>{
  await page.setViewportSize({width,height:900});
  const errors:string[]=[];
  const badAssets:string[]=[];
  page.on("response",r=>{if(r.url().startsWith("http://127.0.0.1:4173/") && r.status()>=400)badAssets.push(r.url()+" "+r.status())});
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./");
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.fonts.check("16px DM") && document.fonts.check("32px PF"))).toBe(true);
  const hero=await page.locator(".hero-image").evaluate(e=>getComputedStyle(e).backgroundImage);
  expect(hero).toContain(".webp");
  const art=await page.locator(".art").first().evaluate(e=>getComputedStyle(e).backgroundImage);
  expect(art).toContain(".webp");
  for(const image of [hero,art]){const url=image.match(/url\(["\']?(.*?)["\']?\)/)?.[1];expect(url).toBeTruthy();expect((await page.request.get(url!)).ok()).toBe(true)}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  if(width<=750){await page.getByRole("button",{name:"Open navigation"}).click();await expect(page.getByRole("link",{name:"About Us",exact:true})).toBeVisible();await page.getByRole("button",{name:"Close navigation"}).click()}
  await page.getByRole("button",{name:"Client Login"}).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("link",{name:"Continue to Investwell"})).toHaveAttribute("href","https://bpnfincap.investwell.app/");
  await page.keyboard.press("Escape");
  await page.getByRole("button",{name:"Request a Review"}).click();
  await expect(page.getByRole("dialog")).toContainText("confirm your appointment");
  await page.getByRole("button",{name:"Close",exact:true}).click();
  const first=page.getByLabel("First product"),second=page.getByLabel("Second product");
  for(let i=0;i<5;i++){
   await first.selectOption(String(i));
   expect(await first.inputValue()).not.toEqual(await second.inputValue());
   await page.locator(".choice button").first().click();
   await expect(page.getByRole("dialog")).toContainText("What to check");
   await page.keyboard.press("Escape");
  }
  const control=page.getByRole("button",{name:"Pause rotation"});
  await control.scrollIntoViewIfNeeded();
  await control.click();
  await expect(page.getByRole("button",{name:"Play rotation"})).toBeVisible();
  await page.getByRole("button",{name:"Play rotation"}).click();
  await page.getByRole("button",{name:"Financial Calculators"}).click();
  await expect(page.locator(".resource-grid a")).toHaveCount(8);
  await page.getByRole("button",{name:"Downloads & Learning"}).click();
  await expect(page.locator(".resource-grid a")).toHaveCount(4);
  await page.getByRole("button",{name:"A.K. Nigam"}).click();
  await expect(page.getByRole("dialog")).toContainText("CEO & Director");
  await page.keyboard.press("Escape");
  await expect(page.locator("footer")).toContainText("Mutual Fund investments are subject to market risks");
  await expect(page.locator("footer")).toContainText("trail commission");
  expect(errors).toEqual([]);expect(badAssets).toEqual([]);
 });
}
test("reduced motion starts rotation paused",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("./");
 await expect(page.getByRole("button",{name:"Play rotation"})).toBeVisible();
});
