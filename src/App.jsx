import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronRight, Menu, Minus, Moon, Music2, Plus, Share2, SlidersHorizontal, Sparkles, Sun } from 'lucide-react'

const songs = [
  { title: 'Luz en el portal', artist: 'Villancicos', key: 'G', tags: ['Navidad', 'Fácil'], tone: 'G' },
  { title: 'Noche de paz', artist: 'Tradicional', key: 'C', tags: ['Clásico'], tone: 'C' },
  { title: 'Campana sobre campana', artist: 'Tradicional', key: 'D', tags: ['Alegre'], tone: 'D' },
  { title: 'Los peces en el río', artist: 'Tradicional', key: 'Am', tags: ['Popular'], tone: 'Am' },
  { title: 'Ven a cantar', artist: 'Casa Aurora', key: 'G', tags: ['Contemporáneo'], tone: 'G' },
  { title: 'He decidido seguir a Cristo', artist: 'Tradicional', key: 'C', tags: ['Adoración'], tone: 'C' },
  { title: 'Hallé un Buen Amigo', artist: 'Tradicional', key: 'C', tags: ['Himno'], tone: 'C' },
  { title: 'Cuando Allá Se Pase Lista', artist: 'Himnos Antiguos', key: 'Bb', tags: ['Gospel'], tone: 'Bb' },
  { title: 'No Puede el Mundo Ser Mi Hogar', artist: 'Tradicional', key: 'C', tags: ['Gospel'], tone: 'C' },
]

