from playwright.sync_api import sync_playwright
import pathlib
src = pathlib.Path('/home/claude/acute-ocular/slides-src')
out = pathlib.Path('/home/claude/acute-ocular/slides')
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--force-device-scale-factor=1'])
    pg = b.new_page(viewport={'width':1280,'height':720})
    for i in range(1,6):
        pg.goto('file://' + str(src / f'slide{i}.html'))
        pg.wait_for_timeout(250)
        pg.screenshot(path=str(out / f'slide{i}.png'))
    b.close()
print('rendered')
