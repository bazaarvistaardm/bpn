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
  await expect(page.locator(".orbit-control")).toHaveCount(0);
  await expect(page.locator(".preview-notice")).toHaveCount(0);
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
  await expect(page.getByRole("link",{name:"Explore service details"})).toHaveAttribute("href","https://bpnfincap.com/life-insurance/");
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
 await expect(page.locator(".ecosystem-stage")).toHaveAttribute("data-running","false");
});

for (const width of sizes) {
 test("ten-service dual-ellipse geometry over a full rotation at " + width, async ({page}) => {
  await page.setViewportSize({width,height:900});
  await page.goto("./");
  const stage=page.locator(".ecosystem-stage");
  await stage.scrollIntoViewIfNeeded();
  await page.mouse.move(0,0);
  await expect(stage).toHaveAttribute("data-visible","true");
  await expect(stage.locator(".ecosystem-link")).toHaveCount(10);
  await expect(stage.locator(".ecosystem-inner")).toHaveCount(5);
  await expect(stage.locator(".ecosystem-outer")).toHaveCount(5);
  await page.waitForTimeout(1250);
  const result=await stage.evaluate(async element => {
    const rotation=element.getAnimations().find(a=>a instanceof CSSAnimation && a.animationName==="bpn-orbital-clock")!;
    const duration=rotation.effect!.getTiming().duration;
    rotation.pause();
    await rotation.ready;
    const frame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
    const bounds=element.getBoundingClientRect();
    const hub=element.querySelector(".ecosystem-sphere")!.getBoundingClientRect();
    const cx=hub.x+hub.width/2,cy=hub.y+hub.height/2;
    const errors:string[]=[];
    for(const time of [0,1500,4500,9000,18000,27000,34500]){
      rotation.currentTime=time;
      await frame();await frame();
      const angle=time/36000*2*Math.PI;
      const nodes=[...element.querySelectorAll(".ecosystem-position")];
      const spokes=[...element.querySelectorAll<SVGLineElement>(".ecosystem-spoke line")];
      for(let i=0;i<nodes.length;i++){
        const outer=i>=5;
        const position=nodes[i].getBoundingClientRect();
        const graphic=nodes[i].querySelector(".ecosystem-art")!.getBoundingClientRect();
        const label=nodes[i].querySelector(".ecosystem-name")!.getBoundingClientRect();
        const a=angle+(i%5)*Math.PI*2/5-Math.PI/2+(outer?Math.PI/5:0);
        const targetX=cx+bounds.width*(outer?.35:.20)*Math.cos(a);
        const targetY=cy+bounds.height*(outer?.33:.20)*Math.sin(a);
        const link=nodes[i].querySelector(".ecosystem-link")!.getBoundingClientRect();
        if(Math.hypot(link.x+link.width/2-targetX,link.y+link.height/2-targetY)>3)errors.push("node "+time+"/"+i);
        const spoke=spokes[outer?i-5:i+5];
        const end=new DOMPoint(outer?350:200,0).matrixTransform(spoke.getScreenCTM()!);
        if(Math.hypot(end.x-targetX,end.y-targetY)>3)errors.push("spoke "+time+"/"+i);
        for(const rect of [graphic,label]){
          if(rect.left<bounds.left-2||rect.right>bounds.right+2||rect.top<bounds.top-2||rect.bottom>bounds.bottom+2)errors.push("clipped "+time+"/"+i);
        }
        if(label.top<graphic.bottom-3 || Math.abs(label.x+label.width/2-graphic.x-graphic.width/2)>3)errors.push("label "+time+"/"+i);
      }
    }
    return {duration,errors};
  });
  expect(result.duration).toBe(36000);
  expect(result.errors).toEqual([]);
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
 const slugs=["mutual-funds","specialised-investment-funds-sif","portfolio-management-system-pms","alternative-investment-funds-aif","gift-city-funds","life-insurance","fixed-deposit","equity","commodity-trading","currency-trading"];
 for(let i=0;i<slugs.length;i++) {
  await expect(links.nth(i)).toHaveAttribute("href","https://bpnfincap.com/"+slugs[i]+"/");
  await expect(links.nth(i)).toHaveAttribute("target","_blank");
 }
 await links.first().hover({force:true});
 await expect(stage).toHaveAttribute("data-running","false");
 await expect(stage.locator(".ecosystem-spoke").nth(5)).toHaveAttribute("data-active","true");
 await page.mouse.move(0,0);
 await expect(stage).toHaveAttribute("data-running","true");
 await links.nth(2).focus();
 await expect(stage).toHaveAttribute("data-running","false");
 await expect(stage.locator(".ecosystem-spoke").nth(7)).toHaveAttribute("data-active","true");
 await page.keyboard.press("Tab");
 await expect(links.nth(3)).toBeFocused();
 await expect(stage.locator(".ecosystem-spoke").nth(8)).toHaveAttribute("data-active","true");
 await links.nth(3).evaluate(el=>(el as HTMLElement).blur());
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
  await expect(page.locator(".ecosystem-stage")).toHaveAttribute("data-running","false");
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
  await expect(page.getByRole("link",{name:"Explore service details"})).toHaveAttribute("href","https://bpnfincap.com/"+slugs[index]+"/");
  await page.keyboard.press("Escape");
 }
 const people=[["A.K. Nigam","CEO & Director"],["Namita Nigam","Director"],["Kanika Gupta","Corporate Psychologist"],["Ekta Nigam","Manager Elite Group"]];
 for(const [name,role] of people){
  await page.getByRole("button",{name:new RegExp(name.replaceAll(".","\\."))}).click();
  const dialog=page.getByRole("dialog");
  await expect(dialog.getByRole("heading",{name,exact:true})).toBeVisible();
  await expect(dialog).toContainText(role);
  await expect(dialog.getByRole("link",{name:"More about the team"})).toHaveAttribute("href","https://bpnfincap.com/our-team/");
  await page.keyboard.press("Escape");
 }
 await expect(page.locator("meta[name=robots]")).toHaveAttribute("content",/noindex/);
});