const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const songFromLocation = () => songs.find((song) => slugify(song.title) === window.location.hash.replace(/^#\/?/, '')) ?? songs[0]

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

const decidedSections = [
  { label: 'INTRO: C', lines: [] },
  { label: 'VERSO 1', lines: [
    { chords: 'C', text: 'He decidido seguir a Cristo' },
    { chords: 'F                    C', text: 'He decidido seguir a Cristo' },
    { chords: 'C        E7              Am', text: 'He decidido seguir a Cristo' },
    { chords: '          C         G      C', text: 'No vuelvo atrás, no vuelvo atrás' },
  ] },
  { label: 'VERSO 2', lines: [
    { chords: 'C', text: 'La cruz delante, el mundo atrás' },
    { chords: 'F                    C', text: 'La cruz delante, el mundo atrás' },
    { chords: 'C        E7              Am', text: 'La cruz delante, el mundo atrás' },
    { chords: '          C         G      C', text: 'No vuelvo atrás, no vuelvo atrás' },
  ] },
  { label: 'CORO', lines: [
    { chords: 'C', text: 'El Rey de gloria me ha transformado' },
    { chords: 'F                    C', text: 'El Rey de gloria me ha transformado' },
    { chords: 'C        E7              Am', text: 'El Rey de gloria me ha transformado' },
    { chords: '          C         G      C', text: 'No vuelvo atrás, no vuelvo atrás' },
  ] },
  { label: 'VERSO 3', lines: [
    { chords: 'C', text: 'Aunque ninguno vaya conmigo' },
    { chords: 'F                    C', text: 'Aunque ninguno vaya conmigo' },
    { chords: 'C        E7              Am', text: 'Aunque ninguno vaya conmigo' },
    { chords: '          C         G      C', text: 'Yo sigo a Cristo, no vuelvo atrás' },
  ] },
  { label: 'VERSO 4', lines: [
    { chords: 'C', text: 'La vida vieja ya he dejado' },
    { chords: 'F                    C', text: 'La vida vieja ya he dejado' },
    { chords: 'C        E7              Am', text: 'La vida vieja ya he dejado' },
    { chords: '          C         G      C', text: 'No vuelvo atrás, no vuelvo atrás' },
  ] },
]

const halleSections = [
  { label: 'VERSO 1', lines: [
    { chords: 'C' + ' '.repeat(23) + 'F' + ' '.repeat(11) + 'C', text: 'Hallé un buen amigo, mi amado Salvador' },
    { chords: ' '.repeat(21) + 'Am' + ' '.repeat(9) + 'Dm G7', text: 'Contaré lo que Él ha hecho para mí' },
    { chords: 'C' + ' '.repeat(19) + 'F' + ' '.repeat(12) + 'C', text: 'Hallándome perdido, indigno pecador' },
    { chords: '   Am' + ' '.repeat(13) + 'G' + ' '.repeat(11) + 'C', text: 'Me salvó y hoy me guarda para sí' },
  ] },
  { label: 'CORO', lines: [
    { chords: '   F' + ' '.repeat(22) + 'C', text: 'Me salva del pecado, y me guarda del mal' },
    { chords: 'G' + ' '.repeat(4) + 'Am' + ' '.repeat(24) + 'Dm', text: 'Promete estar conmigo hasta el fin' },
    { chords: ' '.repeat(12) + 'C', text: 'Aleluya, Él consuela mi tristeza' },
    { chords: '   F' + ' '.repeat(12) + 'C', text: 'Me quita todo afán' },
    { chords: ' '.repeat(8) + 'Am' + ' '.repeat(14) + 'G', text: 'Grandes cosas Cristo ha hecho para mí' },
  ] },
  { label: '', lines: [
    { chords: 'Am  C/E  F', text: '' },
  ] },
  { label: 'VERSO 2', lines: [
    { chords: 'C' + ' '.repeat(23) + 'F' + ' '.repeat(11) + 'C', text: 'Yo sé que Jesucristo muy pronto volverá' },
    { chords: ' '.repeat(21) + 'Am' + ' '.repeat(9) + 'Dm G7', text: 'Y entretanto me prepara un lugar' },
    { chords: 'C' + ' '.repeat(26) + 'F' + ' '.repeat(13) + 'C', text: 'En la casa de mi Padre, mansión de luz y paz' },
    { chords: '   Am' + ' '.repeat(13) + 'G' + ' '.repeat(20) + 'C', text: 'Donde el creyente fiel con Él ha de morar' },
  ] },
  { label: 'CORO', lines: [
    { chords: '   F' + ' '.repeat(22) + 'C', text: 'Llegando a la gloria, ningún pesa tendré' },
    { chords: 'G' + ' '.repeat(4) + 'Am' + ' '.repeat(24) + 'Dm', text: 'Contemplaré su rostro siempre allí' },
    { chords: ' '.repeat(12) + 'C', text: 'Aleluya, con los santos redimidos' },
    { chords: '   F' + ' '.repeat(12) + 'C', text: 'Gozoso cantaré' },
    { chords: ' '.repeat(8) + 'Am' + ' '.repeat(14) + 'G', text: 'Grandes cosas Cristo ha hecho para mí' },
    { chords: 'A  Ab  G  F#   (bajada cromática)', text: '' },
    { chords: ' '.repeat(8) + 'F' + ' '.repeat(15) + 'G', text: 'Grandes cosas Cristo ha hecho para mí' },
  ] },
  { label: '', lines: [
    { chords: 'F - C - Am - C - F - C | Am - G - F', text: '' },
  ] },
  { label: 'VERSO 3', lines: [
    { chords: 'C' + ' '.repeat(23) + 'F' + ' '.repeat(11) + 'C', text: 'Jesús jamás me falta, jamás me dejará' },
    { chords: ' '.repeat(21) + 'Am' + ' '.repeat(9) + 'Dm G7', text: 'Es mi fuerte y poderoso protector' },
    { chords: 'C' + ' '.repeat(25) + 'F' + ' '.repeat(6) + 'C', text: 'Del mundo yo me aparto y de la vanidad' },
    { chords: '   Am' + ' '.repeat(13) + 'G' + ' '.repeat(11) + 'C', text: 'Para consagrar mi vida a mi Señor' },
  ] },
]

const listaSections = [
  { label: 'INTRO: Bb', lines: [] },
  { label: 'VERSO 1', lines: [
    { chords: 'Bb' + ' '.repeat(26) + 'Eb' + ' '.repeat(11) + 'Bb', text: 'Cuando la trompeta suene en aquel día final,' },
    { chords: ' '.repeat(30) + 'F', text: 'Y que el alba eterna rompa en claridad;' },
    { chords: '       Bb' + ' '.repeat(23) + 'Eb' + ' '.repeat(12) + 'Bb', text: 'Cuando las naciones salvas a su patria lleguen ya,' },
    { chords: ' '.repeat(17) + 'F' + ' '.repeat(21) + 'Bb', text: 'Y que sea pasada lista, allí he de estar.' },
  ] },
  { label: 'CORO', lines: [
    { chords: '       Bb' + ' '.repeat(25) + 'F', text: 'Cuando allá se pase lista, cuando allá se pase lista,' },
    { chords: '       Bb' + ' '.repeat(11) + 'Eb' + ' '.repeat(10) + 'Bb' + ' '.repeat(8) + 'F' + ' '.repeat(13) + 'Bb', text: 'Cuando allá se pase lista, a mi nombre yo feliz responderé.' },
  ] },
  { label: 'VERSO 2', lines: [
    { chords: 'Bb' + ' '.repeat(31) + 'Eb' + ' '.repeat(14) + 'Bb', text: 'En aquel día sin nieblas, en que muerte ya no habrá,' },
    { chords: ' '.repeat(30) + 'F', text: 'Y su gloria el Salvador impartirá;' },
    { chords: '       Bb' + ' '.repeat(23) + 'Eb' + ' '.repeat(12) + 'Bb', text: 'Cuando los llamados entren a su celestial hogar,' },
    { chords: ' '.repeat(17) + 'F' + ' '.repeat(21) + 'Bb', text: 'Y que sea pasada lista, allí he de estar.' },
  ] },
  { label: 'VERSO 3', lines: [
    { chords: 'Bb' + ' '.repeat(34) + 'Eb' + ' '.repeat(14) + 'Bb', text: 'Trabajemos por el Maestro, desde el alba al vislumbrar,' },
    { chords: ' '.repeat(33) + 'F', text: 'Siempre hablemos de su amor y su bondad;' },
    { chords: 'Bb' + ' '.repeat(33) + 'Eb' + ' '.repeat(8) + 'Bb', text: 'Cuando todo aquí fenezca y nuestra obra cese ya,' },
    { chords: ' '.repeat(17) + 'F' + ' '.repeat(21) + 'Bb', text: 'Y que sea pasada lista, allí he de estar.' },
  ] },
  { label: 'PUENTE', lines: [
    { chords: 'Bb' + ' '.repeat(44) + 'F', text: 'Cuando los santos marchen ya, hacia la patria celestial' },
    { chords: ' '.repeat(9) + 'Bb' + ' '.repeat(12) + 'Eb' + ' '.repeat(12) + 'Bb' + ' '.repeat(5) + 'F' + ' '.repeat(7) + 'Bb', text: 'Señor yo quiero estar allá cuando los santos marchen ya.' },
    { chords: 'Bb' + ' '.repeat(43) + 'F', text: 'Cuando la iglesia marche ya, hacia la patria celestial' },
    { chords: ' '.repeat(9) + 'Bb' + ' '.repeat(12) + 'Eb' + ' '.repeat(11) + 'Bb' + ' '.repeat(6) + 'F' + ' '.repeat(6) + 'Bb', text: 'Señor yo quiero estar allá cuando la iglesia marche ya.' },
  ] },
]

const hogarSections = [
  { label: 'VERSO 1', lines: [
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'La senda ancha dejaré' },
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'Yo quiero por la angosta andar' },
    { chords: '     G7' + ' '.repeat(19) + 'C' + '   A7', text: 'Y muchos no sabrán por qué' },
    { chords: '   Dm' + ' '.repeat(7) + 'G7' + ' '.repeat(12) + 'C', text: 'Con Cristo en Sion voy a reinar' },
  ] },
  { label: 'CORO', lines: [
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'No puede el mundo ser mi hogar' },
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'No puede el mundo ser mi hogar' },
    { chords: '     G7' + ' '.repeat(19) + 'C' + '   A7', text: 'Pues solo peregrino soy' },
    { chords: '   Dm' + ' '.repeat(7) + 'G7' + ' '.repeat(12) + 'C', text: 'No puede el mundo ser mi hogar' },
  ] },
  { label: 'VERSO 2', lines: [
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'Algunos quieren verme ir' },
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'Por el sendero de maldad' },
    { chords: '     G7' + ' '.repeat(19) + 'C' + '   A7', text: 'Por él no puedo su llamar' },
    { chords: '   Dm' + ' '.repeat(7) + 'G7' + ' '.repeat(12) + 'C', text: 'Pues voy con Cristo a reinar' },
  ] },
  { label: 'VERSO 3', lines: [
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'Oh ven conmigo pecador' },
    { chords: '   G7' + ' '.repeat(20) + 'C', text: 'Y sigue en pos del Salvador' },
    { chords: '     G7' + ' '.repeat(19) + 'C' + '   A7', text: 'Por qué no quieres tú buscar' },
    { chords: '   Dm' + ' '.repeat(7) + 'G7' + ' '.repeat(12) + 'C', text: 'La hermosa tierra más allá' },
  ] },
]
const NOTE_INDEX = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 }
const AMERICAN_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const FLAT_NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']
const LATIN_NOTES = { C: 'DO', 'C#': 'DO#', D: 'RE', 'D#': 'RE#', E: 'MI', F: 'FA', 'F#': 'FA#', G: 'SOL', 'G#': 'SOL#', A: 'LA', 'A#': 'LA#', B: 'SI' }

