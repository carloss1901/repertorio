import { useMemo, useState } from 'react'
import { BookOpen, ChevronRight, CircleHelp, Heart, Home, Menu, Minus, Music2, Plus, Search, Settings2, Share2, SlidersHorizontal, Sparkles, X } from 'lucide-react'

const songs = [
  { title: 'Luz en el portal', artist: 'Villancicos', key: 'G', tags: ['Navidad', 'Fácil'], tone: 'G' },
  { title: 'Noche de paz', artist: 'Tradicional', key: 'C', tags: ['Clásico'], tone: 'C' },
  { title: 'Campana sobre campana', artist: 'Tradicional', key: 'D', tags: ['Alegre'], tone: 'D' },
  { title: 'Los peces en el río', artist: 'Tradicional', key: 'Am', tags: ['Popular'], tone: 'Am' },
  { title: 'Ven a cantar', artist: 'Casa Aurora', key: 'G', tags: ['Contemporáneo'], tone: 'G' },
]

const sections = [
  { label: 'INTRO', lines: [{ chords: 'G                 D', text: 'Luz que despierta la noche' }] },
  { label: 'ESTROFA 1', lines: [
    { chords: 'G                 D', text: 'Hoy se enciende una estrella en el cielo' },
    { chords: 'Em                C', text: 'y la casa se llena de paz,' },
    { chords: 'G                 D', text: 'cada voz que se une en el tiempo' },
    { chords: 'C                 D', text: 'hace al mundo volver a cantar.' },
  ] },
  { label: 'CORO', lines: [
    { chords: 'G                 D', text: 'Ven, abramos las puertas al día,' },
    { chords: 'Em                C', text: 'ven, que hay luz en el portal.' },
    { chords: 'G                 D', text: 'Con el corazón lleno de alegría,' },
    { chords: 'C          D      G', text: 'hoy volvemos a celebrar.' },
  ] },
  { label: 'ESTROFA 2', lines: [
    { chords: 'G                 D', text: 'Una historia se cuenta en familia,' },
    { chords: 'Em                C', text: 'un abrazo nos vuelve a reunir.' },
    { chords: 'G                 D', text: 'Que la música cuide este instante' },
    { chords: 'C                 D', text: 'y nos enseñe de nuevo a vivir.' },
  ] },
  { label: 'CORO', lines: [
    { chords: 'G                 D', text: 'Ven, abramos las puertas al día,' },
    { chords: 'Em                C', text: 'ven, que hay luz en el portal.' },
    { chords: 'G                 D', text: 'Con el corazón lleno de alegría,' },
    { chords: 'C          D      G', text: 'hoy volvemos a celebrar.' },
  ] },
]

const NOTE_INDEX = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 }
const AMERICAN_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const LATIN_NOTES = { C: 'DO', 'C#': 'DO#', D: 'RE', 'D#': 'RE#', E: 'MI', F: 'FA', 'F#': 'FA#', G: 'SOL', 'G#': 'SOL#', A: 'LA', 'A#': 'LA#', B: 'SI' }

function transposeChord(note, amount) {
  const normalized = note.replace('♭', 'b').replace('b', '#')
  const index = NOTE_INDEX[normalized] ?? 0
  return AMERICAN_NOTES[(index + amount + 120) % 12]
}

function formatChord(note, notation) {
  return notation === 'latin' ? LATIN_NOTES[note] : note
}

