/* ===== CONTENIDO 1: progresiones, estándares, cantos, repertorio ===== */
// Ruedas de acordes. Todas escritas en Do (k) y transportables
const PR = {
  bl12: {
    t: 'Blues mayor',
    k: 'C',
    st: 'swing',
    bpm: 104,
    ch: 'C7|F7|C7|C7|F7|F7|C7|C7|G7|F7|C7|G7',
    sc: 'mixolydian',
    so: 'Sweet Home Chicago, Before You Accuse Me'
  },
  cjam: {
    t: 'Blues de swing',
    k: 'C',
    st: 'swing',
    bpm: 112,
    ch: 'C6|C6|C6|C7|F7|F7|C6|C6|Dm7|G7|C6|G7',
    sc: 'mixolydian',
    so: 'C Jam Blues (Ellington), también llamado Duke’s Place'
  },
  bljazz: {
    t: 'Blues de jazz',
    k: 'C',
    st: 'swing',
    bpm: 120,
    ch: 'C7|F7|C7|Gm7 C7|F7|F#dim7|C7|Em7b5 A7b9|Dm7|G7|C7 A7|Dm7 G7',
    sc: 'mixolydian',
    so: 'Billie’s Bounce, Now’s the Time, Straight, No Chaser (casi igual)'
  },
  blmin: {
    t: 'Blues menor',
    k: 'C',
    st: 'swing',
    bpm: 120,
    ch: 'Cm7|Cm7|Cm7|C7alt|Fm7|Fm7|Cm7|Cm7|Ab7|G7|Cm7|Dm7b5 G7b9',
    sc: 'dorian',
    so: 'Mr. P.C. (Coltrane), Equinox (en do♯ menor)'
  },
  shuf: {
    t: 'Blues shuffle',
    k: 'A',
    st: 'shuffle',
    bpm: 112,
    ch: 'A7|D7|A7|A7|D7|D7|A7|A7|E7|D7|A7|E7',
    sc: 'blues',
    so: 'Sweet Home Chicago; Pride and Joy (en Mi, sin el IV del compás 2)'
  },
  dor: {
    t: 'Vamp dórico',
    k: 'G',
    st: 'funk',
    bpm: 96,
    ch: 'Gm7|C7|Gm7|C7',
    sc: 'dorian',
    so: 'Evil Ways (Sol dórico), Oye cómo va (La dórico)'
  },
  doro: {
    t: 'Dórico flotante',
    k: 'D',
    st: 'balada',
    bpm: 72,
    ch: 'Dm7|Em7|Dm7|Em7',
    sc: 'dorian',
    so: 'Para tocar himnos en modo I por encima'
  },
  aaba: {
    t: 'AABA modal',
    k: 'D',
    st: 'swing',
    bpm: 126,
    ch: 'Dm7|%|%|%|%|%|%|%|Dm7|%|%|%|%|%|%|%|Ebm7|%|%|%|%|%|%|%|Dm7|%|%|%|%|%|%|%',
    sc: 'dorian',
    so: 'So What (Davis), Impressions (Coltrane)'
  },
  mixo: {
    t: 'Vamp mixolidio',
    k: 'G',
    st: 'funk',
    bpm: 100,
    ch: 'G7|F|C|G7',
    sc: 'mixolydian',
    so: 'Sympathy for the Devil (en Mi); Norwegian Wood es también mixolidia'
  },
  lid: {
    t: 'Vamp lidio',
    k: 'F',
    st: 'balada',
    bpm: 80,
    ch: 'Fmaj7#11|G/F|Fmaj7#11|G/F',
    sc: 'lydian',
    so: 'Flying in a Blue Dream (Satriani, Do lidio)'
  },
  fri: { t: 'Frigio', k: 'E', st: 'pedal', bpm: 72, ch: 'Em|F/E|Em|F/E', sc: 'phrygian', so: 'Colores de soleá y modo III' },
  anda: { t: 'Cadencia andaluza', k: 'A', st: 'bossa', bpm: 104, ch: 'Am|G|F|E7', sc: 'aeolian', so: 'Hit the Road Jack' },
  pop: { t: 'I–V–vi–IV', k: 'C', st: 'funk', bpm: 84, ch: 'C|G|Am|F', sc: 'ionian', so: 'Let It Be (arranque), No Woman, No Cry' },
  doo: { t: 'I–vi–IV–V', k: 'C', st: 'shuffle', bpm: 100, ch: 'C|Am|F|G7', sc: 'ionian', so: 'Stand by Me' },
  ivm: { t: 'IV–iv', k: 'C', st: 'balada', bpm: 84, ch: 'C|E7|F|Fm6', sc: 'ionian', so: 'Creep (en Sol)' },
  m251: {
    t: 'ii–V–I mayor',
    k: 'C',
    st: 'swing',
    bpm: 100,
    ch: 'Dm7|G7|Cmaj7|Cmaj7',
    sc: 'ionian',
    so: 'Satin Doll, Tune Up, medio Real Book'
  },
  cad: {
    t: 'ii–V–I por tonos',
    k: 'C',
    st: 'swing',
    bpm: 100,
    ch: 'Dm7 G7|Cmaj7|Cm7 F7|Bbmaj7|Bbm7 Eb7|Abmaj7|Dm7b5 G7b9|Cmaj7',
    sc: 'ionian',
    so: 'How High the Moon, Tune Up'
  },
  n251: {
    t: 'iiø–V–i menor',
    k: 'C',
    st: 'swing',
    bpm: 100,
    ch: 'Dm7b5|G7b9|Cm6|Cm6',
    sc: 'harmonic',
    so: 'Softly…, Blue Bossa, Alone Together'
  },
  hojas: {
    t: 'Ciclo de quintas',
    k: 'G',
    st: 'swing',
    bpm: 112,
    ch: 'Am7|D7|Gmaj7|Cmaj7|F#m7b5|B7b9|Em6|Em6',
    sc: 'ionian',
    so: 'Autumn Leaves, I Will Survive, Fly Me to the Moon (8 primeros)'
  },
  dom: {
    t: 'Cadena de dominantes',
    k: 'C',
    st: 'swing',
    bpm: 120,
    ch: 'E7|E7|A7|A7|D7|D7|G7|G7',
    sc: 'mixolydian',
    so: 'Puente de I Got Rhythm, Sweet Georgia Brown'
  },
  turn: {
    t: 'Turnaround',
    k: 'C',
    st: 'swing',
    bpm: 112,
    ch: 'Cmaj7 A7|Dm7 G7|Em7 A7|Dm7 G7',
    sc: 'ionian',
    so: 'Final de casi cualquier estándar'
  },
  rc: {
    t: 'Rhythm changes',
    k: 'Bb',
    st: 'swing',
    bpm: 132,
    ch: 'Bb6 G7|Cm7 F7|Dm7 G7|Cm7 F7|Bb7|Eb7 Edim7|Bb/F G7|Cm7 F7|Bb6 G7|Cm7 F7|Dm7 G7|Cm7 F7|Bb7|Eb7 Edim7|Cm7 F7|Bb6|D7|%|G7|%|C7|%|F7|%|Bb6 G7|Cm7 F7|Dm7 G7|Cm7 F7|Bb7|Eb7 Edim7|Cm7 F7|Bb6',
    sc: 'ionian',
    so: 'I Got Rhythm, Oleo, Anthropology'
  },
  cli: {
    t: 'Línea cromática menor',
    k: 'A',
    st: 'balada',
    bpm: 80,
    ch: 'Am|AmMaj7|Am7|Am6|Dm7|E7b9|Am|E7',
    sc: 'aeolian',
    so: 'My Funny Valentine, Blue Skies'
  },
  boss: {
    t: 'Bossa menor',
    k: 'C',
    st: 'bossa',
    bpm: 132,
    ch: 'Cm6|%|Fm7|%|Dm7b5|G7b9|Cm6|%|Ebm7|Ab7|Dbmaj7|%|Dm7b5|G7b9|Cm6|Dm7b5 G7b9',
    sc: 'aeolian',
    so: 'Blue Bossa (Kenny Dorham)'
  },
  trit: { t: 'ii–subV–I', k: 'C', st: 'bossa', bpm: 116, ch: 'Dm7|Db7|Cmaj7|Cmaj7', sc: 'ionian', so: 'Garota de Ipanema (en Fa)' },
  folia: {
    t: 'La folía',
    k: 'D',
    st: 'pedal',
    bpm: 84,
    ts: 3,
    ch: 'Dm|A7|Dm|C|F|C|Dm|A7|Dm|A7|Dm|C|F|C|Dm A7 A7|Dm',
    sc: 'harmonic',
    so: 'Folías de Sanz, Corelli, Sor, Giuliani'
  },
  vacas: {
    t: 'Guárdame las vacas',
    k: 'A',
    st: 'pedal',
    bpm: 84,
    ts: 3,
    ch: 'C|G|Am|E|C|G|Am Am E|Am',
    sc: 'aeolian',
    so: 'Diferencias de Narváez (1538)'
  },
  vals3: {
    t: 'Vals de club',
    k: 'G',
    st: 'vals',
    bpm: 138,
    ts: 3,
    px: 1,
    ch: 'Gmaj7|Em7|Am7|D7|Bm7|E7|Am7|D7',
    sc: 'ionian',
    so: 'Extra. Solo en tres por cuatro'
  },
  neo: { t: 'Neo-soul', k: 'F', st: 'funk', bpm: 78, px: 1, ch: 'Fmaj9|E7#9|Am9|Gm7 C7', sc: 'ionian', so: 'Extra. Acordes de novena' },
  lento: {
    t: 'Blues lento',
    k: 'G',
    st: 'shuffle',
    bpm: 62,
    px: 1,
    ch: 'G7|C7|G7|G7|C7|C#dim7|G7|E7|Am7|D7|G7 E7|Am7 D7',
    sc: 'blues',
    so: 'Extra. Deja hueco'
  },
  bolero: {
    t: 'Bolero menor',
    k: 'A',
    st: 'bossa',
    bpm: 92,
    px: 1,
    ch: 'Am|Am|Dm7|Dm7|Bm7b5|E7b9|Am|E7b9',
    sc: 'harmonic',
    so: 'Extra. Para cantar con la guitarra'
  }
};
// Estándares con melodía
const LS = [
  {
    id: 'saints',
    t: 'When the Saints Go Marching In',
    au: 'Tradicional',
    yr: 's. XIX–XX',
    k: 'F',
    st: 'swing',
    bpm: 120,
    pu: 1,
    d: 1,
    ch: 'F|F|F|F|F|F|C7|C7|F|F7|Bb|Bbm6|F D7|Gm7 C7|F|C7',
    m: 'r/4 f4 a4 bb4 | c5/1~ | c5/4 f4 a4 bb4 | c5/1~ | c5/4 f4 a4 bb4 | c5/2 a4 | f4 a4 | g4/1~ | g4/4 a4 a4 g4 | f4/2. f4/4 | a4/2 c5 | c5/4 bb4/2. | r/4 bb4 a4 bb4 | c5/2 a4 | f4 g4 | f4/1~ | f4/4 f4 a4 bb4',
    w: 'I, IV, iv y V7/ii en 16 compases. Perfecta para estrenar shells.'
  },
  {
    id: 'careless',
    t: 'Careless Love',
    au: 'Tradicional',
    yr: 'antes de 1921',
    k: 'F',
    st: 'balada',
    bpm: 92,
    d: 1,
    ch: 'F|C7|F|F|F|F|C7|C7|F|F7|Bb|Bbm6|F|C7|F|C7',
    m: 'a4/2. f4/4 | e4 c4 e4 g4 | f4/1 | r/4 c5 b4 bb4 | a4/2. bb4/4 | c5 c5 d5 c5 | g4/1 | r/4 e4 f4 g4 | a4/2. bb4/4 | c5/2 c#5 | d5 bb4 | f4/2. g4/4 | a4/2. f4/4 | e4 c4 e4 g4 | f4/1 | r/4 d5 c5 bb4',
    w: 'Melodía cantable y lenta: ideal para tu primer chord melody.'
  },
  {
    id: 'stlouis',
    t: 'St. Louis Blues',
    au: 'W. C. Handy',
    yr: '1914',
    k: 'G',
    st: 'swing',
    bpm: 112,
    d: 2,
    ch: 'G7|C7|G7|G7|C7|C7|G7|G7|D7|D7|G7|G7|Gm|Cm6|D7|D7|D7|D7|Gm|Gm|Gm|Cm6|D7|D7|D7|D7|Gm A7|D7',
    mk: { 0: 'A', 12: 'B' },
    dbl: [11],
    m: 'b4/8 d5 b4 g4~ g4/2 | r/8 d#4 e4 g4 bb4/4. a4/8 | g4/1~ | g4/2. r/4 | r/8 e4 g4 a4~ a4/2 | r/8 e4 g4 a4 bb4/4. a4/8 | g4/1~ | g4/2 r | f#4/8 a4 f#4 d4~ d4/2 | r/4 bb4/8 bb4 bb4/4. a4/8 | g4/1~ | g4/2 r/8 d5 d5 d5 | d5 d5 d5/2. | r/8 c5 c5 c#5 d5 bb4/4. | a4/1~ | a4/2~ a4/8 c5/4 c5/8 | c5 c5~ c5/2. | r/4 c5/8 c#5 d5 a4/4. | g4/1~ | g4/2 r/4 d5/8 d5 | d5 d5~ d5/2. | r/8 c5 c5 c#5 d5 bb4/4. | a4/1~ | a4/2 r/4 c5/8 c5 | c5 c5/4 c5/8~ c5/2 | r/4 c5/8 c#5 d5/4 a4 | g4/2 a4 | d5/1',
    w: 'Blues de 12 (A) y sección menor (B). La 3ª «azul» escrita en 1914.'
  },
  {
    id: 'lady',
    t: 'Oh, Lady Be Good!',
    au: 'George Gershwin',
    yr: '1924',
    k: 'G',
    st: 'swing',
    bpm: 132,
    d: 2,
    ch: 'G6|C7|G6|G6 Bbdim7|Am7|D7|G6|Am7 D7|G6|C7|G6|G6 Bbdim7|Am7|D7|G6|Dm7 G7|Cmaj7|C#dim7|G6/D|G6|A7|A7|Am7|D7|G6|C7|G6|G6 Bbdim7|Am7|D7|G6|Am7 D7',
    mk: { 0: 'A', 8: 'A', 16: 'B', 24: 'A' },
    dbl: [7, 15, 23],
    m: 'd5/2 c5/4 b4 | d5/2 d5 | (3 d5/4 b4 g4 ) d4/2~ | d4 d5 | (3 d5/4 c5 a4 ) d4/2~ | d4 b4 | g4/1~ | g4/2. r/4 | d5/2 c5/4 b4 | d5/2 d5 | (3 d5/4 b4 g4 ) d4/2~ | d4 d5 | (3 d5/4 c5 a4 ) d4/2~ | d4 b4 | g4/1~ | g4/2 r | e5/1 | r/4 e5 e5 e5 | e5/2 d5~ | d5 r | r/4 b4 b4 b4 | b4 b4 b4 b4 | b4/2 a4 | r/4 b4 c5 c#5 | d5/2 c5/4 b4 | d5/2 d5 | (3 d5/4 b4 g4 ) d4/2~ | d4 d5 | (3 d5/4 c5 a4 ) d4/2~ | d4 b4 | g4/1~ | g4/2. r/4',
    w: 'AABA de 32 compases: el molde del estándar. ii–V–I claros en Sol.'
  },
  {
    id: 'softly',
    t: 'Softly, as in a Morning Sunrise',
    au: 'Sigmund Romberg',
    yr: '1928',
    k: 'Eb',
    kn: 'C',
    mn: 1,
    st: 'swing',
    bpm: 120,
    d: 3,
    ch: 'Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Fm7 Bb7|Ebmaj7|Ebmaj7|C7b9|C7b9|Fm7|F#dim7|G7|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9|Cm6|Dm7b5 G7b9',
    mk: { 0: 'A', 8: 'A', 16: 'B', 24: 'A' },
    dbl: [7, 15, 23],
    m: 'c5/2 g4 | r/8 f4 g4 f4 g4/4 f4 | c5/2 eb4 | r/8 d4 eb4 d4 eb4/4 d4 | g4/2 c4 | r/8 g4 ab4 g4 eb4/4 d4 | c4/1 | g4 | c5/2 g4 | r/8 f4 g4 f4 g4/4 f4 | c5/2 eb4 | r/8 d4 eb4 d4 eb4/4 d4 | g4/2 c4 | r/8 g4 ab4 g4 eb4/4 d4 | c4/1 | (3 r/4 d4 eb4 ) (3 f4 g4 ab4 ) | bb4/2 eb4 | r/8 bb4 c5 bb4 c5/4 bb4 | bb4/2 e4~ | (3 e4/4 e4 f4 ) (3 g4 ab4 bb4 ) | c5/2 f4 | r/8 c5 d5 c5 d5/4 c5 | d5/2. d5/4 | f5 f5 eb5 d5 | c5/2 g4 | r/8 f4 g4 f4 g4/4 f4 | c5/2 eb4 | r/8 d4 eb4 d4 eb4/4 d4 | g4/2 c4 | r/8 g4 ab4 g4 eb5/4 d5 | c5/1~ | c5/2 r',
    w: 'iiø–V–i en Do menor una y otra vez. El mejor sitio para el semidisminuido.'
  },
  {
    id: 'georgia',
    t: 'Sweet Georgia Brown',
    au: 'Bernie, Pinkard y Casey',
    yr: '1925',
    k: 'F',
    st: 'swing',
    bpm: 144,
    d: 3,
    ch: 'D7|D7|D7|D7|G7|G7|G7|G7|C7|C7|C7|C7|F6|C7#5|F6|Em7b5 A7|D7|D7|D7|D7|G7|G7|G7|A7|Dm|A7|Dm|A7|F6 E7|Eb7 D7|G7 C7|F6',
    mk: { 0: 'A', 16: 'B' },
    dbl: [15],
    m: 'd4/4 e4 f#4 d4 | a4 f#4 b4 a4 | d5/2 a4/8 f#4/4 d4/8~ | d4/1 | d4/4 e4 f4 d4 | a4 f4 b4 a4 | d5/2 b4/8 a4/4 g4/8~ | g4/1 | c4/4 d4 e4 c4 | g4 e4 a4 g4 | c5/2 g4/8 e4/4 c4/8~ | c4/4 c4/8 d4~ d4 c4 d4/4 | a4/1~ | a4/4 c4/8 d4~ d4 c4 d4/4 | a4/2~ a4/8 a4/4. | g4 a4/8~ a4/2 | d4/4 e4 f#4 d4 | a4 f#4 b4 a4 | d5/2 a4/8 f#4/4 d4/8~ | d4/1 | d4/4 e4 f4 d4 | a4 f4 b4 a4 | d5/2 b4/8 a4/4 g4/8~ | g4/2 a4 | a4/4. a4/8~ a4/2 | g4/8 e4/4 a4/8~ a4/2 | a4/4. a4/8~ a4/2 | g4/8 e4/4 a4/8~ a4/2 | c4/8 d4/4 f4/8~ f4 a4/4 c5/8~ | c5 a4 c#5 d5~ d5/4 a4 | g4/2 c5/8 a4/4 f4/8~ | f4/4 r r/2',
    w: 'Cuatro compases por dominante: D7–G7–C7–F. Dominantes secundarias a cámara lenta.'
  },
  {
    id: 'blueskies',
    t: 'Blue Skies',
    au: 'Irving Berlin',
    yr: '1926',
    k: 'C',
    kn: 'A',
    mn: 1,
    st: 'swing',
    bpm: 112,
    d: 3,
    ch: 'Am|E7/G#|C/G|D7/F# Fm6|C/G|Dm7 G7|C6|Bm7b5 E7|Am|E7/G#|C/G|D7/F# Fm6|C/G|Dm7 G7|C6|C6|C|Fm6 C|Fm6 C|Fm6 C|C|Fm6 C|Fm6 C|G7 G7 C E7|Am|E7/G#|C/G|D7/F# Fm6|C/G|Dm7 G7|C6|Bm7b5 E7',
    mk: { 0: 'A', 8: 'A', 16: 'B', 24: 'A' },
    dbl: [7, 15, 23],
    m: 'a3/2 e4 | r d4/8 c4 d4/4 | e4/1 | r/2 d4/8 c4 d4/4 | e4/2 g3 | r g3/8 a3/4. | c4/1~ | c4 | a3/2 e4 | r d4/8 c4 d4/4 | e4/1 | r/2 d4/8 c4 d4/4 | e4/2 g3 | r g3/8 a3/4. | c4/1~ | c4 | c4/8 d4 e4 f4 g4/2 | ab4/8 g4 f4/4 g4/2 | f4/8 e4 d4/4 e4/2 | d4/8 c4 b3/4 c4/2 | c4/8 d4 e4 f4 g4/2 | ab4/8 g4 f4/4 g4/2 | f4/8 e4 d4/4 e4/2 | (3 d4/4 c4 b3 ) c4 b3 | a3/2 e4 | r d4/8 c4 d4/4 | e4/1 | r/2 d4/8 c4 d4/4 | e4/2 g3 | r g3/4 a3 | c4/1~ | c4',
    w: 'El bajo baja La–Sol♯–Sol–Fa♯–Fa: inversiones al servicio de una línea.'
  },
  {
    id: 'blackbird',
    t: 'Bye Bye Blackbird',
    au: 'Ray Henderson',
    yr: '1926',
    k: 'F',
    st: 'swing',
    bpm: 116,
    d: 3,
    ch: 'F6|Gm7 C7|F6|F6|F6/A|Abdim7|Gm7|C7|Gm7|D7b9|Gm7|C7|Gm7|C7|F6|F6|F7|F7|Am7b5|D7b9|Gm7|Gm7|Gm7b5|C7b9|F6|F6|Am7b5|D7b9|Gm7|C7|F6|Gm7 C7',
    mk: { 0: 'A', 8: 'B', 16: 'C', 24: 'D' },
    dbl: [7, 15, 23],
    m: 'a4/4 a4 a4 a4 | bb4 a4 a4/2 | a4/4 g4 g4/2 | g4/4 f4 f4/2 | f4/1 | g4 | f4/2 e4~ | e4/4 r r/2 | bb4/4 bb4 bb4 bb4 | c5 bb4 bb4/2 | bb4/4 a4 a4/2 | a4/4 g4 g4/2 | g4/1 | a4 | g4/2 f4~ | f4/1 | f4/4 c5 c5 c5 | c5/4. bb4/8 a4/4 g4 | g4/1 | f#4 | d4/4 bb4 bb4 bb4 | bb4/4. a4/8 g4/4 f4 | f4/1 | e4 | a4/4 a4 a4 a4 | bb4 a4 a4/2 | a4/4 g4 g4/2 | g4/4 f#4 f#4/2 | g4 bb4~ | bb4 e4 | f4 r | r/1',
    w: 'Disminuido de paso, ii–V y melodía por grados: pide drop 2.'
  },
  {
    id: 'gone',
    t: 'After You’ve Gone',
    au: 'Turner Layton',
    yr: '1918',
    k: 'Bb',
    st: 'swing',
    bpm: 132,
    d: 3,
    ch: 'Ebmaj7|Ab9|Dm7|G7|C9|F9|Bb6|Fm7 Bb7|Ebmaj7|Ab9|Dm7|G7|Cm7 G7|Cm7 Ab9|Bb6 D7|Gm Gm Em7b5 A7b9|Dm7 Gm7|Cm7 F7|Bb6|Fm7 Bb7',
    mk: { 0: 'A', 8: 'A' },
    dbl: [7],
    m: 'g4/8 bb4 c5 d5~ d5/2 | r/8 c5 d5 c5 d5 c5/4. | d4/8 f4 g4 a4~ a4/2 | r/8 g4 a4 g4 a4 g4/4. | g4/8 d5/4 d5/8~ d5/2 | g4/8 c5/4 c5/8~ c5/2 | r/8 f4 g4 f4 a4 f4 g4 f4 | bb4 d4/4 f4/8~ f4/2 | g4/8 bb4 c5 d5~ d5/2 | r/8 c5 d5 c5 d5 c5/4. | d4/8 f4 g4 a4~ a4/2 | r/8 g4 a4 g4 a4 g4/4. | eb5/2 d5 | c5/8 f#4 g4 d5~ d5/4 c5 | r/8 c#5 d5 bb4 c5 b4 c5 a4 | bb4 c#4 d4 a4~ a4/4 g4 | f4/8 g4 bb4 d5~ d5/2 | r/8 eb4 f4 a4 c5/4 d5 | d5/8 bb4~ bb4/2.~ | bb4/4 r r/2',
    w: 'Empieza en IV y pasa por ♭VII9 (puerta trasera). 20 compases, mucho color.'
  }
];
// «De oído»: solo rueda. La melodía se saca escuchando
const OI = [
  {
    t: 'C Jam Blues',
    au: 'Duke Ellington (1942)',
    p: 'cjam',
    k: 'C',
    w: 'El tema usa solo dos notas: Sol y Do. Sácalo del disco en 5 minutos.'
  },
  { t: 'So What', au: 'Miles Davis (1959)', p: 'aaba', k: 'D', w: '16 de Re dórico, 8 de Mi♭ dórico, 8 de Re dórico.' },
  {
    t: 'Autumn Leaves',
    au: 'Joseph Kosma (1945)',
    p: 'hojas',
    k: 'G',
    w: 'ii–V–I mayor y iiø–V–i menor con la misma melodía en secuencia.'
  },
  { t: 'Blue Bossa', au: 'Kenny Dorham (1963)', p: 'boss', k: 'C', w: 'Do menor y ii–V–I en Re♭. Una vuelta = 16 compases.' },
  { t: 'Evil Ways', au: 'Clarence Henry (1967)', p: 'dor', k: 'G', w: 'Sol dórico puro: Gm7–C7.' },
  { t: 'Stand by Me', au: 'King, Leiber y Stoller (1961)', p: 'doo', k: 'A', w: 'I–vi–IV–V. Para cantar y acompañar hoy mismo.' }
];