function transposeChord(note, amount) {
  const root = note.match(/^[A-G](?:#|b)?/)?.[0] ?? 'C'
  const normalized = root.replace('♭', 'b')
  const transposedIndex = (NOTE_INDEX[normalized] + amount + 120) % 12
  const transposed = normalized.includes('b') ? FLAT_NOTES[transposedIndex] : AMERICAN_NOTES[transposedIndex]
  return amount === 0 ? normalized : transposed
}

function formatChord(note, notation) { return notation === 'latin' ? LATIN_NOTES[note] : note }

function ChordLine({ line, showChords, fontScale, transpose, notation }) {
  const chordString = line.chords.replace(/([A-G](?:#|b)?)/g, (note) => formatChord(transposeChord(note, transpose), notation))
  return <div className="chord-line" style={{ fontSize: `${fontScale}px` }}>
    {showChords && <div className="chords">{chordString}</div>}
    <div className={`lyrics ${line.note ? 'note-text' : ''}`}>{line.text}</div>
  </div>
}

function HomeScreen({ onSelectSong }) {
  return <section className="home-screen">
    <div className="home-intro"><span className="eyebrow">MI CANCIONERO</span><h1>Elige una canción<br /><em>y empieza a cantar.</em></h1><p>Tu repertorio de letras y acordes, siempre a mano.</p></div>
    <div className="home-card-grid">{songs.filter((song) => ['He decidido seguir a Cristo', 'Hallé un Buen Amigo', 'Cuando Allá Se Pase Lista', 'No Puede el Mundo Ser Mi Hogar'].includes(song.title)).map((song, index) => <button className={`home-song-card card-${index % 5}`} key={song.title} onClick={() => onSelectSong(song)}><span className="home-card-icon"><Music2 size={20} /></span><span className="home-card-title">{song.title}</span><span className="home-card-artist">{song.artist}</span><span className="home-card-key">{song.key}</span><ChevronRight size={17} className="home-card-arrow" /></button>)}</div>
  </section>
}

function App() {
  const [activeSong, setActiveSong] = useState(() => songFromLocation())
  const [isHome, setIsHome] = useState(() => !window.location.hash || window.location.hash === '#inicio')
  const [showChords, setShowChords] = useState(true)
  const [fontScale, setFontScale] = useState(18)
  const [transpose, setTranspose] = useState(0)
  const [notation] = useState('american')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [sidebarHidden, setSidebarHidden] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => window.localStorage.getItem('villancicos-theme') === 'dark')
  const [toast, setToast] = useState('')
  useEffect(() => {
    const syncSongFromUrl = () => { setIsHome(window.location.hash === '#inicio'); setActiveSong(songFromLocation()) }
    window.addEventListener('hashchange', syncSongFromUrl)
    window.addEventListener('popstate', syncSongFromUrl)
    if (!window.location.hash) window.history.replaceState(null, '', '#inicio')
    return () => { window.removeEventListener('hashchange', syncSongFromUrl); window.removeEventListener('popstate', syncSongFromUrl) }
  }, [])
  useEffect(() => {
    window.localStorage.setItem('villancicos-theme', darkMode ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark-mode', darkMode)
  }, [darkMode])
  const activeSections = activeSong.title === 'He decidido seguir a Cristo' ? decidedSections : activeSong.title === 'Hallé un Buen Amigo' ? halleSections : activeSong.title === 'Cuando Allá Se Pase Lista' ? listaSections : activeSong.title === 'No Puede el Mundo Ser Mi Hogar' ? hogarSections : sections
  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2200) }
  const selectSong = (song) => { setActiveSong(song); setIsHome(false); setMobileMenu(false); setTranspose(0); window.history.pushState(null, '', `#${slugify(song.title)}`); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const goHome = () => { setIsHome(true); setMobileMenu(false); window.history.pushState(null, '', '#inicio'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const changeTranspose = (amount) => setTranspose((value) => Math.max(-5, Math.min(5, value + amount)))
  const toneRoot = transposeChord(activeSong.tone, transpose)

  const toggleSidebar = () => { if (window.innerWidth <= 680) setMobileMenu((value) => !value); else setSidebarHidden((value) => !value) }

  return <div className={`songbook-app ${darkMode ? 'dark' : ''} ${!showChords ? 'lyrics-mode' : ''} ${sidebarHidden ? 'sidebar-hidden' : ''}`}>
    <header className="app-header">
      <div className="header-brand"><span className="brand-mark">✦</span><span>villancicos<span className="brand-dot">.</span></span></div>
      <button className="mobile-menu-button" onClick={toggleSidebar} aria-label="Mostrar u ocultar canciones"><Menu size={21} /></button>
      {!showChords && <div className="lyrics-mode-actions"><div className="lyrics-font-controls"><button onClick={() => setFontScale((value) => Math.max(14, value - 2))} aria-label="Reducir tamaño de letra">A−</button><button onClick={() => setFontScale((value) => Math.min(30, value + 2))} aria-label="Aumentar tamaño de letra">A+</button></div><button className="lyrics-exit" onClick={() => setShowChords(true)}><ArrowLeft size={16} /> <span>Volver a acordes</span></button></div>}
      <button className="theme-toggle" onClick={() => setDarkMode((value) => !value)} aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}>{darkMode ? <Sun size={19} /> : <Moon size={19} />}</button>
    </header>
    <div className="songbook-layout">
      <aside className={`song-list-sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="sidebar-title"><div><span className="eyebrow">MI CANCIONERO</span><h2>Mis canciones</h2></div><button onClick={() => notify('Nueva colección próximamente')} aria-label="Nueva colección"><Plus size={17} /></button></div>
        <div className="collection-tabs"><button className="selected">Todas <span>4</span></button><button>Favoritas <span>1</span></button></div>
        <div className="song-list">{songs.filter((song) => ['He decidido seguir a Cristo', 'Hallé un Buen Amigo', 'Cuando Allá Se Pase Lista', 'No Puede el Mundo Ser Mi Hogar'].includes(song.title)).map((song) => <button className={`song-list-item ${song.title === activeSong.title ? 'selected' : ''}`} key={song.title} onClick={() => selectSong(song)}><span className="song-list-icon"><Music2 size={15} /></span><span className="song-list-copy"><strong>{song.title}</strong><small>{song.artist}</small></span><span className="song-key">{song.key}</span></button>)}</div>
        <div className="sidebar-note"><Sparkles size={16} /><span><strong>Tu repertorio</strong><small>4 canciones guardadas</small></span></div>
      </aside>
      <main className={isHome ? 'home-page-shell' : 'song-page'}>
      {isHome ? <HomeScreen onSelectSong={selectSong} /> : <>
        <section className="song-heading"><div className="song-heading-copy"><h1>{activeSong.title}</h1><p>{activeSong.artist}</p></div><div className="song-heading-actions"><button className="round-action" onClick={() => notify('Enlace copiado')} aria-label="Compartir"><Share2 size={18} /></button></div></section>
        <div className="song-controls"><div className="control-group tone-control"><span>Tono</span><button onClick={() => changeTranspose(-1)} aria-label="Bajar medio tono"><Minus size={14} /></button><strong>{formatChord(toneRoot, notation)}</strong><button onClick={() => changeTranspose(1)} aria-label="Subir medio tono"><Plus size={14} /></button></div><div className="control-divider" /><button className={`control-toggle ${!showChords ? 'on' : ''}`} onClick={() => setShowChords((value) => !value)}><Music2 size={16} /> {showChords ? 'Solo letras' : 'Mostrar acordes'}</button><div className="font-control"><button onClick={() => setFontScale((value) => Math.max(14, value - 2))} aria-label="Reducir tamaño de letra">A−</button><button onClick={() => setFontScale((value) => Math.min(30, value + 2))} aria-label="Aumentar tamaño de letra">A+</button></div></div>
        <article className={`lyrics-card ${!showChords ? 'lyrics-only' : ''}`}><div className="lyrics-sheet">{activeSections.map((section, index) => <section className="lyric-section" key={`${section.label}-${index}`}><h3 style={{ fontSize: `${Math.max(12, Math.round(fontScale * 0.78))}px` }}>{section.label}</h3>{section.lines.map((line, lineIndex) => <ChordLine key={`${section.label}-${lineIndex}`} line={line} showChords={showChords} fontScale={fontScale} transpose={transpose} notation={notation} />)}</section>)}<div className="end-mark">✦</div></div></article>
        <div className="song-navigation"><button onClick={() => notify('Esta es la primera canción')}><ChevronRight size={17} className="flip" /> Anterior</button><button onClick={() => selectSong(songs[(songs.findIndex((song) => song.title === activeSong.title) + 1) % songs.length])}>Siguiente <ChevronRight size={17} /></button></div>
      </>}
      </main>
    </div>
    {settingsOpen && <div className="settings-panel"><div className="settings-panel-header"><strong>Ajustes</strong><button onClick={() => setSettingsOpen(false)} aria-label="Cerrar ajustes">×</button></div><span>Tamaño de letra</span><div className="settings-font-controls"><button onClick={() => setFontScale((value) => Math.max(14, value - 2))}>A−</button><strong>{fontScale}px</strong><button onClick={() => setFontScale((value) => Math.min(30, value + 2))}>A+</button></div></div>}
    <footer className="mobile-bottom"><button onClick={goHome}><BookOpen size={19} /><span>Cancionero</span></button><button className={settingsOpen ? 'active' : ''} onClick={() => setSettingsOpen((value) => !value)}><SlidersHorizontal size={19} /><span>Ajustes</span></button></footer>
    {toast && <div className="toast">✦ {toast}</div>}
  </div>
}

export default App





