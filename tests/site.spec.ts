import { test, expect } from "@playwright/test";
const sizes = [320, 390, 768, 1024, 1440];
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
  const art=await page.locator(".ecosystem-art").first().evaluate(e=>getComputedStyle(e).backgroundImage);
  expect(art).toContain(".webp");
  const logo=await page.locator(".ecosystem-logo").evaluate(e=>getComputedStyle(e).backgroundImage);
  const profileArt=await page.locator(".profile-graphic").first().evaluate(e=>getComputedStyle(e).backgroundImage);
  const headerLogo=await page.locator(".brand-official").first().evaluate(e=>getComputedStyle(e).backgroundImage);
  for(const image of [hero,art,logo,profileArt,headerLogo]){const url=image.match(/url\(["\']?(.*?)["\']?\)/)?.[1];expect(url).toBeTruthy();expect((await page.request.get(url!)).ok()).toBe(true)}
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
  await expect(page.locator(".profile")).toHaveCount(4);
  await page.getByRole("button",{name:"A.K. Nigam"}).click();
  await expect(page.getByRole("dialog")).toContainText("CEO & Director");
  await page.keyboard.press("Escape");
  await expect(page.locator(".service-entry")).toHaveCount(5);
  await page.locator(".service-entry").first().click();
  await expect(page.getByRole("dialog")).toContainText("What to check");
  await expect(page.getByRole("link",{name:"View on BPN Fincap"})).toHaveAttribute("href","https://bpnfincap.com/life-insurance/");
  await page.keyboard.press("Escape");
  await page.getByLabel("What would you like to discuss?").selectOption("GIFT City Funds");
  const emailHref=await page.getByRole("link",{name:"Email the BPN team"}).getAttribute("href");
  expect(decodeURIComponent(emailHref!)).toContain("BPN Fincap enquiry — GIFT City Funds");
  await expect(page.locator("footer")).toContainText("Mutual Fund investments are subject to market risks");
  await expect(page.locator("footer")).toContainText("trail commission");
  expect(errors).toEqual([]);expect(badAssets).toEqual([]);
 });
}
test("reduced motion starts rotation paused",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});await page.goto("./");
 await expect(page.getByRole("button",{name:"Play rotation"})).toBeVisible();
});