// Cantos (notación del repertorio de Solesmes, vía GregoBase), una 8ª arriba para leer en clave de guitarra
const CH = {
  avemaris: {
    t: 'Ave maris stella',
    mo: 1,
    g: 'Himno',
    s: 'A:d4 ve:a4,b4 ma:g4 ris:a4,b4 ste:d5 lla,:c5,b4,a4,g4.,a4. |, De:a4 i:a4 Ma:d4,e4 ter:g4 ál:f4,e4 ma,:d4. |; At:f4 que:e4 sem:g4 per:a4 Vir:a4 go,:d4,e4,f4,e4,d4,c4 |, Fe:e4 lix:g4 cǽ:e4 li:f4 por:e4 ta.:d4. |::'
  },
  diesirae: {
    t: 'Dies irae',
    mo: 1,
    g: 'Secuencia',
    s: 'Di:f4 es:e4 i:f4 rae,:d4 di:e4 es:c4 il:d4 la,:d4. |; Sol:f4 vet:f4,g4 sae:f4,e4 clum:d4,c4 in:e4 fa:f4 víl:e4 la::d4. |; Te:a3 ste:c4,d4 Da:d4 vid:d4,c4 cum:e4 Si:f4 býl:e4 la.:d4. |::'
  },
  utqueant: {
    t: 'Ut queant laxis',
    mo: 2,
    g: 'Himno',
    s: 'Ut:c4 que:d4 ant:f4 la:d4,e4 xis:d4. |, re:d4 so:d4 ná:c4 re:d4 fi:e4 bris:e4. |; Mi:e4,f4,g4 ra:e4 ges:d4 tó:e4,c4 rum:d4. |, fá:f4 mu:g4 li:a4 tu:g4 ó:f4,d4 rum,:d4. |: Sol:g4,a4,g4 ve:f4,e4 pol:f4 lú:g4 ti:d4. |, lá:a4 bi:g4 i:a4 re:f4,g4 á:a4 tum,:a4. |, Sanc:g4,f4 te:e4,d4 Jo:c4 án:e4 nes.:d4. |::'
  },
  pange: {
    t: 'Pange lingua',
    mo: 3,
    g: 'Himno',
    s: 'Pan:e4 ge:e4 lin:f4 gua:e4,d4 glo:g4 ri:g4 ó:a4,c5 si:c5. |, Cór:c5,d5 po:c5 ris:c5 my:b4 sté:a4 ri:c5 um,:b4,a4.,g4. |: San:g4 gui:a4 ní:c5 sque:b4 pre:a4 ti:g4 ó:a4 si,:g4. |, Quem:a4 in:b4 mun:g4 di:g4 pré:e4 ti:a4 um:a4.,d4. |: Fru:e4 ctus:g4 ven:g4 tris:e4 ge:g4 ne:a4 ró:a4 si:g4. |, Rex:a4 ef:b4 fú:g4 dit:a4,g4 gén:f4,e4 ti:d4 um.:e4. |::'
  },
  conditor: {
    t: 'Conditor alme siderum',
    mo: 4,
    g: 'Himno',
    s: 'Cón:e4 di:c4 tor:e4 al:g4 me:a4 sí:a4 de:f4 rum,:g4 |, Ae:g4 tér:a4 na:f4 lux:g4 cre:f4 dén:e4 ti:d4 um,:e4. |; Chri:g4 ste,:f4 red:d4 ém:e4 ptor:f4 óm:e4 ni:d4 um,:c4 |, Ex:c4 áu:e4 di:f4 pre:g4 ces:f4 súp:e4 pli:d4 cum.:e4. |::'
  },
  adoro: {
    t: 'Adoro te devote',
    mo: 5,
    g: 'Himno',
    fl: 1,
    s: 'Ad:f4 ó:a4 ro:c5 te:c5 de:c5 vó:c5,d5 te,:c5. |, lá:bb4 tens:a4 Dé:g4 i:f4 tas,:f4. |; Quae:f4 sub:a4 his:c5 fi:c5 gú:c5,d5 ris:c5. |, ve:bb4 re:a4 lá:g4 ti:f4 tas::f4. |::'
  },
  regina: {
    t: 'Regina caeli',
    mo: 6,
    g: 'Antífona',
    fl: 1,
    s: 'Re:f4 gí:g4 na:f4 caé:g4 li:a4. lae:bb4 tá:a4 re,:g4 al:bb4 le:a4 lú:g4 ia:f4. |; Qui:f4 a:c5 quem:c5 me:d5 ru:c5 í:bb4 sti:a4 por:f4 tá:g4 re,:a4 al:bb4 le:a4 lú:g4 ia:f4. |::'
  },
  lauda: {
    t: 'Lauda Sion',
    mo: 7,
    g: 'Secuencia',
    s: 'Lau:e4 da:g4 Si:a4 on:g4 Sal:c5 va:b4 tó:a4 rem,:g4. |; Lau:a4 da:b4 du:g4 cem:e4 et:f4 pas:e4 tó:d4,e4 rem,:g4. |; In:a4 hym:b4 nis:a4 et:g4 cán:f4 ti:g4 cis.:g4. |::'
  },
  venicreator: {
    t: 'Veni Creator Spiritus',
    mo: 8,
    g: 'Himno',
    s: 'Ve:g4 ni:a4 Cre:g4,f4 á:g4 tor:a4,g4 Spí:c5 ri:d5 tus,:c5. |; Men:c5 tes:g4 tu:a4 ó:c5 rum:d5,c5 ví:d5 si:e5 ta::d5. |: Im:c5 ple:d5,e5 su:c5,b4 pér:a4,g4 na:c5,d5 grá:g4 ti:a4 a:c5. |; Quae:b4,c5 tu:a4 cre:g4,f4 á:a4 sti:a4,b4,a4 péc:g4 to:f4 ra.:g4. |::'
  }
};
const GM = [
  null,
  ['I', 'Protus auténtico', 'D', 'La'],
  ['II', 'Protus plagal', 'D', 'Fa'],
  ['III', 'Deuterus auténtico', 'E', 'Do'],
  ['IV', 'Deuterus plagal', 'E', 'La'],
  ['V', 'Tritus auténtico', 'F', 'Do'],
  ['VI', 'Tritus plagal', 'F', 'La'],
  ['VII', 'Tetrardus auténtico', 'G', 'Re'],
  ['VIII', 'Tetrardus plagal', 'G', 'Do']
];
const chSyl = c =>
  c.s.split(' ').map(k => {
    if (k[0] == '|') return { bar: k.slice(1) };
    const i = k.lastIndexOf(':'),
      s = k.slice(0, i).replace(/::$/, ':'),
      ps = k.slice(i + 1).split(',');
    return { s, p: ps.map(p => p.replace('.', '')), dots: ps.map(p => p.endsWith('.')) };
  });