function ChordLine({ line, showChords, fontScale, transpose, notation }) {
  const chordString = line.chords.replace(/([A-G](?:#|b)?)/g, (note) => formatChord(transposeChord(note, transpose), notation))
  const parts = chordString.split(/(?=\s{2,})/).filter(Boolean)
  return <div className="chord-line" style={{ fontSize: `${fontScale}px` }}>
    {showChords && <div className="chords">{parts.map((part, index) => <span key={`${part}-${index}`}>{part.trim()}</span>)}</div>}
    <div className="lyrics">{line.text}</div>
  </div>
}

function App() {
  const [activeSong, setActiveSong] = useState(songs[0])
  const [query, setQuery] = useState('')
  const [showChords, setShowChords] = useState(true)
  const [fontScale, setFontScale] = useState(18)
  const [transpose, setTranspose] = useState(0)
  const [notation, setNotation] = useState('american')
  const [liked, setLiked] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [toast, setToast] = useState('')
  const filteredSongs = useMemo(() => songs.filter((song) => `${song.title} ${song.artist}`.toLowerCase().includes(query.toLowerCase())), [query])
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2200) }
  const selectSong = (song) => { setActiveSong(song); setMobileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const changeTranspose = (amount) => setTranspose((value) => Math.max(-5, Math.min(5, value + amount)))

  return <div className="songbook-app">
    <header className="app-header">
      <div className="header-brand"><span className="brand-mark">✦</span><span>villancicos<span className="brand-dot">.</span></span></div>
      <button className="mobile-menu-button" onClick={() => setMobileMenu((value) => !value)} aria-label="Abrir canciones"><Menu size={21} /></button>
      <div className="header-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar canción o artista" aria-label="Buscar canción o artista" />{query && <button onClick={() => setQuery('')} aria-label="Limpiar búsqueda"><X size={14} /></button>}</div>
      <div className="header-actions"><button className="header-link" onClick={() => notify('Guía de acordes próximamente')}><CircleHelp size={17} /> Guía</button><button className="header-link" onClick={() => notify('Preferencias guardadas')}><Settings2 size={17} /></button></div>
    </header>
    <div className="songbook-layout">
      <aside className={`song-list-sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="sidebar-title"><div><span className="eyebrow">MI CANCIONERO</span><h2>Mis canciones</h2></div><button onClick={() => notify('Nueva colección próximamente')} aria-label="Nueva colección"><Plus size={17} /></button></div>
        <div className="collection-tabs"><button className="selected">Todas <span>{songs.length}</span></button><button>Favoritas <span>1</span></button></div>
        <div className="song-list">{filteredSongs.map((song) => <button className={`song-list-item ${song.title === activeSong.title ? 'selected' : ''}`} key={song.title} onClick={() => selectSong(song)}><span className="song-list-icon"><Music2 size={15} /></span><span className="song-list-copy"><strong>{song.title}</strong><small>{song.artist}</small></span><span className="song-key">{song.key}</span></button>)}{filteredSongs.length === 0 && <p className="no-results">No encontramos esa canción.</p>}</div>
        <div className="sidebar-note"><Sparkles size={16} /><span><strong>Tu repertorio</strong><small>5 canciones guardadas</small></span></div>
      </aside>
      <main className="song-page">
        <div className="breadcrumbs"><button onClick={() => notify('Estás en tu cancionero')}><Home size={14} /> Inicio</button><ChevronRight size={13} /><span>Villancicos</span><ChevronRight size={13} /><span>{activeSong.title}</span></div>
        <section className="song-heading"><div className="song-heading-copy"><div className="song-label"><span className="live-dot" /> CANCIÓN CON ACORDES</div><h1>{activeSong.title}</h1><p>Tradicional · <span>Versión para guitarra</span></p><div className="tag-row">{activeSong.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="song-heading-actions"><button className={`round-action ${liked ? 'liked' : ''}`} onClick={() => setLiked((value) => !value)} aria-label="Guardar en favoritas"><Heart size={19} fill={liked ? 'currentColor' : 'none'} /></button><button className="round-action" onClick={() => notify('Enlace copiado')} aria-label="Compartir"><Share2 size={18} /></button></div></section>
        <div className="song-controls"><div className="control-group"><span>Tono</span><button onClick={() => changeTranspose(-1)} aria-label="Bajar medio tono"><Minus size={14} /></button><strong>{formatChord(transposeChord(activeSong.tone, transpose), notation)}</strong><button onClick={() => changeTranspose(1)} aria-label="Subir medio tono"><Plus size={14} /></button></div><div className="control-divider" /><button className={`notation-toggle ${notation === 'american' ? 'on' : ''}`} onClick={() => setNotation((value) => value === 'american' ? 'latin' : 'american')}><span>{notation === 'american' ? 'C' : 'DO'}</span> {notation === 'american' ? 'Americana' : 'Latina'}</button><div className="control-divider" /><button className={`control-toggle ${showChords ? 'on' : ''}`} onClick={() => setShowChords((value) => !value)}><Music2 size={16} /> {showChords ? 'Ocultar acordes' : 'Mostrar acordes'}</button><div className="control-divider" /><div className="font-control"><span>Aa</span><button onClick={() => setFontScale((value) => Math.max(15, value - 1))}>A−</button><button onClick={() => setFontScale((value) => Math.min(23, value + 1))}>A+</button></div></div>
        <article className="lyrics-card"><div className="lyrics-card-top"><div><span className="sheet-kicker">LETRA Y ACORDES</span><p>{notation === 'american' ? 'C = DO · D = RE · E = MI' : 'DO = C · RE = D · MI = E'}</p></div><button className="print-button" onClick={() => notify('Vista de impresión próximamente')}><SlidersHorizontal size={15} /> Ajustes</button></div><div className="lyrics-sheet"><div className="song-meta-line"><span>Capo: <strong>no</strong></span><span>Ritmo: <strong>↓ ↓↑ ↑↓↑</strong></span></div>{sections.map((section, index) => <section className="lyric-section" key={`${section.label}-${index}`}><h3>{section.label}</h3>{section.lines.map((line, lineIndex) => <ChordLine key={`${section.label}-${lineIndex}`} line={line} showChords={showChords} fontScale={fontScale} transpose={transpose} notation={notation} />)}</section>)}<div className="end-mark">✦</div></div></article>
        <div className="song-navigation"><button onClick={() => notify('Esta es la primera canción')}><ChevronRight size={17} className="flip" /> Anterior</button><button onClick={() => selectSong(songs[(songs.findIndex((song) => song.title === activeSong.title) + 1) % songs.length])}>Siguiente <ChevronRight size={17} /></button></div>
      </main>
    </div>
    <footer className="mobile-bottom"><button><BookOpen size={19} /><span>Cancionero</span></button><button onClick={() => setLiked((value) => !value)} className={liked ? 'active' : ''}><Heart size={19} fill={liked ? 'currentColor' : 'none'} /><span>Favoritas</span></button><button onClick={() => notify('Ajustes de lectura')}><SlidersHorizontal size={19} /><span>Ajustes</span></button></footer>
    {toast && <div className="toast">✦ {toast}</div>}
  </div>
}

export default App
