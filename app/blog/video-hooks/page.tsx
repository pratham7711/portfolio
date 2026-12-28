import type { Metadata } from 'next'
import Link from 'next/link'
import CopyPrompt from '../edit-videos-with-claude/CopyPrompt'
import styles from '../edit-videos-with-claude/post.module.css'

const URL = 'https://www.prathamsharma.in/blog/video-hooks'
const TITLE = 'Free video hooks, and how I study winning videos'
const DESCRIPTION =
  'The free hook libraries I found, the seven hook types, and a free Claude skill that compares your videos with the winning ones in your niche.'

export const metadata: Metadata = {
  title: `${TITLE} | Pratham Sharma`,
  description: DESCRIPTION,
  keywords: ['free video hooks', 'hook clips for reels', 'Claude skill content analysis', 'YouTube Shorts analysis', 'anticipation hook'],
  alternates: { canonical: '/blog/video-hooks' },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', url: URL, publishedTime: '2026-12-28', images: ['/media/og.jpg'], siteName: 'Pratham Sharma' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/media/og.jpg'] },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: '2026-12-28',
  mainEntityOfPage: URL,
  author: { '@id': 'https://www.prathamsharma.in/#person' },
}

const LIBRARIES: [string, string, string][] = [
  ['SocialBu hook library', 'https://video-hooks.socialbu.com/', 'The biggest one here. Every clip has a title that says what happens, so you can search it.'],
  ['My Hook Videos', 'https://myhookvideos.com/', 'Falls, near misses, animals and strange objects.'],
  ['HooksVideos', 'https://hooksvideos.freeforall.dev/hooks', 'Sorted by category. The falling worker in my Day 3 video came from here.'],
  ['1200+ viral hooks (Google Drive)', 'https://drive.google.com/drive/folders/14YII9Cz_jhxdecT4lpjLiz1wxtZGAS_i', 'A big shared folder. Quality varies a lot.'],
  ['Viral Hook Master', 'https://viralhookmaster.com/', 'A small set.'],
  ['ViralHooks.org', 'https://viralhooks.org/', 'A small set, split by topic.'],
]

const HOOKS: [string, string][] = [
  ['Anticipation', 'Something is about to touch, fall or break. You wait to see it happen.'],
  ['Danger', 'Someone is at risk, and you want to know if it ends well.'],
  ['Curiosity', 'An object or texture you can’t place.'],
  ['Pattern break', 'Something impossible or out of place.'],
  ['Transformation', 'A before that is clearly heading to an after.'],
  ['Result first', 'The ending comes first, then how it happened.'],
  ['Satisfying', 'Things fit, cut or press perfectly.'],
]

const INSTALL = `Install this skill for me: https://github.com/pratham7711/reel-analyst
Clone it into ~/.claude/skills/reel-analyst. Check that yt-dlp and ffmpeg are installed, and install them with Homebrew if they are not. Then tell me it's ready.`

const USE = `Analyse the winning Shorts in [your niche] and compare them with my channel [@yourhandle].
My numbers from YouTube Studio: [video link] had [X]% stayed to watch, posted at [time].
Give me three things to change in my next video.`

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
          On YouTube, 23% of people stayed to watch my first video. On the second, which opened with a hook clip, 60% stayed. Here is where I get
          the clips, and the free skill I use to study what works.
        </p>
        <time dateTime="2026-12-28">28 December 2026</time>

        <nav className={styles.toc} aria-label="In this post">
          <a href="#libraries">Free hook libraries</a>
          <a href="#types">Seven kinds of hook</a>
          <a href="#use">How to use one</a>
          <a href="#skill">The free skill that studies winning videos</a>
          <a href="#found">What it told me</a>
        </nav>

        <h2 id="libraries">Free hook libraries</h2>
        <p>I downloaded about 1,800 clips from these. Start with the first three.</p>
        <ul>
          {LIBRARIES.map(([name, href, note]) => (
            <li key={href}>
              <a href={href}>{name}</a>. {note}
            </li>
          ))}
        </ul>
        <p>
          <strong>Before you post one:</strong> these sites are free to download from, but most of the clips were filmed by someone else and I found no
          reuse licence on them. The owner can still claim or take down your video. Your own clip is always the safest hook.
        </p>

        <h2 id="types">Seven kinds of hook</h2>
        <dl className={styles.feedback}>
          {HOOKS.map(([name, why]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{why}</dd>
            </div>
          ))}
        </dl>

        <h2 id="use">How to use one</h2>
        <ol>
          <li><strong>Pick a clip that is already moving</strong> in its first frame.</li>
          <li><strong>Let it play alone</strong> for about two seconds. Don&apos;t talk over it.</li>
          <li><strong>Freeze it before the payoff.</strong> If people see the landing, they can leave.</li>
          <li><strong>Step in and talk.</strong> Your first line has to connect the clip to your video.</li>
        </ol>

        <h2 id="skill">The free skill that studies winning videos</h2>
        <p>
          <a href="https://github.com/pratham7711/reel-analyst">reel-analyst</a> is a skill for Claude Code. It finds the YouTube Shorts in your niche that
          got at least twice their creator&apos;s usual views, then puts them next to ordinary videos and yours. You get charts, the first 3 seconds of
          every winner, and three things to change.
        </p>
        <ol>
          <li>Install Claude Code from <a href="https://claude.com/claude-code">claude.com/claude-code</a>.</li>
          <li>
            Paste this into Claude Code:
            <CopyPrompt label="Install the skill" text={INSTALL} />
          </li>
          <li>
            Restart Claude Code and say:
            <CopyPrompt label="Study my niche" text={USE} />
          </li>
        </ol>
        <p>It reads public YouTube pages only, so it needs no login or API key. It doesn&apos;t work on Instagram or TikTok.</p>

        <h2 id="found">What it told me</h2>
        <p>
          I ran it on 28 December 2026. It compared my two Shorts with 44 others from six creators. Nine of those 44 were winners.
        </p>
        <ul>
          <li>
            <strong>Winners start talking at once.</strong> Their first word came at 0.1 seconds. Mine came at 1.4.
          </li>
          <li>
            <strong>Winners were longer.</strong> 77 seconds, against 45 for the other videos and 27.5 for mine.
          </li>
          <li>
            <strong>Winners had shorter titles.</strong> 6 words, against 12 for mine.
          </li>
        </ul>
        <p>These are middle values from a small group. They show what winners have in common, not why they won.</p>

        <h2>Two more free skills</h2>
        <ul>
          <li>
            <a href="https://github.com/mvanhorn/last30days-skill">last30days</a> by mvanhorn finds what people are saying about any topic this month. Good
            for deciding what to talk about.
          </li>
          <li>
            <a href="https://github.com/pratham7711/claude-video-editor">claude-video-editor</a> is mine. It edits the video.{' '}
            <Link href="/blog/edit-videos-with-claude">Here is how I use it</Link>.
          </li>
        </ul>

        <p className={styles.end}>
          Tried a hook? Tag <a href="https://www.instagram.com/prathamsharma.me/">@prathamsharma.me</a>. I&apos;d like to see it.
        </p>
      </main>
    </div>
  )
}
