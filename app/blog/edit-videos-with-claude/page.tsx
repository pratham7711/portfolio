import type { Metadata } from 'next'
import Link from 'next/link'
import CopyPrompt from './CopyPrompt'
import { EDIT_PROMPT, INSTALL_PROMPT, SCRIPT_PROMPT, USE_PROMPT } from './prompts'
import styles from './post.module.css'

const URL = 'https://www.prathamsharma.in/blog/edit-videos-with-claude'
const TITLE = 'How I edit my videos with Claude'
const DESCRIPTION =
  'The two prompts behind my first reel, the feedback that fixed it, a recording checklist, and the free Claude Code skill I use now.'

export const metadata: Metadata = {
  title: `${TITLE} | Pratham Sharma`,
  description: DESCRIPTION,
  keywords: ['edit videos with Claude', 'Claude Code video editing', 'AI video editing prompt', 'reel script prompt'],
  alternates: { canonical: '/blog/edit-videos-with-claude' },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', url: URL, publishedTime: '2026-12-27', images: ['/media/og.jpg'], siteName: 'Pratham Sharma' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/media/og.jpg'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: '2026-12-27',
  mainEntityOfPage: URL,
  author: { '@id': 'https://www.prathamsharma.in/#person' },
}

const FEEDBACK: [string, string][] = [
  ['It feels like I am saying it in parts and not continuously. Be more strict in removing pauses.', 'Pauses were cut to under 0.2 seconds, so it sounded like one take.'],
  ['It looks AI edited. The animations look AI generated.', 'Small app-style boxes, bars and icons went. Big type and real footage came in.'],
  ['My mouth is open in the first and last frames.', 'Both became my own shot, out of focus, with a title on top.'],
  ['In the start I am not in the centre of the frame.', 'My face was tracked and centred.'],
  ['My face looks too crisp. Tone it down.', 'Sharpening was turned down until it looked like a camera again.'],
  ['The audio sounds like it is from far away.', 'The raw voice went through Adobe Podcast Enhance, with Speech at 100%.'],
]

export default function Post() {
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className={styles.top}>
        <Link href="/">Pratham Sharma</Link>
        <a href="https://www.instagram.com/prathamsharma.me/">@prathamsharma.me</a>
      </header>

      <main className={styles.post}>
        <h1>{TITLE}</h1>
        <p className={styles.lede}>
          I don&apos;t know how to edit videos. I talk to my phone, and Claude Code does the edit. Here are the prompts I
          used, including the ones that fixed it.
        </p>
        <time dateTime="2026-12-27">27 December 2026</time>

        <nav className={styles.toc} aria-label="In this post">
          <a href="#script">The script prompt</a>
          <a href="#record">Before you record</a>
          <a href="#edit">The editing prompt</a>
          <a href="#feedback">The feedback that fixed it</a>
          <a href="#skill">The free skill</a>
        </nav>

        <h2>How it works</h2>
        <ol>
          <li><strong>Get a script.</strong> Muse studied creators in my niche and suggested one. I made it sound like me.</li>
          <li><strong>Film it.</strong> A phone and a few takes of each line.</li>
          <li><strong>Hand it over.</strong> Claude Code cut it, coloured it, cleaned the sound, and added captions and animations.</li>
          <li><strong>Say what looks wrong.</strong> This is where the video gets good.</li>
        </ol>
        <p>
          You need Claude Code on a computer. It works on the video files on your machine and installs free tools such as
          ffmpeg when it needs them. Any phone camera is fine.
        </p>
        <p>
          My first reel went from 1:44 of recording to 0:23. It took 9 rounds of feedback and 5.4 hours of editing, and
          most of that went on redoing things I hadn&apos;t asked for clearly. The prompts below are cleaned-up versions
          with those lessons built in.
        </p>

        <h2 id="script">Prompt 1: the script</h2>
        <p>Use this with an AI that can search the web or social media. Replace everything in [brackets].</p>
        <CopyPrompt label="Script prompt" text={SCRIPT_PROMPT} />
        <p>Then rewrite it out loud. If you would never say a line to a friend, change it.</p>

        <h2 id="record">Before you record</h2>
        <ul>
          <li>Put the phone at eye level and don&apos;t move it between takes.</li>
          <li>Face a window or lamp. Never have it behind you.</li>
          <li>Stay in one spot, with space above your head for text.</li>
          <li>Record one line at a time, two or three takes each.</li>
          <li>Say the first line five different ways.</li>
          <li>Close your mouth for a second before and after every take. Those are your clean first and last frames.</li>
          <li>Get close to the phone. Distance is what makes a voice sound cheap.</li>
          <li>Film in 4K if you can, so there is room to crop.</li>
        </ul>

        <h2 id="edit">Prompt 2: the edit</h2>
        <p>Paste the whole thing into Claude Code as one message.</p>
        <CopyPrompt label="Editing prompt" text={EDIT_PROMPT} />

        <h2 id="feedback">The feedback that fixed it</h2>
        <p>My real notes, lightly tidied, and what changed each time.</p>
        <dl className={styles.feedback}>
          {FEEDBACK.map(([note, change]) => (
            <div key={note}>
              <dt>&ldquo;{note}&rdquo;</dt>
              <dd>{change}</dd>
            </div>
          ))}
        </dl>
        <p>
          When you give feedback, name the moment, say what feels wrong, and say what should stay. &ldquo;At 0:12 the boxes
          look like a template. Use big words instead. Keep the timing.&rdquo; That gets a better fix than &ldquo;make it
          better&rdquo;.
        </p>

        <h2 id="skill">Skip the long prompt</h2>
        <p>
          I turned my editing rules into a <a href="https://github.com/pratham7711/claude-video-editor">free skill for Claude Code</a>.
          Once it&apos;s installed, you hand it a clip and it already knows how to cut, caption, colour and check it.
        </p>
        <ol>
          <li>Install Claude Code from <a href="https://claude.com/claude-code">claude.com/claude-code</a>.</li>
          <li>
            Paste this into Claude Code:
            <CopyPrompt label="Install the skill" text={INSTALL_PROMPT} />
          </li>
          <li>
            Restart Claude Code and say:
            <CopyPrompt label="Edit a video" text={USE_PROMPT} />
          </li>
          <li>Watch it and give notes, the way I did above.</li>
        </ol>
        <p>
          The skill needs a Mac with an Apple chip, and I&apos;ve only tested it on mine. On anything else, use{' '}
          <a href="#edit">the editing prompt</a>.
        </p>

        <h2>What I used</h2>
        <ul>
          <li><a href="https://claude.com/claude-code">Claude Code</a> did the editing.</li>
          <li>
            <a href="https://muse.ai/join">Muse</a> studied creators in my niche and suggested the script. My invite code is{' '}
            <strong>CIPA07</strong>: enter it in Settings within 48 hours of joining and we both get 1 billion Muse tokens.
          </li>
          <li><a href="https://podcast.adobe.com/enhance">Adobe Podcast Enhance</a> cleaned up my voice.</li>
        </ul>

        <p className={styles.end}>
          Made something with this? Tag <a href="https://www.instagram.com/prathamsharma.me/">@prathamsharma.me</a>.
          I&apos;d like to see it.
        </p>
      </main>
    </div>
  )
}
