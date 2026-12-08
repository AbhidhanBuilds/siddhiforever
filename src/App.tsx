import { useEffect, useRef, useState } from 'react'
import { chapters, finalMessage, letters, people } from './data/content'
import { memories, videoMemories } from './data/memories'

type Page = 'gift' | 'map' | 'chapter' | 'gallery' | 'letters' | 'final'
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

function Background({ file }: { file?: string }) {
  const [failed, setFailed] = useState(false)
  return <div className="background" aria-hidden="true">
    {file && !failed && <video key={file} autoPlay muted loop playsInline preload="metadata" onError={() => setFailed(true)}><source src={publicAsset(`videos/${file}`)} type="video/mp4" /></video>}
    <div className="ambient" /><div className="grain" />
  </div>
}

function AudioControl({ enabled }: { enabled: boolean }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  useEffect(() => { if (enabled && audio.current && !playing) { audio.current.volume = .28; audio.current.play().then(() => setPlaying(true)).catch(() => {}) } }, [enabled, playing])
  const toggle = () => { const a = audio.current; if (!a) return; if (playing) { a.pause(); setPlaying(false) } else a.play().then(() => setPlaying(true)).catch(() => {}) }
  return <><audio ref={audio} loop preload="metadata" onError={() => setPlaying(false)}><source src={publicAsset('audio/our-song.mp3')} type="audio/mpeg" /></audio>{enabled && <div className="music-control"><button aria-label={playing ? 'Pause music' : 'Play music'} onClick={toggle}>{playing ? 'Ⅱ' : '▶'}</button><span className={playing ? 'wave active' : 'wave'}>▁▃▅▂</span><button aria-label="Toggle mute" onClick={() => { if (audio.current) { audio.current.muted = !muted; setMuted(!muted) } }}>{muted ? '◌' : '◖'}</button></div>}</>
}

function Gift({ onEnter }: { onEnter: () => void }) {
  const [opened, setOpened] = useState(false)
  return <main className="gift-page"><Background file="intro.mp4" /><div className="intro-copy"><p className="eyebrow">Someone has made something special for you...</p><div className={opened ? 'gift opened' : 'gift'}><div className="lid"><i /></div><div className="box"><b /></div><span className="bow">✦</span></div>{!opened ? <><p>For Siddhi, with all my love.</p><button className="primary" onClick={() => setOpened(true)}>Unwrap Your Gift <em>♡</em></button></> : <div className="emerging"><span className="letter-icon">♡</span><p>I made a little world for us. A place where every picture, every moment, and every word holds a little piece of my heart.</p><button className="primary" onClick={onEnter}>Enter Our Little World</button></div>}</div></main>
}

function Nav({ page, go, progress }: { page: Page; go: (p: Page) => void; progress: number }) {
  if (page === 'gift' || page === 'final') return null
  return <nav><button onClick={() => go('map')}>Our Journey</button><button onClick={() => go('gallery')}>Memories</button><button onClick={() => go('letters')}>Love Letters</button><span>{progress} of 6 discovered</span></nav>
}

function JourneyMap({ unlocked, select }: { unlocked: number; select: (id: number) => void }) {
  return <section className="page map"><header><p className="eyebrow">Forever, Siddhi</p><h1>Our Story, <i>One Memory</i> at a Time.</h1><p>Every little moment brought us here. Let's go through them again.</p><div className="progress"><b style={{ width: `${(unlocked / 6) * 100}%` }} /> <span>{unlocked} of 6 memories discovered</span></div></header><div className="path"><span /></div><div className="chapter-grid">{chapters.map(c => { const locked = c.id > unlocked; return <button className={`chapter-card ${locked ? 'locked' : ''}`} disabled={locked} onClick={() => select(c.id)} key={c.id}><small>0{c.id} {locked ? '— sealed' : '— discovered'}</small><strong>{c.icon}</strong><h2>{c.title}</h2><p>{c.short}</p><b>{locked ? '✦' : '✓'}</b></button> })}</div></section>
}

function Chapter({ chapter, finish, back }: { chapter: typeof chapters[number]; finish: () => void; back: () => void }) {
  const [revealed, setRevealed] = useState(false)
  const [more, setMore] = useState(false)
  return <section className="page chapter"><Background file={chapter.video} /><button className="back" onClick={back}>← Journey map</button><article><p className="eyebrow">Chapter 0{chapter.id}</p>{chapter.date && <div className="date">{chapter.date}</div>}<h1>{chapter.title}</h1>{!revealed ? <><div className="chapter-symbol">{chapter.icon}</div><button className="primary" onClick={() => setRevealed(true)}>{chapter.action}</button></> : <div className="story"><p>{chapter.copy}</p>{chapter.forever && <>{!more ? <button className="soft-button" onClick={() => setMore(true)}>And one honest thing...</button> : <><p>{chapter.forever}</p><p className="forever-letter">{chapter.letter}</p></>}</>}{(chapter.id !== 6 || more) && <button className="primary" onClick={finish}>{chapter.id === 6 ? 'There is one last surprise' : 'Continue Our Story'} <em>→</em></button>}</div>}</article></section>
}