for (const width of sizes) {
 test("elliptical geometry over a full revolution at " + width, async ({page}) => {
  await page.setViewportSize({width,height:900});
  await page.goto("./");
  const stage = page.locator(".ecosystem-stage");
  await stage.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(stage).toHaveAttribute("data-visible","true");
  await expect(stage.locator(".ecosystem-link")).toHaveCount(5);
  await page.waitForTimeout(1250); // let the staggered entrance settle before measuring geometry
  const results = await stage.evaluate(async element => {
    const rotation = element.getAnimations().find(a => a instanceof CSSAnimation && a.animationName === "bpn-orbital-clock")!;
    const duration = rotation.effect!.getTiming().duration;
    rotation.pause();
    await rotation.ready;
    const frame = () => new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
    const errors:string[] = [];
    const bounds = element.getBoundingClientRect();
    const hub = element.querySelector(".ecosystem-sphere")!.getBoundingClientRect();
    const cx = hub.x + hub.width/2, cy = hub.y + hub.height/2;
    const within=(a:DOMRect,b:DOMRect)=>a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;
    const overlap=(a:DOMRect,b:DOMRect)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    const points:number[][]=[];
    // Sampling every 15 degrees exercises all five service positions around the ellipse.
    for(let time=0;time<36000;time+=1500){
      rotation.currentTime=time;
      await frame();
      await frame();
      const angle=time/36000*2*Math.PI;
      const items=[...element.querySelectorAll(".ecosystem-link")];
      const rects = items.map(item=> {
        const art=item.querySelector(".ecosystem-art")!.getBoundingClientRect();
        const name=item.querySelector(".ecosystem-name")!.getBoundingClientRect();
        return {art,name};
      });
      const lines=[...element.querySelectorAll<SVGLineElement>(".ecosystem-spoke line")];
      for(let i=0;i<items.length;i++){
        const {art,name}=rects[i];
        const link=items[i].getBoundingClientRect();
        const expectedAngle=angle+i*2*Math.PI/items.length-Math.PI/2;
        const targetX=cx+bounds.width*.37*Math.cos(expectedAngle);
        const targetY=cy+bounds.height*.32*Math.sin(expectedAngle);
        if(i===0)points.push([link.x+link.width/2,link.y+link.height/2]);
        if(Math.hypot(link.x+link.width/2-targetX,link.y+link.height/2-targetY)>2)errors.push("position "+time+"/"+i);
        const matrix=lines[i].getScreenCTM()!;
        const end=new DOMPoint(370,0).matrixTransform(matrix);
        if(Math.hypot(end.x-targetX,end.y-targetY)>2)errors.push("spoke "+time+"/"+i);
        if(!within(art,bounds)||!within(name,bounds))errors.push("clipped "+time+"/"+i);
        if(overlap(art,hub)||overlap(name,hub))errors.push("hub overlap "+time+"/"+i);
        // An upright text bounding box is below its graphic, centered on the same x-axis.
        if(name.top<art.top+art.height-3 || Math.abs(name.x+name.width/2-art.x-art.width/2)>2)errors.push("label "+time+"/"+i);
        for(let j=i+1;j<rects.length;j++){
          if(overlap(art,rects[j].art)||overlap(art,rects[j].name)||overlap(name,rects[j].art)||overlap(name,rects[j].name))errors.push("node overlap "+time+"/"+i+"/"+j);
        }
      }
    }
    return {duration,errors,points};
  });
  expect(results.duration).toBe(36000);
  expect(results.errors).toEqual([]);
  expect(results.points[1][0]).toBeGreaterThan(results.points[0][0]); // top to right = clockwise
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}

test("service links, highlighting, pointer and keyboard pause", async ({page}) => {
 await page.setViewportSize({width:1440,height:900});
 await page.goto("./");
 const stage=page.locator(".ecosystem-stage");
 await stage.scrollIntoViewIfNeeded();
 await page.mouse.move(0, 0);
 await expect(stage).toHaveAttribute("data-running","true");
 const links=stage.locator(".ecosystem-link");
 const slugs=["mutual-funds","specialised-investment-funds-sif","portfolio-management-system-pms","alternative-investment-funds-aif","gift-city-funds"];
 for(let i=0;i<slugs.length;i++) {
  await expect(links.nth(i)).toHaveAttribute("href","https://bpnfincap.com/"+slugs[i]+"/");
  await expect(links.nth(i)).toHaveAttribute("target","_blank");
 }
 await links.first().hover({force:true});
 await expect(stage).toHaveAttribute("data-running","false");
 await expect(stage.locator(".ecosystem-spoke").first()).toHaveAttribute("data-active","true");
 await page.mouse.move(0,0);
 await expect(stage).toHaveAttribute("data-running","true");
 await links.nth(2).focus();
 await expect(stage).toHaveAttribute("data-running","false");
 await expect(stage.locator(".ecosystem-spoke").nth(2)).toHaveAttribute("data-active","true");
 await page.keyboard.press("Tab");
 await expect(links.nth(3)).toBeFocused();
 await expect(stage.locator(".ecosystem-spoke").nth(3)).toHaveAttribute("data-active","true");
 await page.getByRole("button",{name:"Pause rotation"}).focus();
 await expect(stage).toHaveAttribute("data-running","true");
});

test("touch tap follows the product page without a hover prerequisite", async ({browser}) => {
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:"reduce",baseURL:"http://127.0.0.1:4173"+(process.env.BPN_BASE_PATH || "")+"/"});
 try {
  await context.route("https://bpnfincap.com/mutual-funds/",route=>route.fulfill({status:200,body:"Product link destination"}));
  const page=await context.newPage();
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./");
  await expect(page.getByRole("button",{name:"Play rotation"})).toBeVisible();
  const stage=page.locator(".ecosystem-stage");
  await stage.scrollIntoViewIfNeeded();
  await expect(stage).toHaveAttribute("data-running","false");
  expect(await stage.locator(".ecosystem-float").first().evaluate(e=>getComputedStyle(e).animationName)).toBe("none");
  expect(await stage.locator(".ecosystem-hub-ring").evaluate(e=>getComputedStyle(e).animationName)).toBe("none");
  const popup=page.waitForEvent("popup");
  await stage.locator(".ecosystem-link").first().tap();
  const productPage=await popup;
  await productPage.waitForLoadState();
  await expect(productPage).toHaveURL("https://bpnfincap.com/mutual-funds/");
  expect(errors).toEqual([]);
 } finally { await context.close(); }
});

test("all supporting services and member profiles are accurate links within the presentation",async({page})=>{
 await page.goto("./");
 const slugs=["life-insurance","fixed-deposit","equity","commodity-trading","currency-trading"];
 for(let index=0;index<slugs.length;index++){
  await page.locator(".service-entry").nth(index).click();
  await expect(page.getByRole("link",{name:"View on BPN Fincap"})).toHaveAttribute("href","https://bpnfincap.com/"+slugs[index]+"/");
  await page.keyboard.press("Escape");
 }
 const people=[["A.K. Nigam","CEO & Director"],["Namita Nigam","Director"],["Kanika Gupta","Corporate Psychologist"],["Ekta Nigam","Manager Elite Group"]];
 for(const [name,role] of people){
  await page.getByRole("button",{name:new RegExp(name.replaceAll(".","\\."))}).click();
  const dialog=page.getByRole("dialog");
  await expect(dialog.getByRole("heading",{name,exact:true})).toBeVisible();
  await expect(dialog).toContainText(role);
  await expect(dialog.getByRole("link",{name:"Team profiles at BPN"})).toHaveAttribute("href","https://bpnfincap.com/our-team/");
  await page.keyboard.press("Escape");
 }
 await expect(page.locator("meta[name=robots]")).toHaveAttribute("content",/noindex/);
});