/**
 * Cross-device page-wide layout audit: run on the generated /bpn static export.
 * Check actual visible contents (not just the root scrollWidth), navigation,
 * dialogs, focus and every major section. No physical-device claim is implied.
 */
const auditViewports = [
 {width:320,height:568},{width:360,height:640},{width:375,height:667},
 {width:390,height:844},{width:393,height:852},{width:414,height:896},
 {width:430,height:932},{width:600,height:960},{width:768,height:1024},
 {width:820,height:1180},{width:1024,height:768},{width:1180,height:820},
 {width:1280,height:800},{width:1366,height:768},{width:1440,height:900},
 {width:1920,height:1080},{width:2560,height:1440},{width:3440,height:1440},
 {width:667,height:375},{width:844,height:390}
];
for (const viewport of auditViewports) {
 test("full-page responsive audit " + viewport.width + "x" + viewport.height, async ({page}) => {
  await page.setViewportSize(viewport);
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./");
  await page.evaluate(()=>document.fonts.ready);
  const selectors=["header",".hero",".facts","#products",".ecosystem-stage",".compare","#services","#ladder","#about","#team","#investor","#contact","footer"];
  for(const selector of selectors){
   const node=page.locator(selector).first();
   await expect(node).toBeVisible();
   await node.scrollIntoViewIfNeeded();
   const violations=await page.evaluate(({selector,width})=>{
    const root=document.querySelector(selector)!;
    const allowed=2;
    const result:string[]=[];
    const viewportRight=width+allowed;
    const check=(el:Element)=>{
      const styles=getComputedStyle(el);
      if(styles.display==="none"||styles.visibility==="hidden"||Number(styles.opacity)===0)return;
      const r=el.getBoundingClientRect();
      if(!r.width||!r.height)return;
      // Ignore intentionally full-width decorative layers and transformed orbital SVG.
      if(el.matches("svg,.ecosystem-position,.ecosystem-tracks,.ecosystem-spoke,.hero-image"))return;
      if(r.left< -allowed||r.right>viewportRight)result.push(el.tagName.toLowerCase()+"."+String(el.className).slice(0,55)+" ["+r.left.toFixed(1)+","+r.right.toFixed(1)+"]");
    };
    check(root);
    for(const el of root.querySelectorAll("h1,h2,h3,p,a,button,select,input,.brand-official,.profile,.profile-details,.resource,.service-entry,.contact-topic,.choice"))check(el);
    return result;
   },{selector,width:viewport.width});
   expect(violations,selector+" viewport clipping").toEqual([]);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width+2);
  const header=page.locator(".header-inner");
  const headerCollision=await header.evaluate(el=>{
   const brand=el.querySelector(".brand")!.getBoundingClientRect();
   const login=el.querySelector(".login")!.getBoundingClientRect();
   const menu=el.querySelector(".hamb")!;
   const nav=el.querySelector("nav")!;
   const menuVisible=getComputedStyle(menu).display!=="none";
   const right=menuVisible?menu.getBoundingClientRect():nav.getBoundingClientRect();
   return menuVisible ? (brand.right>login.left+1||login.right>right.left+1) : (brand.right>right.left+1||right.right>login.left+1);
  });
  expect(headerCollision,"header elements overlap").toBe(false);
  if(viewport.width<=750){
   const menu=page.getByRole("button",{name:"Open navigation"});
   await expect(menu).toBeVisible();
   await menu.click();
   await expect(page.getByRole("link",{name:"Contact Us",exact:true})).toBeVisible();
   await page.getByRole("button",{name:"Close navigation"}).click();
  }
  await page.getByRole("button",{name:"Client Login"}).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const dialogFits=await page.getByRole("dialog").evaluate(el=>{
   const r=el.getBoundingClientRect();return r.left>=-2&&r.right<=innerWidth+2&&r.height<=innerHeight+2;
  });
  expect(dialogFits,"login dialog fits viewport").toBe(true);
  await page.keyboard.press("Escape");
  expect(errors).toEqual([]);
 });
}
