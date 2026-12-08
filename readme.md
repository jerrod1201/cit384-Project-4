# CIT-384 Project 4: Chrome DevTools, Device Mode, and Lighthouse

This copy of the Giga Pet project is ready for the Network, mobile device, and Lighthouse deliverables.

Live Site: https://jerrod1201.github.io/cit384-Project-4/

## Run the project

Serve this folder over HTTP, then open `http://localhost:PORT/` in Chrome and open DevTools with **F12**. The project includes examples of `console.info()`, `console.log()`, `console.warn()`, `console.error()`, `console.table()`, `console.group()` / `console.groupEnd()`, and `%c` styling.

Open **DevTools practice triggers** to generate a missing-image network error, an uncaught `TypeError`, or a long-handler violation. Click a pet action to add a `[User action]` Console message.

## Console filtering examples

These are browser DevTools controls, not filters rendered by the game:

1. In the Console, open **All levels** and select Info, Warnings, or Errors to isolate each level.
2. Enter `Maximus` in the filter field to search message text.
3. Enter `/Maximus|User action/` to filter with a regular expression.
4. Enter `url:script.js` to show messages whose source is the project script. Generate the missing-image request, then search for `url:missing-devtools-demo.png` to find its browser/network error.
5. Open the Console sidebar and select **User messages** (if available in the browser version), or enter `[User action]` in the filter field to isolate messages logged after pet actions.

The page logs representative messages when it loads. Use **DevTools practice triggers** and the pet-action buttons to create fresh browser/network and user-action messages for filtering.

## Debugging exercise

1. Temporarily change the weight update in `clickedPlayButton()` from `-= 1` to `+= 1`, reload, and click **Play** to reproduce the incorrect increase.
2. In **Sources**, open `script.js` and set a line breakpoint on the weight update.
3. Click **Play** to pause. Inspect `pet_info` in **Scope**, add `pet_info.weight` to **Watch**, and evaluate `pet_info.weight` in the Console drawer while paused.
4. Fix the line to `-= 1`, save the source, then click **Play** again to verify the weight decreases. The checked-in code contains the fix.

## Submission

Save the labeled DevTools screenshots and the assignment PDF in `assets/`.
