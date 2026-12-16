# Acute Ocular Emergencies, non-SCORM web version

An interactive, narrated slide presentation on acute angle-closure glaucoma for the ATSU-SOMA Microlearning program, in the same player as the MDS sample. For embedding on a Google Site via GitHub Pages.

## Status

Complete and ready to host. The narrated video runs 3:08 (narration by ElevenLabs, Riley voice), captions are in media/acute-ocular-narrated.vtt, and the three checkpoint times are set from the audio. Branding follows the ATSU brand standards: ATSU blue, navy, Montserrat and Roboto, with the ATSU-SOMA reverse logo on the title slide.

## What the student experiences

A narrated video that pauses automatically at three checkpoints:

| # | After slide | Activity | Scored |
|---|-------------|----------|--------|
| 1 | 2 | Multiple choice: mechanism vignette | Yes |
| 2 | 3 | Sequencing: order of the emergency treatments | Yes |
| 3 | 4 | Multiple choice: the contraindicated medication | Yes |

Player rules are the same as the MDS sample: no fast-forwarding, real retries with Watch again, completion scoring (70 percent or better reports as passed).

## Repository layout

```
index.html    The entire player: markup, styles, and the checkpoint engine
media/        Narrated video, captions, poster, and the logo files
slides/       The five slide images (1280x720) used to build the video
audio/        The four ElevenLabs narration clips, one per slide
slides-src/   HTML sources for the slides, for future edits and re-renders
remotelog.js  Optional per-question analytics logger (off until an endpoint is set)
```

## Embedding on a Google Site

Host this folder with GitHub Pages, then in the Google Site use Insert, Embed, and paste the page URL. The player fits the embed width and offers full screen.

## Canvas delivery

ATSU's Canvas blocks JavaScript in HTML files uploaded to course Files (confirmed December 16, 2026), so this player cannot run from the Files area. For Canvas, package it as SCORM 1.2 instead: index.html (with `<script src="scorm.js"></script>` added after remotelog.js) plus scorm/scorm.js and scorm/imsmanifest.xml at the zip root, with the media folder as is. The player's built-in ScormWrapper hook then reports score, session time, status, and per-checkpoint interactions. Import the zip with the Canvas SCORM tool and set the created assignment to Not Graded.