const chEv = c => {
  let t = 0,
    id = 0;
  const ev = [];
  chSyl(c).forEach(s => {
    if (s.bar) {
      t += s.bar == ',' ? 0.5 : 1;
      return;
    }
    s.p.forEach((p, k) => {
      const d = s.dots[k] ? 1.6 : 0.8;
      ev.push({ t, d: d * 0.98, i: 'vox', m: T.P(p).m - 12, v: 0.75, ix: [id++] });
      t += d;
    });
  });
  return { ev, len: Math.ceil(t) };
};

// Clásico de 2º EP: orientación de la programación del CPM «Manuel de Falla» (Cádiz)
const CL = [
  {
    a: 'Carcassi',
    o: 'Op. 60 nº 4–8',
    w: 'nº 4 ligados y tresillos (Re M); nº 5 (Sol M); nº 6 bajo en corcheas (Do M); nº 7 repetición rápida (La m); nº 8 (Mi M).',
    x: 'Escribe el cifrado americano encima de cada compás del nº 7.',
    u: 'https://imslp.org/wiki/Etudes%2C_Op.60_(Carcassi%2C_Matteo)'
  },
  {
    a: 'Sor',
    o: 'Op. 35 nº 11 y 22',
    w: 'nº 11 (Re m, 2/4); nº 22 (Si m, 3/4): arpegio con voces internas.',
    x: 'Aísla la voz superior del nº 22 y cántala.',
    u: 'https://imslp.org/wiki/24_Exercices_tr%C3%A8s_faciles,_Op.35_(Sor,_Fernando)'
  },
  {
    a: 'Sor',
    o: 'Op. 31 nº 21 · Op. 6 nº 4',
    w: 'En la lista de 2º EP de Cádiz.',
    x: 'Busca una dominante secundaria y nómbrala.',
    u: 'https://imslp.org/wiki/24_Progressive_Lessons_For_Beginners,_Op.31_(Sor,_Fernando)'
  },
  {
    a: 'Brouwer',
    o: 'Estudios sencillos VI–X',
    w: 'Arpegios, ligados y campanella. Pídele la partitura a tu profe.',
    x: 'Copia el recurso de un estudio en una pieza tuya (Componer → Guitarra).'
  },
  {
    a: 'Narváez',
    o: 'Diferencias sobre «Guárdame las vacas»',
    w: '3º EP en Cádiz, pero la rueda la tienes en Pistas: improvisa tus diferencias ya.',
    x: 'Toca la pista «Guárdame las vacas» en La menor.'
  },
  {
    a: 'Sanz, Weiss, Tárrega, Ponce',
    o: 'Pasacalle · Aria · Marieta · Preludios',
    w: 'Obras orientativas de 2º EP.',
    x: 'Elige una y cifra su primera frase.'
  }
];
const SRC2 = [
  ['Duke, Simmons y Cash (2009): cómo practican, no cuánto', 'https://doi.org/10.1177/0022429408328851'],
  ['Carter y Grahn (2016): práctica alterna y en bloque', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4989027'],
  ['Trémolo: seco y con acentos (D. Niedt)', 'https://douglasniedt.com/techtiphowtomasterthetremolopart2.html'],
  ['Siete ejercicios técnicos (Classical Guitar Corner)', 'https://www.classicalguitarcorner.com/7-best-exercises-for-classical-guitar/'],
  ['Carcassi, op. 60 nº 7', 'https://www.classicalguitarcorner.com/intermediate-lesson-carcassi-etude-7-op-60'],
  ['Carcassi, op. 60 nº 9: ligados', 'https://www.thisisclassicalguitar.com/etude-no9-op60-carcassi-pdf/'],
  ['Carcassi, op. 60 completo (IMSLP)', 'https://imslp.org/wiki/Etudes,_Op.60_(Carcassi,_Matteo)']
];
const SRC = [
  [
    'Programación de guitarra, CPM «Manuel de Falla» (Cádiz)',
    'https://conservatoriomanueldefalla.es/wp-content/uploads/2020/06/GUITARRA.pdf'
  ],
  ['Hanon, Le pianiste virtuose (1873), IMSLP', 'https://imslp.org/wiki/The_Virtuoso_Pianist_(Hanon,_Charles-Louis)'],
  ['Mutopia Project (Hanon, Victoria, Carcassi, Sor)', 'https://www.mutopiaproject.org/'],
  ['OpenBook (melodías de jazz)', 'https://github.com/veltzer/openbook'],
  ['GregoBase (canto gregoriano)', 'https://gregobase.selapa.net/']
];

/* ===== CONTENIDO 2: armonía, plan de 12 meses, consignas ===== */
// Temas de armonía. x: párrafos; ej: ejemplos tocables; pr: pistas; q: tipos de tarjeta para practicar
const TP = {
  cif: {
    t: 'Cifrado americano',
    s: 'C, Cm, C7, Cmaj7, C/E…',
    x: [
      'La letra es la fundamental: <b>C D E F G A B</b> = Do Re Mi Fa Sol La Si. Lo que sigue dice la calidad.',
      '<b>7</b> a secas es siempre 7ª menor. La 7ª mayor se escribe <b>maj7</b> o <b>Δ</b>.',
      'Verás varias grafías: m7 = –7 = min7 · m7♭5 = ø · °7 = dim7. La barra (C/E) indica el bajo.'
    ],
    ej: [{ l: 'Las cinco calidades sobre Do', c: ['Cmaj7', 'C7', 'Cm7', 'Cm7b5', 'Cdim7'], lib: 'four' }],
    q: ['sim', 'qual']
  },
  tet: {
    t: 'Acordes de séptima',
    s: 'maj7 · 7 · m7 · ø · °7',
    x: [
      'Ya dominas las tríadas. Añade otra tercera encima y tienes la tétrada.',
      '<b>maj7</b> 1 3 5 7 · <b>7</b> 1 3 5 ♭7 · <b>m7</b> 1 ♭3 5 ♭7 · <b>ø</b> 1 ♭3 ♭5 ♭7 · <b>°7</b> 1 ♭3 ♭5 𝄫7.',
      'Semidisminuido y disminuido comparten tríada: solo cambia la 7ª. En Bø es La; en B°7, La♭.'
    ],
    ej: [{ l: 'De maj7 a °7 bajando una nota cada vez', c: ['Cmaj7', 'C7', 'Cm7', 'Cm7b5', 'Cdim7'], lib: 'four' }],
    q: ['qual', 'oido']
  },
  dia: {
    t: 'Acordes de la escala mayor',
    s: 'Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø',
    x: [
      'Apila terceras sobre cada grado y sale siempre la misma serie: <b>maj7, m7, m7, maj7, 7, m7, ø</b>.',
      'Tres funciones: <b>reposo</b> (I, iii, vi), <b>salida</b> (ii, IV) y <b>tensión</b> (V, viiø).',
      'Solo hay un 7 de dominante: el V. Si ves otro, es una dominante secundaria o un blues.'
    ],
    ej: [{ l: 'Do mayor por grados', c: ['Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bm7b5'], lib: 'four' }],
    pr: ['turn'],
    q: ['grado']
  },
  shell: {
    t: 'Shell voicings',
    s: 'Fundamental, 3ª y 7ª. Nada más',
    x: [
      'La 3ª dice mayor o menor; la 7ª, el tipo. La 5ª justa no aporta información: fuera.',
      'Con la raíz en 6ª cuerda el orden es <b>R–7–3</b>; en 5ª cuerda, <b>R–3–7</b>. Alterna las dos y casi no mueves la mano.',
      'Apaga las cuerdas que sobran. Pulsa con p–i–m o con púa y dedos.'
    ],
    ej: [
      { l: 'ii–V–I en Do con shells', c: ['Dm7', 'G7', 'Cmaj7'], lib: 'shell' },
      { l: 'Lo mismo en Si♭', c: ['Cm7', 'F7', 'Bbmaj7'], lib: 'shell', k: 'Bb' }
    ],
    pr: ['m251', 'bl12'],
    q: ['shell', 'guia']
  },
  m251: {
    t: 'ii–V–I mayor',
    s: 'La frase hecha del jazz',
    x: [
      'Salida, tensión, reposo: <b>Dm7–G7–Cmaj7</b>. Aparece entero o a trozos en casi todos los estándares.',
      'La 7ª del ii (Do) baja a la 3ª del V (Si). La 7ª del V (Fa) baja a la 3ª del I (Mi).',
      'Apréndelo por ciclo: Do, Fa, Si♭, Mi♭… Dos tonos por día bastan.'
    ],
    ej: [
      { l: 'Forma desde la 5ª cuerda', c: ['Dm7', 'G7', 'Cmaj7'], lib: 'shell' },
      { l: 'Con cuatro notas', c: ['Dm9', 'G13', 'Cmaj9'], lib: 'four' }
    ],
    pr: ['m251', 'cad'],
    q: ['ii5', 'guia']
  },
  guia: {
    t: 'Notas guía',
    s: '3ª y 7ª: el hilo que une los acordes',
    x: [
      'Si tocas solo la 3ª y la 7ª de cada acorde, la armonía ya se oye.',
      'En los ciclos de quintas se mueven por grado conjunto o se quedan: es conducción de voces, como en el coral.',
      'Úsalas como diana: acaba tus frases en la 3ª del acorde que llega.'
    ],
    ej: [
      { l: 'Escucha solo 3ª y 7ª', g: ['Dm7', 'G7', 'Cmaj7', 'Fmaj7'] },
      { l: 'En la guitarra: cuerdas 4 y 3', c: ['Dm7', 'G7', 'Cmaj7'], lib: 'guia' }
    ],
    pr: ['hojas', 'm251'],
    q: ['guia']
  },
  blues: {
    t: 'Blues',
    s: '12 compases, tres dominantes',
    x: [
      'Tres frases de cuatro: <b>I7</b> · <b>IV7–I7</b> · <b>V7–IV7–I7</b>. Aquí los tres son dominantes y ninguno necesita resolver.',
      'El jazz lo llena de movimiento: ii–V hacia el IV en el compás 4, ♯IV°7 en el 6 y ii–V en el 9.',
      'Mezcla pentatónica menor (3ª blue) con mixolidio (3ª mayor). Ese roce es el blues.'
    ],
    ej: [{ l: 'Shells para el blues en Do', c: ['C7', 'F7', 'G7'], lib: 'shell' }],
    pr: ['bl12', 'bljazz', 'blmin', 'shuf'],
    q: ['blues', 'guia']
  },
  modos: {
    t: 'Armonía modal',
    s: 'El acorde no tira: se queda',
    x: [
      'En tonal, el V empuja. En modal eliges un centro y un color, y lo mantienes con un vamp.',
      'Cada modo se reconoce por una nota: <b>dórico 6</b> · <b>frigio ♭2</b> · <b>lidio ♯4</b> · <b>mixolidio ♭7</b> · <b>eólico ♭6</b> · <b>locrio ♭5</b>.',
      'Para que suene modal: toca la nota característica, vuelve a la final y evita el V7–I.'
    ],
    ej: [
      {
        l: 'Voicing por cuartas («So What») en Re dórico',
        v: [
          [null, 5, 5, 5, 6, 5],
          [null, 7, 7, 7, 8, 7]
        ],
        n: ['Dm11', 'Em11']
      },
      { l: 'Vamp dórico en Sol: i7–IV7', c: ['Gm7', 'C7'], lib: 'four', k: 'G' }
    ],
    pr: ['dor', 'doro', 'aaba', 'mixo', 'lid', 'fri'],
    q: ['modo', 'modoo']
  },
  semid: {
    t: 'Semidisminuido y ii–V–i menor',
    s: 'Dø–G7♭9–Cm',
    x: [
      'En menor, el ii lleva la 5ª disminuida: <b>Dm7♭5</b>. Contiene Re–Fa–La♭–Do: es un Fm6 con Re en el bajo.',
      'El V toma la ♭9 de la menor armónica: <b>G7♭9</b>. El i descansa mejor como <b>m6</b> que como m7.',
      'Escala práctica: menor armónica de la tónica sobre ii y V; dórica o melódica sobre el i.'
    ],
    ej: [
      { l: 'En Do menor', c: ['Dm7b5', 'G7b9', 'Cm6'], lib: 'four' },
      { l: 'En La menor', c: ['Bm7b5', 'E7b9', 'Am6'], lib: 'four', k: 'A' }
    ],
    pr: ['n251', 'boss', 'blmin'],
    q: ['qual', 'ii5m']
  },
  dsec: {
    t: 'Dominantes secundarias',
    s: 'V7 de algo que no es el I',
    x: [
      'Cualquier grado puede tener su propia dominante, una quinta por encima: <b>A7</b> es V7/ii en Do, porque resuelve en Dm.',
      'Se reconoce porque trae una nota fuera del tono: la 3ª del acorde (Do♯ en A7), que sube medio tono.',
      'Encadenadas hacen ciclo: E7–A7–D7–G7–C. Súmales su ii y tienes ii–V secundarios (Em7♭5–A7 → Dm).'
    ],
    ej: [
      { l: 'I–V7/ii–ii–V', c: ['Cmaj7', 'A7', 'Dm7', 'G7'], lib: 'shell' },
      { l: 'Cadena', c: ['E7', 'A7', 'D7', 'G7'], lib: 'shell' }
    ],
    pr: ['turn', 'dom'],
    q: ['dsec']
  },
  inv: {
    t: 'Inversiones y acordes con bajo',
    s: 'C/E, C/G, 6, 6/4, 6/5…',
    x: [
      'La nota más grave decide: 3ª en el bajo = 1ª inversión (<b>6</b>); 5ª = 2ª inversión (<b>6/4</b>).',
      'Con séptima: <b>6/5</b>, <b>4/3</b> y <b>4/2</b>. En cifrado americano, la barra: C7/E, C7/G, C7/B♭.',
      'Sirven para que el bajo cante por grados en vez de saltar.'
    ],
    ej: [
      {
        l: 'Bajo descendente con inversiones',
        v: [
          [null, 3, 2, 0, 1, 0],
          [null, 2, 0, 0, 3, 3],
          [null, 0, 2, 2, 1, 0],
          [3, null, 2, 0, 1, 0]
        ],
        n: ['C', 'G/B', 'Am', 'C/G']
      },
      { l: 'Tríadas en cuerdas 1–3 moviendo lo mínimo', c: ['C', 'F', 'G', 'C'], lib: 'tri' }
    ],
    pr: ['cli'],
    q: ['inv']
  },
  clich: {
    t: 'Línea cromática',
    s: 'Una voz baja por semitonos',
    x: [
      'Sobre un acorde menor quieto, una voz desciende: 8–7–♭7–6. Sale <b>Am–Am(maj7)–Am7–Am6</b>.',
      'Puede ir en el bajo: Am–Am/G♯–Am/G–Am/F♯. Es el arranque de Blue Skies.'
    ],
    ej: [
      {
        l: 'La línea en la 4ª cuerda',
        c: ['Am', 'AmMaj7', 'Am7', 'Am6'],
        v: [
          [null, 0, 7, 5, 5, null],
          [null, 0, 6, 5, 5, null],
          [null, 0, 5, 5, 5, null],
          [null, 0, 4, 5, 5, null]
        ],
        lib: 'four',
        k: 'A'
      }
    ],
    pr: ['cli'],
    q: ['inv', 'qual']
  },
  drop2: {
    t: 'Drop 2',
    s: 'Cuatro voces en cuatro cuerdas contiguas',
    x: [
      'Toma el acorde cerrado y baja una 8ª la segunda voz desde arriba. El resultado se pisa en cuerdas contiguas.',
      'Cuatro inversiones por acorde: aprende qué nota queda arriba (1, 3, 5 o 7) y podrás armonizar cualquier melodía.',
      'Orden: primero maj7, luego m7 y 7 cambiando una nota.'
    ],
    ej: [
      { l: 'ii–V–I con drop 2', c: ['Dm7', 'G7', 'Cmaj7'], lib: 'd2' },
      { l: 'Cmaj7 en cuerdas 1–4', d2: 'Cmaj7' },
      { l: 'Dm7 en cuerdas 1–4', d2: 'Dm7' },
      { l: 'G7 en cuerdas 1–4', d2: 'G7' }
    ],
    pr: ['m251', 'hojas'],
    q: ['qual']
  },
  dimp: {
    t: 'Disminuidos de paso',
    s: '°7 = dominante sin fundamental',
    x: [
      'B°7 tiene las mismas notas que G7♭9 sin el Sol. Por eso empuja igual que un V.',
      'Entre dos grados: I–<b>♯I°7</b>–ii–<b>♯II°7</b>–iii. Cada °7 es la dominante del que viene.',
      'Solo hay tres disminuidos distintos: se repiten cada tres trastes.'
    ],
    ej: [{ l: 'Subida cromática', c: ['Cmaj7', 'C#dim7', 'Dm7', 'D#dim7', 'Em7'], lib: 'four' }],
    pr: ['bljazz', 'turn'],
    q: ['dim', 'qual']
  },
  camb: {
    t: 'Intercambio modal',
    s: 'Acordes prestados de Do menor',
    x: [
      'En mayor puedes pedir prestado al menor: <b>iv</b> (Fm6), <b>♭VII7</b> (B♭7), <b>♭VImaj7</b> (A♭maj7), <b>iiø</b>.',
      'El más usado es IV–iv–I. El ♭6 (La♭) baja a la 5ª del I.',
      '<b>Puerta trasera</b>: Fm7–B♭7–Cmaj7. Llega al I desde el ♭VII.'
    ],
    ej: [
      { l: 'IV–iv–I', c: ['Fmaj7', 'Fm6', 'Cmaj7'], lib: 'four' },
      { l: 'Puerta trasera', c: ['Fm7', 'Bb7', 'Cmaj7'], lib: 'shell' }
    ],
    pr: ['ivm'],
    q: ['camb']
  },
  trit: {
    t: 'Sustitución de tritono',
    s: 'D♭7 por G7',
    x: [
      'G7 y D♭7 comparten 3ª y 7ª (Si/Do♭ y Fa) intercambiadas. Puedes poner uno por otro.',
      'El bajo queda cromático: <b>Dm7–D♭7–Cmaj7</b>.',
      'En shells no mueves la mano: solo cambia la fundamental.'
    ],
    ej: [{ l: 'ii–subV–I', c: ['Dm7', 'Db7', 'Cmaj7'], lib: 'shell' }],
    pr: ['trit', 'bljazz'],
    q: ['trit']
  },
  ext: {
    t: 'Tensiones: 9, 11, 13',
    s: 'Color encima del shell',
    x: [
      'Sigue apilando terceras: 9, 11, 13. Son la 2ª, 4ª y 6ª una 8ª arriba.',
      'Sobre <b>maj7</b>: 9, ♯11, 13. Sobre <b>m7</b>: 9, 11. Sobre <b>7</b>: 9, 13 y sus alteradas (♭9, ♯9, ♯5).',
      'En guitarra quita la 5ª o la fundamental para hacer sitio.'
    ],
    ej: [{ l: 'Shell + color', c: ['Dm9', 'G13', 'Cmaj9', 'A7#9'], lib: 'four' }],
    pr: ['m251', 'cad'],
    q: ['ext']
  },
  rc: {
    t: 'Rhythm changes y turnaround',
    s: 'I–vi–ii–V sin fin',
    x: [
      'Forma AABA de 32. La A gira sobre I–VI7–ii–V; el puente encadena dominantes: III7–VI7–II7–V7.',
      'Con shells y disminuidos de paso ya tienes un acompañamiento digno.'
    ],
    ej: [
      { l: 'A en Si♭', c: ['Bb6', 'G7', 'Cm7', 'F7'], lib: 'shell', k: 'Bb' },
      { l: 'Puente', c: ['D7', 'G7', 'C7', 'F7'], lib: 'shell', k: 'Bb' }
    ],
    pr: ['rc', 'turn', 'dom'],
    q: ['dsec', 'grado']
  }
};
const TPO = [
  'cif',
  'tet',
  'shell',
  'blues',
  'dia',
  'm251',
  'guia',
  'modos',
  'semid',
  'dsec',
  'inv',
  'clich',
  'drop2',
  'dimp',
  'camb',
  'trit',
  'ext',
  'rc'
];

// Ritmos de acompañamiento (posiciones en pulsos; n = notación para el pentagrama rítmico)
const CPR = {
  fg: {
    t: 'Negras a lo Freddie Green',
    r: [
      [0, 0.8],
      [1, 0.5],
      [2, 0.8],
      [3, 0.5]
    ],
    m: 'b4/4 b4 b4 b4',
    w: 'Cuatro negras, cortas en 2 y 4. Mano izquierda suelta para apagar.'
  },
  ch: {
    t: 'Charleston',
    r: [
      [0, 1],
      [1.5, 0.4]
    ],
    m: 'b4/4. b4/8 r/2',
    w: '1 y el «y» del 2.'
  },
  rg: {
    t: 'Anticipado (Red Garland)',
    r: [
      [1.5, 0.4],
      [3.5, 0.4]
    ],
    m: 'r/4 r/8 b4/8 r/4 r/8 b4/8',
    w: 'Solo los «y» de 2 y 4.'
  },
  r2: {
    t: 'Charleston girado',
    r: [
      [0.5, 0.4],
      [2, 1]
    ],
    m: 'r/8 b4/8 r/4 b4/4 r/4',
    w: 'El «y» del 1 y el 3.'
  },
  bo: {
    t: 'Bossa',
    r: [
      [0, 0.5],
      [1.5, 0.5],
      [3, 0.5]
    ],
    m: 'b4/4 r/8 b4/8 r/4 b4/4',
    w: 'p marca 1 y 3; i–m–a, el ritmo.'
  },
  bal: { t: 'Redondas', r: [[0, 3.8]], m: 'b4/1', w: 'Deja sonar y escucha las notas guía.' }
};

// Consignas para improvisar
const CONS = [
  'Solo tres notas: fundamental, 3ª y la nota característica.',
  'Frase de 2 compases, silencio de 2.',
  'Un ritmo fijo; cambia solo las notas.',
  'Empieza cada frase en la 3ª del acorde.',
  'Una sola cuerda: la 2ª.',
  'Pregunta (4 compases) y respuesta (4).',
  'Corcheas sin parar, flojito, una vuelta entera.',
  'Canta la frase y luego tócala.',
  'Solo blancas y negras.',
  'Motivo de tres notas: repítelo un tiempo más tarde.',
  'Acaba en la 9ª y aguanta.',
  'Primera vuelta en el grave; segunda, una 8ª arriba.',
  'Enlaza dos formas CAGED sin que se note.',
  'Imita un coro: frases que respiran.'
];

/* Plan. so: estándar (id en LS) · oi: de oído (índice OI) · sh: formas CAGED · ks: tonos · sc: escalas · st: cuerdas del mapa · han: patrones · tp: temas · cp: ritmo · va: pistas · co: lecciones de composición */
const MES = [
  {
    t: 'Blues en Do',
    w: 'Tocar un blues completo: tema, acompañamiento y una vuelta de solo.',
    so: 'saints',
    oi: 0,
    sh: ['E', 'A'],
    ks: ['C', 'F', 'G'],
    sc: ['pentm', 'blues', 'mixolydian'],
    st: [6, 5],
    han: [1, 2, 3],
    tp: ['cif', 'tet', 'shell', 'blues'],
    cp: 'fg',
    va: ['cjam', 'shuf'],
    co: ['c1', 'g6'],
    sem: [
      'Shells de C7, F7 y G7 sin mirar',
      'Charleston y negras sobre la rueda',
      'Pentatónica menor en formas E y A',
      'Tema de oído + una vuelta de solo'
    ],
    fin: [
      'Acompaño 3 vueltas a ♩=100 sin pararme',
      'Toco C Jam Blues de oído',
      'Hago una vuelta de solo con silencios',
      'Digo cualquier nota en 6ª y 5ª cuerda'
    ]
  },
  {
    t: 'ii–V–I mayor',
    w: 'Oh, Lady Be Good! con melodía y shells.',
    so: 'lady',
    oi: 2,
    sh: ['E', 'A', 'C'],
    ks: ['G', 'C', 'F'],
    sc: ['ionian', 'pentM'],
    st: [6, 5, 4],
    han: [4, 5, 7],
    tp: ['dia', 'm251', 'guia'],
    cp: 'ch',
    va: ['m251', 'cad'],
    co: ['c2', 'g7'],
    sem: ['ii–V–I en Sol y Do', 'Melodía de la A de memoria', 'Notas guía por toda la forma', 'Melodía y acordes alternados'],
    fin: ['ii–V–I en 6 tonos sin parar', 'Melodía completa a ♩=120', 'Solo acabando en 3ª cada ii–V–I']
  },
  {
    t: 'Dórico y mixolidio',
    w: 'Improvisar 5 minutos en Sol dórico y tocar Ave maris stella sobre un vamp.',
    so: null,
    oi: 1,
    ch: 'avemaris',
    sh: ['G', 'E', 'C'],
    ks: ['G', 'D', 'A'],
    sc: ['dorian', 'mixolydian'],
    st: [6, 5, 4],
    han: [8, 9, 15],
    tp: ['modos'],
    cp: 'bal',
    va: ['dor', 'doro', 'aaba', 'mixo'],
    co: ['c3', 'g5'],
    sem: ['Oír la 6ª mayor del dórico', 'Sol dórico en tres formas', 'Voicing por cuartas', 'Himno gregoriano sobre vamp'],
    fin: ['Distingo dórico de eólico de oído', 'Sol dórico en 5 formas', 'Ave maris stella de memoria sobre la pista']
  },
  {
    t: 'ii–V–i menor',
    w: 'Softly, as in a Morning Sunrise.',
    so: 'softly',
    oi: 3,
    sh: ['A', 'E', 'D'],
    ks: ['C', 'G', 'A'],
    sc: ['harmonic', 'dorian', 'aeolian'],
    st: [5, 4, 3],
    han: [10, 11, 14],
    tp: ['semid'],
    cp: 'rg',
    va: ['n251', 'boss', 'blmin'],
    co: ['c4', 'c5'],
    sem: ['ø–7♭9–m6 en Do y Sol menor', 'Melodía de la A', 'Menor armónica sobre ii–V', 'Puente y forma entera'],
    fin: ['iiø–V–i en 4 tonos', 'Melodía con forma AABA', 'Solo de 32 compases con motivos']
  },
  {
    t: 'Dominantes secundarias',
    w: 'Sweet Georgia Brown.',
    so: 'georgia',
    oi: 0,
    sh: ['C', 'A', 'G'],
    ks: ['F', 'Bb', 'D'],
    sc: ['mixolydian', 'bebop'],
    st: [4, 3],
    han: [13, 16, 17],
    tp: ['dsec'],
    cp: 'r2',
    va: ['dom', 'turn'],
    co: ['c6', 'g3'],
    sem: ['V7/x en Do y Fa', 'Arpegio de cada dominante', 'Mixolidio cambiando de forma', 'Tema a tempo'],
    fin: ['Nombro las dominantes de la pieza', 'Arpegio correcto en cada cambio', 'Tema a ♩=140']
  },
  {
    t: 'Inversiones y bajo cantante',
    w: 'Blue Skies con el bajo descendente.',
    so: 'blueskies',
    oi: 2,
    sh: ['D', 'C', 'A'],
    ks: ['A', 'C', 'G'],
    sc: ['aeolian', 'ionian'],
    st: [3, 2],
    han: [6, 18, 19],
    tp: ['inv', 'clich'],
    cp: 'ch',
    va: ['cli', 'hojas'],
    co: ['c7', 'c8'],
    sem: ['Inversiones de tríadas en cuerdas 1–3', 'Línea cromática', 'A con bajo y melodía', 'Forma entera'],
    fin: ['Bajo y melodía a la vez en la A', 'Inversiones de C, F y G por todo el mástil']
  },
  {
    t: 'Drop 2',
    w: 'Bye Bye Blackbird armonizada con drop 2.',
    so: 'blackbird',
    oi: 2,
    sh: ['E', 'D', 'C'],
    ks: ['F', 'C', 'Bb'],
    sc: ['ionian', 'mixolydian'],
    st: [2, 1],
    han: [3, 8, 16],
    tp: ['drop2', 'dimp'],
    cp: 'ch',
    va: ['m251', 'bljazz'],
    co: ['c9', 'g1'],
    sem: ['Drop 2 maj7, cuatro inversiones', 'm7 y 7 cambiando una nota', 'Armonizar la A', 'Forma entera'],
    fin: ['4 inversiones de 3 acordes', '16 compases de chord melody']
  },
  {
    t: 'Acordes prestados',
    w: 'After You’ve Gone.',
    so: 'gone',
    oi: 5,
    sh: ['A', 'G', 'E'],
    ks: ['Bb', 'Eb', 'C'],
    sc: ['ionian', 'melodic'],
    st: [6, 5, 4, 3],
    han: [5, 10, 14],
    tp: ['camb'],
    cp: 'rg',
    va: ['ivm', 'turn'],
    co: ['c10', 'g2'],
    sem: ['IV–iv–I en 4 tonos', 'Puerta trasera', 'Arpegios de 9ª', 'Tema a tempo'],
    fin: ['Reconozco iv y ♭VII de oído', 'Tema a ♩=130']
  },
  {
    t: 'Blues de jazz y tritono',
    w: 'St. Louis Blues y blues de jazz en Fa.',
    so: 'stlouis',
    oi: 0,
    sh: ['E', 'A', 'D'],
    ks: ['F', 'G', 'Bb'],
    sc: ['blues', 'mixolydian', 'altered'],
    st: [3, 2, 1],
    han: [11, 17, 18],
    tp: ['trit', 'ext'],
    cp: 'rg',
    va: ['bljazz', 'trit', 'blmin'],
    co: ['c11', 'c12'],
    sem: ['Blues de jazz con shells', 'Sustituto de tritono en el compás 4', 'Alterada hacia el IV', 'St. Louis entera'],
    fin: ['Blues de jazz en 3 tonos', '2 vueltas de solo con alterada']
  },
  {
    t: 'Solo de guitarra',
    w: 'Careless Love en chord melody.',
    so: 'careless',
    oi: 5,
    sh: ['C', 'E', 'G'],
    ks: ['F', 'D', 'A'],
    sc: ['pentM', 'ionian'],
    st: [6, 5, 4, 3, 2, 1],
    han: [4, 9, 19],
    tp: ['ext', 'inv'],
    cp: 'bal',
    va: ['doo', 'ivm'],
    co: ['c13', 'g4'],
    sem: ['Melodía en cuerdas 1–2', 'Bajos en 1 y 3', 'Rellenos por terceras', 'Arreglo propio'],
    fin: ['Arreglo de 16 compases de memoria', 'Grabado en el móvil']
  },
  {
    t: 'Rhythm changes',
    w: 'AABA de 32 en Si♭ con solo y acompañamiento.',
    so: 'lady',
    oi: 0,
    sh: ['E', 'A', 'C', 'D', 'G'],
    ks: ['Bb', 'F', 'Eb'],
    sc: ['bebop', 'ionian'],
    st: [6, 5, 4, 3, 2, 1],
    han: [7, 13, 17],
    tp: ['rc'],
    cp: 'fg',
    va: ['rc', 'turn', 'dom'],
    co: ['c14', 'c15'],
    sem: ['A con shells', 'Puente con arpegios', 'Enlaces entre formas', '3 vueltas sin perderse'],
    fin: ['Acompaño a ♩=140', 'Solo sin perder la forma']
  },
  {
    t: 'Concierto',
    w: 'Tres estándares, una obra coral y una de guitarra tuyas.',
    so: 'softly',
    oi: 1,
    sh: ['E', 'A', 'C', 'D', 'G'],
    ks: ['C', 'G', 'F'],
    sc: ['ionian', 'dorian', 'mixolydian'],
    st: [6, 5, 4, 3, 2, 1],
    han: [1, 6, 19],
    tp: ['m251', 'semid', 'blues'],
    cp: 'ch',
    va: ['cad', 'boss', 'bljazz'],
    co: ['c16', 'g8'],
    sem: ['Elegir repertorio', 'Intro y final de cada tema', 'Grabarte y corregir', 'Tocar para alguien'],
    fin: ['Tres temas seguidos', 'Motete terminado y exportado', 'Pieza de guitarra terminada']
  }
];

// Tarjetas-regalo del modo bus
const DAT = [
  [
    'Escucha',
    '<b>Victoria, O magnum mysterium</b> (1572). Espera a «O beata Virgo»: las cuatro voces pasan a moverse juntas. La textura cambia el sentido.'
  ],
  ['Escucha', '<b>So What</b> (Miles Davis, 1959). 16 compases en Re dórico, 8 en Mi♭ dórico, 8 en Re. Cuenta la forma.'],
  ['Coro + guitarra', 'Existe y es una joya: <b>Romancero gitano, op. 152</b>, de Castelnuovo-Tedesco, sobre poemas de Lorca.'],
  ['Historia', '<b>Luys de Narváez</b> publicó en 1538 sus diferencias sobre «Guárdame las vacas»: de las primeras variaciones impresas.'],
  [
    'Escucha',
    '<b>Freddie Green</b> llevó la guitarra rítmica de Count Basie casi 50 años. Negras, tres notas o menos y nunca un solo de más.'
  ],
  ['Truco', 'La guitarra suena una 8ª más grave de lo que lees. Si escribes para coro y guitarra, tenlo en cuenta.'],
  ['Escucha', '<b>Undercurrent</b> (Bill Evans y Jim Hall, 1962). Guitarra y piano sin pisarse: fíjate en cuánto callan.'],
  [
    'Historia',
    '<b>Gradus ad Parnassum</b> (Fux, 1725): el contrapunto por especies que estudiaron Haydn, Mozart y Beethoven. Es el método de tu taller coral.'
  ],
  [
    'Escucha',
    '<b>Für Alina</b> (Arvo Pärt, 1976). Dos voces: una por grados, otra solo en las notas de la tríada. Lección 14 de composición.'
  ],
  [
    'Historia',
    '«Ut queant laxis»: cada verso empieza un grado más arriba: <b>ut, re, mi, fa, sol, la</b>. De ahí salen los nombres de las notas.'
  ],
  ['Escucha', '<b>Virtuoso</b> (Joe Pass, 1973). Guitarra sola: melodía, bajo y acordes a la vez.'],
  ['Truco', 'CAGED es también el orden al subir por el mástil: tras la forma C viene la A, luego G, E y D. Y vuelta a empezar.'],
  ['Escucha', '<b>Spem in alium</b> (Tallis, hacia 1570): motete a 40 voces independientes.'],
  [
    'Historia',
    '<b>Django Reinhardt</b> hizo sus solos con dos dedos tras un incendio en 1928. La técnica es lo que haces con lo que tienes.'
  ],
  ['Escucha', '<b>Riu, riu, chiu</b> (Cancionero de Upsala, 1556). Estribillo homofónico y copla a solo: estructura fácil de imitar.'],
  ['Truco', 'En un ii–V–I, si te pierdes, toca la 3ª del acorde que suena. Siempre acierta.'],
  ['Escucha', '<b>Wes Montgomery</b>: frase simple, luego en octavas, luego en acordes. Un plan de solo en tres pisos.'],
  ['Historia', 'Falla escribió una sola obra para guitarra: el <b>Homenaje a Debussy</b> (1920).'],
  ['Truco', 'Antes de repetir un pasaje que falla, párate y decide qué vas a cambiar. Repetir igual fija el error.'],
  ['Escucha', '<b>Lux aurumque</b> (Eric Whitacre): acordes sencillos con notas añadidas que se rozan. Lección 15.']
];
const RETO = [
  ['Escribe 8 notas en modo I con un solo salto.', 'canto'],
  ['Una frase que pregunte (acaba en La) y otra que responda (acaba en Re).', 'canto'],
  ['Riff de 4 notas que no empiece en el pulso 1.', 'gtr'],
  ['Dos compases a 4 voces: i–♭VII–i. Escribe soprano y bajo, y completa.', 'satb'],
  ['Una frase que suba hasta su nota más alta solo una vez.', 'canto'],
  ['Melodía de 4 compases y una segunda voz por 3ª y 6ª.', 'dos'],
  ['Pon música a tu nombre, una nota por sílaba.', 'canto'],
  ['Tres acordes con la misma nota en la soprano.', 'satb'],
  ['Melodía de 4 compases con un solo bajo al aire.', 'gtr'],
  ['Termina una frase en la 2ª y deja que pida seguir.', 'gtr']
];

/* ===== CONTENIDO 3: taller de composición ===== */
/* ej: ejemplo (chant: id de CH, o p: pieza) · tr: tarea (plantilla) · rg: reglas de bolsillo */
const VO = (S, A, Te, B) =>
  [
    ['S', S],
    ['A', A],
    ['T', Te],
    ['B', B]
  ]
    .filter(v => v[1] != null)
    .map(([n, a]) => ({ n, a }));
const LE = {
  c1: {
    r: 'coral',
    t: 'Una línea que respira',
    s: 'Gregoriano, modo I',
    x: [
      'Todo lo coral empieza aquí: una voz sola que se sostiene sin acordes. Sube con intención, llega a un punto alto y vuelve a casa.',
      'Escucha Ave maris stella: salta una quinta al principio (Re–La), da vueltas alrededor del La y baja por grados hasta el Re.'
    ],
    rg: [
      '8–20 notas',
      'Empieza en Re o La; acaba en Re',
      'Dos de cada tres movimientos, por grados',
      'Tras un salto, vuelve por grados en sentido contrario',
      'Una sola nota más alta'
    ],
    ej: { chant: ['avemaris'] },
    tr: {
      t: 'Canto en modo I',
      ty: 'canto',
      k: 'D',
      m: 'dorian',
      ts: null,
      v: [{ n: 'M', a: 'd4/4 a4' }],
      ins: 'Ya tienes el salto inicial. Continúa la línea y cierra en Re.'
    }
  },
  c2: {
    r: 'coral',
    t: 'Los ocho modos',
    s: 'Final, dominante y ámbito',
    x: [
      'Cuatro finales (Re, Mi, Fa, Sol) y dos ámbitos: <b>auténtico</b> (sube desde la final) y <b>plagal</b> (la rodea).',
      'La <b>dominante</b> o tenor es la nota donde se recita: I La · II Fa · III Do · IV La · V Do · VI La · VII Re · VIII Do.',
      'Escucha un himno de cada modo y fíjate en dónde descansa.'
    ],
    rg: ['La final manda', 'Gira alrededor del tenor', 'Plagal: baja hasta una 4ª por debajo de la final'],
    ej: { chant: ['avemaris', 'utqueant', 'pange', 'conditor', 'adoro', 'regina', 'lauda', 'venicreator'] },
    tr: {
      t: 'Canto en modo VIII',
      ty: 'canto',
      k: 'G',
      m: 'mixolydian',
      ts: null,
      v: [{ n: 'M', a: 'g4/4 a4' }],
      ins: 'Final Sol, tenor Do. Que la frase recite en Do y baje a Sol.'
    }
  },
  c3: {
    r: 'coral',
    t: 'Poner música a un texto',
    s: 'Sílaba, acento y melisma',
    x: [
      '<b>Silábico</b>: una nota por sílaba. <b>Neumático</b>: 2–4. <b>Melismático</b>: muchas. Cuantas más notas, más solemne y menos se entiende.',
      'El acento del texto pide altura o duración, no siempre las dos. Di la frase en voz alta antes de escribir.',
      'Texto: <i>Lux aetérna lúceat eis</i> («La luz eterna brille para ellos»).'
    ],
    rg: [
      'Acentos arriba o más largos: tér, lú, é',
      'No pongas melisma en sílaba átona, salvo la última',
      'La coma del texto es una respiración'
    ],
    ej: { chant: ['venicreator'] },
    tr: {
      t: 'Lux aeterna',
      ty: 'canto',
      k: 'D',
      m: 'dorian',
      ts: null,
      v: [{ n: 'M', a: 'a4/4 a4 a4 a4 a4 a4 a4 a4 d4', l: ['Lux', 'ae', 'tér', 'na', 'lú', 'ce', 'at', 'e', 'is'] }],
      ins: 'El texto ya está puesto en recto tono. Mueve cada nota con las flechas de subir y bajar hasta que la frase hable.'
    }
  },
  c4: {
    r: 'coral',
    t: 'Organum: la segunda voz',
    s: 'Cuartas, quintas y bordón',
    x: [
      'La primera polifonía escrita añade una voz que sigue al canto a distancia de 4ª o 5ª. Suena a piedra.',
      'Más interesante: abre en unísono, quédate quieto mientras el canto sube, camina en cuartas y vuelve al unísono.'
    ],
    rg: ['Unísono u 8ª al principio y al final', 'En medio: 4ª, 5ª u 8ª', 'Movimiento oblicuo para entrar y salir'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'org',
        k: 'C',
        m: 'ionian',
        v: [
          { n: 'A', a: 'c4/2 d4|e4 f4|g4 f4|e4 f4|d4 c4' },
          { n: 'T', c: 'treble', a: 'c4/2 c4|c4 c4|d4 c4|c4 c4|c4 c4' }
        ]
      }
    },
    tr: {
      t: 'Organum',
      ty: 'coro',
      sp: 'org',
      k: 'D',
      m: 'dorian',
      v: [
        { n: 'A', a: 'd4/2 f4|g4 a4|g4 f4|e4 d4', fix: 1 },
        { n: 'T', c: 'treble', a: '' }
      ],
      ins: 'Voz de arriba dada. Escribe la de abajo en blancas: empieza y acaba en Re.'
    }
  },
  c5: {
    r: 'coral',
    t: 'Nota contra nota',
    s: 'Contrapunto, 1ª especie',
    x: [
      'Fux (1725): una melodía dada en redondas (<i>cantus firmus</i>) y tu voz encima, nota contra nota.',
      'Solo consonancias: 3ª, 5ª, 6ª y 8ª. La gracia está en que las dos voces sean buenas melodías y no se copien.'
    ],
    rg: [
      'Empieza en 8ª o 5ª; acaba en 8ª',
      'Penúltimo compás: 6ª mayor (Do♯ sobre Mi)',
      'Nada de quintas u octavas paralelas',
      'Busca el movimiento contrario'
    ],
    ej: {
      p: {
        ty: 'coro',
        sp: 'e1',
        k: 'D',
        m: 'dorian',
        v: [
          { n: 'S', a: 'a4/1|a4|g4|a4|b4|c5|c5|b4|d5|c#5|d5' },
          { n: 'A', a: 'd4/1|f4|e4|d4|g4|f4|a4|g4|f4|e4|d4', fix: 1 }
        ]
      },
      cap: 'Solución clásica sobre el canto en Re de Fux'
    },
    tr: {
      t: '1ª especie',
      ty: 'coro',
      sp: 'e1',
      k: 'D',
      m: 'dorian',
      v: [
        { n: 'S', a: '' },
        { n: 'A', a: 'd4/1|f4|e4|d4|g4|f4|e4|d4', fix: 1 }
      ],
      ins: 'Ocho compases. Escribe la voz superior en redondas. El semáforo te avisa.'
    }
  },
  c6: {
    r: 'coral',
    t: 'Dos contra una',
    s: '2ª especie: notas de paso',
    x: [
      'Dos blancas por cada redonda. La primera, consonante. La segunda puede ser disonante si va de paso: entra y sale por grado en la misma dirección.',
      'Aquí nace la sensación de movimiento.'
    ],
    rg: ['Tiempo fuerte consonante', 'Disonancia solo de paso', 'Puedes empezar con silencio de blanca'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'e2',
        k: 'D',
        m: 'dorian',
        v: [
          { n: 'S', a: 'r/2 d5|a4 b4|c5 b4|d5 f5|d5 e5|d5 a4|b4 c#5|d5/1' },
          { n: 'A', a: 'd4/1|f4|e4|d4|g4|f4|e4|d4', fix: 1 }
        ]
      },
      cap: 'Compás 2: el Si es nota de paso, disonante contra el Fa'
    },
    tr: {
      t: '2ª especie',
      ty: 'coro',
      sp: 'e2',
      k: 'A',
      m: 'aeolian',
      v: [
        { n: 'S', a: 'r/2' },
        { n: 'A', a: 'a3/1|c4|b3|d4|c4|b3|a3', fix: 1 }
      ],
      ins: 'Blancas contra redondas, en La. Penúltimo compás: termina en Sol♯.'
    }
  },
  c7: {
    r: 'coral',
    t: 'Retardos',
    s: '4ª especie: la disonancia que duele bien',
    x: [
      'Prepara una nota consonante, mantenla mientras la otra voz cambia (ahora roza) y resuélvela bajando un grado.',
      '7–6 si tu voz va arriba; 2–3 si va abajo. Es el recurso más expresivo de Victoria.'
    ],
    rg: ['Preparación consonante', 'Disonancia ligada en tiempo fuerte', 'Resolución por grado descendente'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'e4',
        k: 'D',
        m: 'dorian',
        v: [
          { n: 'S', a: 'r/2 d5/2~|d5 c5/2~|c5 b4/2~|b4 d5/2~|d5 e5/2~|e5 d5/2~|d5 c#5|d5/1' },
          { n: 'A', a: 'd4/1|f4|e4|d4|g4|f4|e4|d4', fix: 1 }
        ]
      },
      cap: 'Dos retardos 7–6 seguidos en los compases 6 y 7'
    },
    tr: {
      t: '4ª especie',
      ty: 'coro',
      sp: 'e4',
      k: 'D',
      m: 'dorian',
      v: [
        { n: 'S', a: 'r/2 a4/1' },
        { n: 'A', a: 'd4/1|f4|e4|d4|g4|f4|e4|d4', fix: 1 }
      ],
      ins: 'Escribe redondas a contratiempo: la ligadura sale sola al cruzar la barra.'
    }
  },
  c8: {
    r: 'coral',
    t: 'Tres voces en fabordón',
    s: 'Acordes de sexta paralelos',
    x: [
      'Siglo XV: la melodía arriba, una 4ª por debajo y una 6ª por debajo. Cadenas de acordes en 1ª inversión.',
      'Abre y cierra en 8ª y 5ª. La cadencia con dos sensibles (Do♯ y Sol♯) es marca de la casa.'
    ],
    rg: ['Bloques paralelos de 6ª', 'Inicio y final: 8ª + 5ª', 'Reposo cada 4–6 acordes'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'fab',
        k: 'D',
        m: 'dorian',
        v: [
          { n: 'S', a: 'd5/2 c5|b4 a4|b4 c#5|d5/1' },
          { n: 'A', a: 'a4/2 g4|f4 e4|f#4 g#4|a4/1' },
          { n: 'T', c: 'treble', a: 'd4/2 e4|d4 c4|d4 e4|d4/1' }
        ]
      }
    },
    tr: {
      t: 'Fabordón',
      ty: 'coro',
      sp: 'fab',
      k: 'D',
      m: 'dorian',
      v: [
        { n: 'S', a: 'd5/2 c5|b4 a4|g4 a4|b4 c#5|d5/1', fix: 1 },
        { n: 'A', a: '' },
        { n: 'T', c: 'treble', a: '' }
      ],
      ins: 'Melodía dada. Contralto a la 4ª inferior y tenor a la 6ª inferior; cierra en Re–La–Re.'
    }
  },
  c9: {
    r: 'coral',
    t: 'Cuatro voces',
    s: 'SATB: ámbitos, disposición, duplicación',
    x: [
      'Soprano Do4–Sol5 · Alto Sol3–Re5 · Tenor Do3–Sol4 · Bajo Mi2–Do4. Escribe en el centro y todos cantarán bien.',
      'Duplica la fundamental. Entre S–A y A–T, como mucho una 8ª. Mantén las notas comunes y mueve el resto lo menos posible.'
    ],
    rg: ['3ª siempre presente, sensible nunca duplicada', 'Contrario entre soprano y bajo', 'Nota común: se queda'],
    ej: {
      p: { ty: 'coro', sp: 'satb', k: 'C', m: 'ionian', v: VO('c5/2 c5|b4 c5', 'e4/2 f4|d4 e4', 'g3/2 a3|g3 g3', 'c3/2 f3|g3 c3') },
      cap: 'I–IV–V–I'
    },
    tr: {
      t: 'Coral sobre bajo dado',
      ty: 'coro',
      sp: 'satb',
      k: 'C',
      m: 'ionian',
      v: [
        { n: 'S', a: '' },
        { n: 'A', a: '' },
        { n: 'T', a: '' },
        { n: 'B', a: 'c3/2 f3|g3 a3|d3 g3|c3/1', fix: 1 }
      ],
      ins: 'Escribe la soprano. Si te atascas, «Completar voces» rellena el resto y aprendes mirando.'
    }
  },
  c10: {
    r: 'coral',
    t: 'Cadencias',
    s: 'Puntos, comas y sorpresas',
    x: [
      '<b>Auténtica</b> V–I: punto. <b>Plagal</b> IV–I: amén. <b>Semicadencia</b> –V: coma. <b>Rota</b> V–vi: giro. <b>Frigia</b> iv6–V en menor: pregunta antigua.',
      'Una pieza corta vive de dos: semicadencia a la mitad y auténtica al final.'
    ],
    rg: ['Sensible sube a tónica', '7ª del V baja', 'Mitad abierta, final cerrado'],
    ej: {
      ps: [
        { cap: 'Auténtica', ty: 'coro', sp: 'satb', k: 'C', m: 'ionian', v: VO('b4/2 c5', 'd4/2 e4', 'g3/2 g3', 'g3/2 c3') },
        { cap: 'Plagal', ty: 'coro', sp: 'satb', k: 'C', m: 'ionian', v: VO('c5/2 c5', 'f4/2 e4', 'a3/2 g3', 'f3/2 c3') },
        { cap: 'Rota', ty: 'coro', sp: 'libre', k: 'C', m: 'ionian', v: VO('b4/2 c5', 'g4/2 e4', 'd4/2 c4', 'g3/2 a3') },
        { cap: 'Frigia (La menor)', ty: 'coro', sp: 'libre', k: 'A', m: 'aeolian', v: VO('a4/2 b4', 'd4/2 e4', 'a3/2 g#3', 'f3/2 e3') }
      ]
    },
    tr: {
      t: 'Frase de 4+4',
      ty: 'coro',
      sp: 'satb',
      k: 'G',
      m: 'ionian',
      v: [
        { n: 'S', a: '' },
        { n: 'A', a: '' },
        { n: 'T', a: '' },
        { n: 'B', a: 'g2/2 c3|g2 d3|g2 c3|d3 g2', fix: 1 }
      ],
      ins: 'Compás 2: semicadencia. Compás 4: auténtica. Soprano tuya.'
    }
  },
  c11: {
    r: 'coral',
    t: 'Armonizar un modo',
    s: 'Sin V7: i, IV, ♭VII, v',
    x: [
      'En dórico el color está en el <b>IV mayor</b> (Sol) y el <b>♭VII</b> (Do). Evita Do♯ salvo en la cadencia final, si quieres sabor renacentista.',
      'Cadencias modales: ♭VII–i, IV–i, v–i.'
    ],
    rg: ['Elige acordes con la nota característica (Si natural)', 'Bajo por grados y por cuartas', 'El final puede quedarse sin 3ª'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'satb',
        k: 'D',
        m: 'dorian',
        v: VO('a4/2 b4|a4 g4|a4 f4|e4 d4', 'f4/2 g4|e4 e4|e4 d4|c4 a3', 'd4/2 d4|c4 b3|c4 a3|a3 f3', 'd3/2 g3|a3 e3|a3 d3|a2 d3')
      },
      cap: 'i–IV–v–ii–v–i–v–i'
    },
    tr: {
      t: 'Himno armonizado',
      ty: 'coro',
      sp: 'satb',
      k: 'D',
      m: 'dorian',
      v: [
        { n: 'S', a: 'd5/2 c5|a4 b4|c5 a4|g4 a4', fix: 1 },
        { n: 'A', a: '' },
        { n: 'T', a: '' },
        { n: 'B', a: '' }
      ],
      ins: 'Melodía dada. Escribe primero el bajo; luego, las voces interiores.'
    }
  },
  c12: {
    r: 'coral',
    t: 'Homofonía a lo Victoria',
    s: 'Todos a la vez, el texto delante',
    x: [
      'En <i>O magnum mysterium</i>, tras la imitación llega «O beata Virgo»: cuatro voces en bloque sobre Sol mayor y Do menor. Nada más, y se para el tiempo.',
      'El bloque resalta palabras. Úsalo en la frase importante.'
    ],
    rg: ['Mismo ritmo en las 4 voces', 'Pocos acordes, bien separados', 'Melisma solo al cerrar'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'satb',
        k: 'G',
        m: 'aeolian',
        v: [
          {
            n: 'S',
            a: 'b4/2. b4/4|b4/2 c5|b4/4. c5/8 d5/4 eb5/4~|eb5/8 d5/8 d5/4. c5/8 c5/4|d5/1',
            l: ['O', 'be', 'a', 'ta', 'Vir', '', '', '', '', '', '', 'go']
          },
          { n: 'A', a: 'g4/2. g4/4|g4/2 g4|g4/1|g4|g4' },
          { n: 'T', a: 'd4/2. d4/4|d4/2 eb4|d4/2. c4/4|d4/2 eb4|d4/1' },
          { n: 'B', a: 'g3/2. g3/4|g3/2 c3|g3/4. a3/8 b3/4 c4/4~|c4/8 b3/8 b3/4 c4/2|g3/1' }
        ]
      },
      cap: 'Victoria, O magnum mysterium (1572), «O beata Virgo»'
    },
    tr: {
      t: 'Ave Maria en bloque',
      ty: 'coro',
      sp: 'satb',
      k: 'G',
      m: 'dorian',
      v: [
        { n: 'S', a: 'd5/2. d5/4|d5/2 c5|bb4/2. a4/4|g4/1', l: ['A', 've', 'Ma', 'rí', 'a', '', ''] },
        { n: 'A', a: '' },
        { n: 'T', a: '' },
        { n: 'B', a: '' }
      ],
      ins: 'Cambia la soprano a tu gusto y completa en bloque.'
    }
  },
  c13: {
    r: 'coral',
    t: 'Canon',
    s: 'Una voz que se persigue',
    x: [
      'Escribes una voz. La segunda entra un compás después, una 8ª más grave, con lo mismo.',
      'Truco: escribe el compás 1; en el 2, busca notas que casen con el 1; en el 3, con el 2. Siempre hacia delante.'
    ],
    rg: ['Compás 1 sencillo: 8ª, 5ª, 3ª', '3ª y 6ª en los pulsos fuertes', 'Cierra largo'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'canon',
        k: 'D',
        m: 'dorian',
        canon: { lag: 8, oct: -1 },
        v: [
          { n: 'S', a: 'd5/2 c5/4 b4|a4/2 e5/4 d5|c5 a4 b4/2|a4/4 f5 g5/2|f5 d5/4 e5|f5 d5 d5/1' },
          { n: 'T', a: '' }
        ]
      }
    },
    tr: {
      t: 'Canon a la 8ª',
      ty: 'coro',
      sp: 'canon',
      k: 'D',
      m: 'dorian',
      canon: { lag: 8, oct: -1 },
      v: [
        { n: 'S', a: 'd5/2 a4' },
        { n: 'T', a: '', fix: 1 }
      ],
      ins: 'Escribe la soprano: el tenor aparece solo. Mira el semáforo en cada pulso.'
    }
  },
  c14: {
    r: 'coral',
    t: 'Tintinnabuli',
    s: 'La regla de Arvo Pärt',
    x: [
      'Dos voces: <b>M</b> camina por grados; <b>T</b> solo canta notas de la tríada de tónica, siempre la más cercana (1ª posición) o la siguiente (2ª).',
      'Con una regla tan corta, cada frase sale limpia. Lo difícil es el silencio y el texto.'
    ],
    rg: ['M: grados hacia la tónica o desde ella', 'T: automática según la regla', 'Compases según las sílabas de cada palabra'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'tin',
        k: 'A',
        m: 'aeolian',
        bpm: 60,
        tin: { pos: 1, dir: -1 },
        v: [
          { n: 'S', a: 'a4/2 b4|c5/1|b4/2 c5|d5 c5|b4/2 a4/1' },
          { n: 'A', a: '' }
        ]
      }
    },
    tr: {
      t: 'Tintinnabuli en La',
      ty: 'coro',
      sp: 'tin',
      k: 'A',
      m: 'aeolian',
      bpm: 60,
      tin: { pos: 1, dir: -1 },
      v: [
        { n: 'S', a: 'a4/2 b4' },
        { n: 'A', a: '', fix: 1 }
      ],
      ins: 'Escribe solo M. T se calcula. Cambia la posición en «Regla» y compara.'
    }
  },
  c15: {
    r: 'coral',
    t: 'Color de hoy',
    s: 'Notas añadidas y planos',
    x: [
      'Toma un acorde y añade la 9ª sin quitar la 3ª: <b>Re–La–Mi–Fa♯</b>. Roza y brilla.',
      'Paralelismos permitidos: mueve el bloque entero (<i>planing</i>). Cuida que cada voz tenga una línea cantable.',
      'Abre el registro despacio: de unísono a acorde ancho en 4 compases.'
    ],
    rg: ['Segundas en voces agudas, huecos abajo', 'Un pedal sostiene lo demás', 'Deja respirar después del roce'],
    ej: {
      p: {
        ty: 'coro',
        sp: 'moderno',
        k: 'D',
        m: 'ionian',
        bpm: 56,
        v: VO('f#4/1|a4|g4|a4|a4|f#4', 'e4/1|d4|d4|e4|e4|e4', 'a3/1|b3|b3|d4|c#4|a3', 'd3/1|g3|e3|a3|a3|d3')
      },
      cap: 'D(add9)–G(add9)–Em7–Asus4–A–D(add9)'
    },
    tr: {
      t: 'Estudio de color',
      ty: 'coro',
      sp: 'moderno',
      k: 'D',
      m: 'ionian',
      bpm: 56,
      v: VO('d4/1', 'd4/1', 'd4/1', 'd4/1').map((v, i) => (i > 1 ? { ...v, a: 'd4/1' } : v)),
      ins: 'Empieza en unísono y ábrelo en 6–8 compases. Aquí no hay paralelas prohibidas.'
    }
  },
  c16: {
    r: 'coral',
    t: 'Tu motete',
    s: '16 compases con forma',
    x: [
      'Plan: <b>A</b> imitación o canon (4) · <b>B</b> bloque sobre la palabra clave (4) · <b>A’</b> con cadencia (4) · <b>Coda</b> plagal (4).',
      'Texto breve, a ser posible el tuyo. Escribe soprano y bajo de todo antes de rellenar.'
    ],
    rg: ['Dos texturas distintas', 'Un solo clímax hacia el compás 11', 'Última cadencia preparada con retardo'],
    ej: { p: { ty: 'coro', sp: 'satb', k: 'C', m: 'ionian', v: VO('c5/2 c5|b4 c5', 'e4/2 f4|d4 e4', 'g3/2 a3|g3 g3', 'c3/2 f3|g3 c3') } },
    tr: {
      t: 'Mi motete',
      ty: 'coro',
      sp: 'satb',
      k: 'G',
      m: 'ionian',
      v: VO('', '', '', ''),
      ins: '16 compases. Guarda, exporta y enséñaselo a tu profe de Armonía.'
    }
  },
  g1: {
    r: 'guitarra',
    t: 'Pedal y melodía',
    s: 'Cuerdas al aire que sostienen',
    x: [
      'Elige un tono con bajos al aire (La, Mi, Re). El pedal suena solo; la melodía queda libre en cuerdas 1–3.',
      'Cambia de pedal solo cuando la frase respire.'
    ],
    rg: ['Bajo en redondas o blancas', 'Melodía por grados con un salto', '4+4 compases'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'A',
        m: 'aeolian',
        bpm: 84,
        v: [
          { n: 'G', a: 'e5/2 c5/4 d5|e5 d5 c5/2|b4/4 c5 d5 b4|a4/1' },
          { n: 'G', a: 'a3/1|a3|e3|a3' }
        ]
      }
    },
    tr: {
      t: 'Pedal en La',
      ty: 'gtr',
      sp: 'gtr',
      k: 'A',
      m: 'aeolian',
      bpm: 84,
      v: [
        { n: 'G', a: '' },
        { n: 'G', a: 'a3/1|a3|e3|a3|a3|d4|e3|a3' }
      ],
      ins: 'El bajo está puesto (cuerdas al aire). Escribe la melodía encima.'
    }
  },
  g2: {
    r: 'guitarra',
    t: 'Preludio en arpegios',
    s: 'Cuatro acordes y una fórmula',
    x: [
      'Media biblioteca de estudios sale de aquí: una rueda de acordes y una fórmula de mano derecha que no cambia.',
      'Monta el preludio abajo en tres toques y luego retoca notas.'
    ],
    rg: ['Una nota común entre acordes', 'Nota aguda que cante', 'Cambia la fórmula en la cadencia'],
    gen: 1,
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'C',
        m: 'ionian',
        bpm: 92,
        v: [
          {
            n: 'G',
            a: 'c4/8 e4 g4 c5 e5 c5 g4 e4|a3 e4 a4 c5 e5 c5 a4 e4|d4 a4 d5 f5 d5 a4 d5 a4|g3 d4 g4 b4 f5 b4 g4 d4|c4 e4 g4 c5 e5/2'
          }
        ]
      }
    },
    tr: { t: 'Mi preludio', ty: 'gtr', sp: 'gtr', k: 'C', m: 'ionian', bpm: 92, v: [{ n: 'G', a: '' }], ins: 'Elige acordes y fórmula.' }
  },
  g3: {
    r: 'guitarra',
    t: 'Dos voces',
    s: 'Bajo y melodía que conversan',
    x: [
      'Todo lo del contrapunto vale aquí, con un límite más: tiene que poder pisarse.',
      'Empieza por notas largas abajo y décimas (3ª + 8ª): suenan llenas y caen bien en la mano.'
    ],
    rg: ['Contrario entre voces', 'Décimas y sextas', 'Comprueba: máximo 4 trastes de apertura'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'C',
        m: 'ionian',
        bpm: 88,
        v: [
          { n: 'G', a: 'e5/4 f5 g5 e5|d5/2 g4|c5/4 d5 e5 c5|b4/1|a4/4 b4 c5 a4|g4/2 e5|d5/4 c5 b4 d5|c5/1' },
          { n: 'G', a: 'c4/2 c4|b3 b3|a3 a3|g3/1|f3/2 f3|e3 c4|g3 g3|c4/1' }
        ]
      }
    },
    tr: {
      t: 'Dúo para una guitarra',
      ty: 'gtr',
      sp: 'gtr',
      k: 'G',
      m: 'ionian',
      bpm: 88,
      v: [
        { n: 'G', a: '' },
        { n: 'G', a: 'g3/2 b3|c4 a3|d4 d4|g3/1' }
      ],
      ins: 'Bajo propuesto (puedes cambiarlo). Escribe la voz de arriba.'
    }
  },
  g4: {
    r: 'guitarra',
    t: 'Diferencias',
    s: 'Variar sin cambiar la rueda',
    x: [
      'Siglo XVI: la misma serie de acordes y cada vez una idea. <b>1</b> melodía llana · <b>2</b> corcheas · <b>3</b> arpegio · <b>4</b> bajo cantante.',
      'Rueda de «Guárdame las vacas»: Do–Sol–La m–Mi, dos veces, y cierre en La.'
    ],
    rg: ['Una idea por variación', 'Empieza simple y añade', 'Nota fuerte = nota del acorde'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'A',
        m: 'aeolian',
        ts: [3, 4],
        bpm: 96,
        v: [
          { n: 'G', a: 'e5/2 c5/4|d5/2 b4/4|c5/2 a4/4|b4/2.|e5/4 d5 c5|d5 c5 b4|c5 a4 g#4|a4/2.' },
          { n: 'G', a: 'c4/2.|g3|a3|e3|c4|g3|a3/2 e3/4|a3/2.' }
        ]
      }
    },
    tr: {
      t: 'Mis diferencias',
      ty: 'gtr',
      sp: 'gtr',
      k: 'A',
      m: 'aeolian',
      ts: [3, 4],
      bpm: 96,
      v: [
        { n: 'G', a: '' },
        { n: 'G', a: 'c4/2.|g3|a3|e3|c4|g3|a3/2 e3/4|a3/2.' }
      ],
      ins: 'Bajo de la romanesca puesto. Escribe tu primera diferencia.'
    }
  },
  g5: {
    r: 'guitarra',
    t: 'Miniatura modal',
    s: '8 compases y una nota de color',
    x: [
      'Un vamp de dos acordes y una melodía que enseña la nota característica en el compás 2, no en el 1.',
      'En Re dórico con la 4ª cuerda al aire de pedal, el Si natural lo cambia todo.'
    ],
    rg: ['Pedal de la final', 'Característica en tiempo fuerte una vez', 'Acaba sin V'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'D',
        m: 'dorian',
        bpm: 76,
        v: [
          { n: 'G', a: 'd5/4 c5 a4/2|b4/2. g4/4|a4/4 b4 c5 b4|a4/1' },
          { n: 'G', a: 'd4/1|g3|d4|d4' }
        ]
      }
    },
    tr: {
      t: 'Miniatura dórica',
      ty: 'gtr',
      sp: 'gtr',
      k: 'D',
      m: 'dorian',
      bpm: 76,
      v: [
        { n: 'G', a: '' },
        { n: 'G', a: 'd4/1|d4|g3|d4|d4|c4|g3|d4' }
      ],
      ins: 'Pedal puesto. Melodía tuya con al menos un Si natural.'
    }
  },
  g6: {
    r: 'guitarra',
    t: 'Tu blues',
    s: 'AAB con un riff',
    x: [
      'Cuatro compases: riff de dos y dos de silencio. Repítelo igual sobre el IV. En el V, contéstalo.',
      'Que el riff se pueda cantar en el autobús: cuatro o cinco notas y buen ritmo.'
    ],
    rg: ['Deja hueco', 'Repite sin vergüenza', 'La respuesta acaba en la tónica'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'E',
        m: 'blues',
        bpm: 108,
        st: 'shuffle',
        ch: 'E7|A7|E7|E7',
        v: [{ n: 'G', a: 'r/8 b4 d5 b4 a4/4 g4/8 e4|r/1|r/8 b4 d5 b4 a4/4 g4/8 e4/8~|e4/2 r' }]
      }
    },
    tr: {
      t: 'Mi blues en Mi',
      ty: 'gtr',
      sp: 'gtr',
      k: 'E',
      m: 'blues',
      bpm: 108,
      st: 'shuffle',
      ch: 'E7|A7|E7|E7|A7|A7|E7|E7|B7|A7|E7|B7',
      v: [{ n: 'G', a: '' }],
      ins: 'Escribe 4 compases y usa «Repetir» para los 4 siguientes.'
    }
  },
  g7: {
    r: 'guitarra',
    t: 'Melodía nueva, rueda vieja',
    s: 'Contrafacta, como los boppers',
    x: [
      'Las ruedas de acordes se reutilizan desde siempre: sobre I Got Rhythm hay decenas de temas. La melodía es lo tuyo.',
      'Escribe primero las notas guía (3ª–7ª) en blancas y luego adórnalas.'
    ],
    rg: ['3ª o 7ª en el pulso 1', 'Enlaza por semitono o por la misma nota', 'Motivo de 2 compases que vuelve'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'G',
        m: 'ionian',
        bpm: 112,
        st: 'swing',
        ch: 'Am7|D7|Gmaj7|Gmaj7',
        v: [{ n: 'G', a: 'c5/4. d5/8 e5/4 c5|c5 b4 a4 f#4|b4/4. a4/8 f#4/4 d4|g4/1' }]
      }
    },
    tr: {
      t: 'Tema sobre ii–V–I',
      ty: 'gtr',
      sp: 'gtr',
      k: 'G',
      m: 'ionian',
      bpm: 112,
      st: 'swing',
      ch: 'Am7|D7|Gmaj7|Gmaj7|Am7|D7|Gmaj7|Dm7 G7',
      v: [{ n: 'G', a: '' }],
      ins: '8 compases. Dale a tocar y sonará con la banda.'
    }
  },
  g8: {
    r: 'guitarra',
    t: 'Pieza de concierto',
    s: 'Forma ABA’ con todo lo anterior',
    x: [
      '<b>A</b> pedal y melodía (8) · <b>B</b> arpegios o dos voces en el relativo (8) · <b>A’</b> con un cambio (8).',
      'Escribe la digitación: si no puedes digitarlo, no está acabado.'
    ],
    rg: ['Dos ideas, no siete', 'Contraste de registro', 'Final preparado'],
    ej: {
      p: {
        ty: 'gtr',
        sp: 'gtr',
        k: 'A',
        m: 'aeolian',
        bpm: 84,
        v: [
          { n: 'G', a: 'e5/2 c5/4 d5|e5 d5 c5/2|b4/4 c5 d5 b4|a4/1' },
          { n: 'G', a: 'a3/1|a3|e3|a3' }
        ]
      }
    },
    tr: {
      t: 'Mi pieza',
      ty: 'gtr',
      sp: 'gtr',
      k: 'E',
      m: 'aeolian',
      bpm: 80,
      v: [
        { n: 'G', a: '' },
        { n: 'G', a: '' }
      ],
      ins: '24 compases. Dos voces: arriba y bajo.'
    }
  }
};
const LEO = {
  coral: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16'],
  guitarra: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8']
};
// Construye una pieza desde una plantilla (con letra opcional)
const mk = o => {
  const p = Cp.piece({ ...o, v: o.v.map(v => ({ ...v })) });
  o.v.forEach((v, i) => {
    if (v.l) {
      let k = 0;
      p.v[i].a.forEach(n => {
        if (n.p) {
          const s = v.l[k++];
          if (s != null) n.l = s;
        }
      });
    }
  });
  if (o.cap) p.cap = o.cap;
  return Cp.derive(p);
};
