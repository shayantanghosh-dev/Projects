import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
base=os.environ.get("QA_BASE","http://127.0.0.1:8892").rstrip("/")
routes=["Login%20Page/","cooking-recipe/","dice-game/","drum-kit/","modal/","personal-bio-card/","quote-generator/","showcase-card/","simons-game/","streaming-ui/","streaming-ui-2/","tindog/"]
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page(viewport={"width":1440,"height":900});errors=[]
 page.on("pageerror",lambda e:errors.append(str(e)))
 def go(path=""):
  r=page.goto(base+"/"+path);assert r and r.ok,path
  page.locator("h1").first.wait_for()
 def layout():
  for w in [1440,768,390,320]:
   page.set_viewport_size({"width":w,"height":900});page.wait_for_timeout(60)
   x=page.evaluate("({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth})");assert x["s"]<=x["w"]+2,(page.url,w,x)
  page.set_viewport_size({"width":1440,"height":900})
 go();expect(page.locator(".card")).to_have_count(12);layout()
 if os.getenv("SCREENSHOT_DIR"):
  d=Path(os.environ["SCREENSHOT_DIR"]);d.mkdir(parents=True,exist_ok=True);page.screenshot(path=str(d/"gallery.png"),full_page=True)
 page.get_by_role("button",name="Games").click();expect(page.locator(".card")).to_have_count(3)
 page.get_by_role("button",name="All projects").click();page.get_by_label("Search projects").fill("dice");expect(page.locator(".card")).to_have_count(1)
 for route in routes: go(route);layout()
 go("Login%20Page/");page.get_by_label("Sample username").fill("sample");page.get_by_label("Sample password").fill("synthetic-only");page.get_by_role("button",name="Show password").click();expect(page.locator("#password")).to_have_attribute("type","text");page.get_by_role("button",name="Validate sign in").click();expect(page.get_by_role("status")).to_contain_text("No credentials");page.get_by_role("button",name="Switch to registration").click();expect(page.get_by_role("heading",name="Create sample account")).to_be_visible()
 go("dice-game/");page.get_by_role("button",name="Roll dice").click();expect(page.locator("#result")).not_to_have_text("Roll to start a round.");page.get_by_role("button",name="Reset score").click();expect(page.locator("#score")).to_contain_text("Player 1: 0")
 go("drum-kit/");page.keyboard.press("z");page.get_by_role("button",name="W Tom 1").click();expect(page.locator("#status")).not_to_have_text("Choose a pad to play.")
 go("modal/");page.get_by_role("button",name="Open dialog").click();expect(page.get_by_role("dialog")).to_be_visible();page.keyboard.press("Escape");expect(page.get_by_role("dialog")).to_be_hidden();expect(page.get_by_role("button",name="Open dialog")).to_be_focused()
 go("quote-generator/");q=page.locator("#quote").inner_text();page.get_by_role("button",name="Next reflection").click();expect(page.locator("#quote")).not_to_have_text(q)
 go("simons-game/");page.get_by_role("button",name="Start round").click();expect(page.get_by_text("Repeat the sequence")).to_be_visible(timeout=10000)
 go("cooking-recipe/recipes.html");page.get_by_label("Category").select_option("Breakfast");expect(page.locator(".card")).to_have_count(1);page.get_by_role("link",name="Banana Pancakes",exact=False).click();expect(page.get_by_role("heading",name="Banana Pancakes")).to_be_visible()
 for route in ["about.html","contact.html","tags.html","tag-template.html?category=Dinner","single-recipe.html?id=soup","404.html"]:go("cooking-recipe/"+route);layout()
 go("streaming-ui-2/");page.get_by_label("Genre").select_option("Nature");expect(page.locator("#titles article")).to_have_count(2);page.get_by_role("button",name="Save Wild Signals").click();page.get_by_label("Saved only").check();expect(page.locator("#titles article")).to_have_count(1)
 go("tindog/");page.get_by_role("button",name="Preview Starter").click();expect(page.get_by_role("status")).to_contain_text("No signup or charge")
 assert not errors,errors
 print("PASS: gallery, all 12 exercises and recipe subpages at 4 viewports with core interactions")
 browser.close()
