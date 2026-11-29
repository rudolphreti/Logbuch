"""Run against the app with Python Playwright and Chromium installed."""
import os
import shutil

from playwright.sync_api import expect, sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=shutil.which("chromium"), args=["--no-sandbox"]
    )
    page = browser.new_page(has_touch=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(os.environ.get("APP_URL", "http://127.0.0.1:3000/"))
    page.get_by_role("link", name="Klassenfotoalbum").click()

    first = "Adventkranz im verschneiten Schiffsheck"
    second = "Winterliche Piratenpost im verschneiten Hafen"
    dialog = page.get_by_role("dialog")
    rows = page.locator(".album-page-select")

    page.get_by_role("button", name="Vorlagen ansehen").click()
    for template in (first, second, first):
        dialog.get_by_role("button", name=template, exact=True).click()
    dialog.get_by_role("button", name="3 Seiten hinzufügen", exact=True).click()
    expect(rows).to_have_text([f"1. {first}", f"2. {second}", f"3. {first}"])

    # Another batch can reuse an existing template. Cancel discards only that batch.
    page.get_by_role("button", name="Seiten hinzufügen", exact=True).click()
    dialog.get_by_role("button", name=first, exact=True).click()
    dialog.get_by_role("button", name="Abbrechen").click()
    expect(rows).to_have_count(3)
    page.get_by_role("button", name="Seiten hinzufügen", exact=True).click()
    expect(dialog.get_by_role("status")).to_have_text("0 ausgewählt")
    dialog.get_by_role("button", name=second, exact=True).click()
    dialog.get_by_role("button", name="1 Seite hinzufügen", exact=True).click()
    expect(rows).to_have_text([f"1. {first}", f"2. {second}", f"3. {first}", f"4. {second}"])

    handle = page.get_by_role("button", name=f"Seite 2 ziehen: {second}")
    source = handle.bounding_box()
    target = page.locator("#album-pages li").first.bounding_box()
    page.mouse.move(source["x"] + source["width"] / 2, source["y"] + source["height"] / 2)
    page.mouse.down()
    page.mouse.move(target["x"] + target["width"] / 2, target["y"] + target["height"] / 2, steps=14)
    page.mouse.up()
    expect(rows).to_have_text([f"1. {second}", f"2. {first}", f"3. {first}", f"4. {second}"])

    keyboard_handle = page.get_by_role("button", name=f"Seite 4 ziehen: {second}")
    keyboard_handle.focus()
    page.keyboard.press("Space")
    expect(keyboard_handle).to_have_attribute("aria-pressed", "true")
    # The sensor attaches its key listener after the activation event.
    page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
    page.keyboard.press("ArrowUp")
    expect(page.get_by_text("Position 3.", exact=True)).to_have_count(1)
    page.keyboard.press("Space")
    expected = [f"1. {second}", f"2. {first}", f"3. {second}", f"4. {first}"]
    expect(rows).to_have_text(expected)
    expect(page.locator("#album-storage")).to_have_text("Am Gerät gespeichert")
    page.reload()
    expect(rows).to_have_text(expected)
    handle = page.get_by_role("button", name=f"Seite 2 ziehen: {first}")
    source = handle.bounding_box()
    target = page.locator("#album-pages li").first.bounding_box()
    x = source["x"] + source["width"] / 2
    start = source["y"] + source["height"] / 2
    end = target["y"] + target["height"] / 2
    cdp = page.context.new_cdp_session(page)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": start}]})
    for step in range(1, 9):
        y = start + (end - start) * step / 8
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
    expect(page.get_by_text("Position 1.", exact=True)).to_have_count(1)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    expect(rows).to_have_text([f"1. {first}", f"2. {second}", f"3. {second}", f"4. {first}"])
    assert not errors, errors
    print("PASS ordered template batches, duplicates, mouse, touch and keyboard reorder, autosave")