function Gallery({ close }: { close: () => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null)
  const dismiss = () => { setSelected(null); setSelectedVideo(null) }
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === 'Escape' && dismiss(); addEventListener('keydown', h); return () => removeEventListener('keydown', h) }, [])
  return <section className="page gallery"><button className="back" onClick={close}>← Journey map</button><header><p className="eyebrow">Our Little Book of Memories</p><h1>Moments I Never Want <i>to Forget.</i></h1><p>Twenty photographs and six video memories, collected with love.</p></header><div className="masonry">{memories.map((m, i) => <button key={m.path} onClick={() => setSelected(i)} className={`photo photo-${i % 5}`}><img src={publicAsset(m.path)} alt={m.caption || 'A shared memory'} /><em>{m.caption || `Memory ${String(i + 1).padStart(2, '0')}`}</em></button>)}{videoMemories.map((m, i) => <button key={m.path} onClick={() => setSelectedVideo(i)} className="video-card"><video muted playsInline preload="metadata"><source src={publicAsset(m.path)} /></video><span>▶</span><em>{m.label}</em></button>)}</div>{selected !== null && <div className="lightbox" onClick={dismiss}><button onClick={dismiss}>×</button><div onClick={e => e.stopPropagation()}><img src={publicAsset(memories[selected].path)} alt={memories[selected].caption || 'A shared memory'} /><p>{memories[selected].caption || `Memory ${String(selected + 1).padStart(2, '0')}`}</p><span><button onClick={() => setSelected((selected + memories.length - 1) % memories.length)}>←</button>{selected + 1} / {memories.length}<button onClick={() => setSelected((selected + 1) % memories.length)}>→</button></span></div></div>}{selectedVideo !== null && <div className="lightbox" onClick={dismiss}><button onClick={dismiss}>×</button><div onClick={e => e.stopPropagation()}><video className="memory-player" controls autoPlay playsInline><source src={publicAsset(videoMemories[selectedVideo].path)} /></video><p>{videoMemories[selectedVideo].label}</p></div></div>}</section>
}

function Letters({ close }: { close: () => void }) { const [open, setOpen] = useState<number | null>(null); return <section className="page letters"><button className="back" onClick={close}>← Journey map</button><header><p className="eyebrow">Little Letters, Just For You</p><h1>For whenever you need a <i>little reminder.</i></h1></header><div className="envelopes">{letters.map(([title, copy], i) => <button className={open === i ? 'envelope open' : 'envelope'} onClick={() => setOpen(open === i ? null : i)} key={title}><span>♡</span><strong>{title}</strong>{open === i && <p>{copy}</p>}</button>)}</div></section> }

function FinalGift({ done }: { done: boolean }) { const [opened, setOpened] = useState(done); return <section className="final"><Background file="forever.mp4" />{!opened ? <div><p className="eyebrow">The final page</p><h1>There's one last thing<br />I saved just for you.</h1><div className="chest">✧</div><button className="primary" onClick={() => setOpened(true)}>Open Your Final Surprise</button></div> : <article><p className="eyebrow">So, Siddhi...</p><p className="final-copy">{finalMessage}</p><h1>I LOVE YOU, SIDDHI.</h1><h2>More than yesterday, less than tomorrow.</h2><p className="signature">Forever yours,<br />Abhidhan.</p></article>}</section> }

export default function App() {
  const [page, setPage] = useState<Page>('gift'); const [unlocked, setUnlocked] = useState(1); const [active, setActive] = useState(1); const [music, setMusic] = useState(false); const [final, setFinal] = useState(false)
  const enter = () => { setMusic(true); setPage('map') }
  const select = (id: number) => { setActive(id); setPage('chapter') }
  const finish = () => { if (active === 6) { setFinal(true); setPage('final') } else { setUnlocked(u => Math.max(u, active + 1)); setPage('map') } }
  return <><AudioControl enabled={music} /><Nav page={page} go={setPage} progress={unlocked} />{page === 'gift' && <Gift onEnter={enter} />}{page === 'map' && <JourneyMap unlocked={unlocked} select={select} />}{page === 'chapter' && <Chapter chapter={chapters[active - 1]} finish={finish} back={() => setPage('map')} />}{page === 'gallery' && <Gallery close={() => setPage('map')} />}{page === 'letters' && <Letters close={() => setPage('map')} />}{page === 'final' && <FinalGift done={final} />}</>
}
