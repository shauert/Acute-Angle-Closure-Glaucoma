from playwright.sync_api import sync_playwright
import pathlib
here = pathlib.Path(__file__).resolve().parent
out = here.parent / "slides"
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--force-device-scale-factor=1"])
    pg = b.new_page(viewport={"width": 1280, "height": 720})
    for i in range(1, 6):
        pg.goto("file://" + str(here / f"slide{i}.html"))
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(out / f"slide{i}.png"))
    b.close()
print("rendered")
