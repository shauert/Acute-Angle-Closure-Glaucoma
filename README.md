# Acute Angle-Closure Glaucoma

An interactive, narrated slide presentation on acute angle-closure glaucoma, in the Presentation Capsule player. It is hosted with GitHub Pages for embedding on a Google Site, and the same files are packaged as SCORM 1.2 for Canvas.

## Status

Build in progress on this branch as of December 22, 2026.

Ready now:

- The finalized script, used for the slides, captions, and checkpoints
- The five slide images and their HTML sources
- The player, carrying the three checkpoints for this topic
- The SCORM 1.2 manifest and wrapper

Still to come, once the narration is recorded:

- The four narration clips in audio/
- The narrated video and captions in media/
- The checkpoint pause and Watch again times in index.html, which are placeholders until they are computed from the audio

The main branch keeps the earlier build until this one is complete.

## What the student experiences

A narrated video that pauses automatically at three checkpoints:

| # | After slide | Activity | Scored |
|---|-------------|----------|--------|
| 1 | 2 | Multiple choice: diagnosis vignette, labeled as an invented teaching case | Yes |
| 2 | 3 | Sequencing: order of the emergency steps | Yes |
| 3 | 4 | Matching: each agent to its action | Yes |

Player rules: no skipping ahead of what has been watched, rewinding allowed, wrong answers can be retried or the student can watch that part again, and the completion screen reports checkpoints answered correctly on the first try. A score of 70 percent or better reports as passed.

## Repository layout

```
index.html    The entire player: markup, styles, and the checkpoint engine
media/        Narrated video, captions, poster, and the logo files
slides/       The five slide images (1280x720) used to build the video
audio/        The four narration clips, one per slide
slides-src/   HTML sources for the slides, for future edits and re-renders
scorm/        SCORM 1.2 wrapper and manifest for the Canvas package
remotelog.js  Optional per-question analytics logger (off until an endpoint is set)
```

## Build details

- Slides follow the ATSU brand standards: ATSU blue, navy, Montserrat and Roboto, with the ATSU-SOMA reverse logo on the title slide and the title centered.
- The video is assembled at 10 frames per second with a 0.4 second silence pad before and after each narration clip, and the references slide is held for 8 seconds at the end.
- Captions carry one cue per sentence of the script.

## Embedding on a Google Site

Host this folder with GitHub Pages, then in the Google Site use Insert, Embed, and paste the page address. The player fits the embed width and offers full screen.

## Canvas delivery

ATSU's Canvas blocks JavaScript in HTML files uploaded to course Files (confirmed December 16, 2026), so the player cannot run from the Files area. For Canvas, use the SCORM 1.2 package: index.html with `<script src="scorm.js"></script>` added after remotelog.js, plus scorm.js and imsmanifest.xml at the zip root, with the media folder as is. The player's built-in ScormWrapper hook then reports score, session time, status, and per-checkpoint interactions. Import the zip with the Canvas SCORM tool as a Page, which plays the package with no assignment and no gradebook entry.
