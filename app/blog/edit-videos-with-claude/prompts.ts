export const SCRIPT_PROMPT = `Look at short videos from people who are doing well in my niche: [YOUR NICHE].
Study 10 to 15 of their best ones. For each, tell me:
- the exact first line
- what is on screen in the first 2 seconds
- how it ends

Then suggest a script for my video about [YOUR TOPIC].

Rules:
- [25] seconds, short spoken sentences.
- The first line must work in under 2 seconds. No greeting.
- One idea only.
- Give viewers something they can use.
- Only use facts I give you. If you need a number, ask me.
- Give me 5 different first lines to choose from.

About me: [WHO YOU ARE, IN 2 LINES]`

export const EDIT_PROMPT = `You are my video editor. Turn my raw clip into a finished vertical video.
Raw clip: [FILE PATH]
Script, in order. Keep every line and don't reword it: [PASTE SCRIPT]

FIRST
- Transcribe the clip and pick my best take of every line.
- If a line is unusable, tell me which one to record again. Don't guess.
- Show me 3 still frames and 5 seconds of video before you build the rest.

CUT
- Remove every pause over 0.2 seconds, plus breaths, repeats and mistakes.
- It should sound like one continuous take.

PICTURE
- 1080x1920, 30 fps, about [25] seconds.
- Keep my face centred, with my eyes at the same height in every shot.
- Fix white balance and exposure so my skin looks natural.
- Dim the background slightly. Keep my real room.
- Go easy on sharpening. My face should not look crisp or processed.

TEXT AND ANIMATION
- Word-by-word captions, all in one spot, clear of the app's buttons.
- No text smaller than 36 px.
- Land every animation on the exact word it belongs to.
- Dark background, white text, one accent colour.
- Use big type and my real footage or screens.
- No fake app windows, placeholder bars, fake cursors, invented numbers, emojis or stock footage.
- Never cover my face. Never show the same words twice in one frame.

SOUND
- Clean my voice and keep it well above everything else.
- Soft clicks and pops only. No copyrighted music.

FIRST AND LAST FRAME
- My mouth must not be hanging open on either one.
- The last frame should cut cleanly back to the first.

BEFORE YOU SHOW ME
- Watch the finished file and list anything that looks off, then fix it.
- Transcribe the final audio and check that every word survived.
- Don't post anything anywhere.`

export const INSTALL_PROMPT = `Install this skill for me and set up everything its README asks for:
https://github.com/pratham7711/claude-video-editor`

export const USE_PROMPT = `Edit this video: [FILE PATH]`
