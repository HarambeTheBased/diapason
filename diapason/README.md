# Diapasón

Guitarra y composición, un rato cada día. Con Púa, una púa de carey que anima, corrige y aconseja.

<img src="captura-1.png" width="230" alt="La sesión de hoy"> <img src="captura-2.png" width="230" alt="Una partitura leída desde una foto"> <img src="captura-3.png" width="230" alt="Una pista con banda">

**El enlace para abrirla está arriba, en _About_.**

## Instalarla

- **Android**: abre el enlace en Chrome → ⋮ → *Instalar y crear acceso directo* → *Instalar*.
- **iPhone y iPad**: ábrelo en Safari → Compartir → *Añadir a pantalla de inicio*.
- **Ordenador**: en Chrome o Edge, icono de instalar en la barra de direcciones.

Después funciona sin conexión. No pide cuenta ni manda nada a ningún sitio: todo se guarda en tu dispositivo. En *Ajustes → Guardar una copia* sale un archivo con todo, para cambiar de móvil.

## Qué trae

- **Sesión diaria** de 10 a 15 minutos: técnica, mástil (CAGED), improvisación, acordes y un tema del mes.
- **Estudio**: cronómetro que planta árboles, diario de clase, pasajes que se repasan cuando toca y 36 niveles de técnica.
- **Partituras desde una foto**: la endereza, la limpia y la deja lista para anotar. Púa lee las notas, señala lo difícil y propone tres digitaciones.
- **Pistas con banda**: contrabajo, piano y batería grabados, en doce tonos y siete estilos, con mezclador.
- **Armonía de jazz** y estándares con partitura y tablatura.
- **Taller de composición** coral y de guitarra, con corrector y exportación a MusicXML y MIDI.
- **Modo bus**: retos cortos que se adaptan a lo que fallas.

## Publicar tu propia copia

1. Pulsa **Fork**, o crea un repositorio público y sube todos estos archivos sueltos, sin carpetas.
2. **Settings → Pages → Build and deployment**: *Deploy from a branch*, rama `main`, carpeta `/(root)`, **Save**.
3. En unos minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Tocar el código

No hay nada que compilar: cambia un archivo y recarga. A quien ya tenga la app le sale un aviso para ponerse la versión nueva la siguiente vez que la abra con conexión.

| Archivo | Qué hay dentro |
| --- | --- |
| `teoria.js` | Notas, escalas, acordes, digitaciones y el generador de la banda |
| `sonido.js` | Instrumentos, mezcla y secuenciador (Web Audio) |
| `partitura.js` | Dibujo de partituras y corrector de composición |
| `contenido.js` | Meses, progresiones, temas, lecciones y ejercicios |
| `nucleo.js` | Guardado, repaso espaciado, retos y Púa |
| `pantallas.js` | Navegación, mástil, pistas, canciones, tienda y editor |
| `estudio.js` | Cronómetro, obras, técnica, lector de fotos y digitación |
| `inicio.js` | Sesión, modo bus, ajustes y arranque |
| `sw.js` | Funcionamiento sin conexión. Si añades un archivo, apúntalo en su lista |

Para probarla en tu ordenador: `python3 -m http.server` en esta carpeta y abre `http://localhost:8000`.

## Límites

- El lector de fotos va bien con partitura impresa, plana y con luz. A mano, muy gastada o borrosa, falla más. Siempre se puede corregir tocando la nota o escribirla a mano.
- Púa no oye: no sabe cómo has tocado. Eso lo dices tú.

## Licencia

Código y contenidos propios: [MIT](LICENSE). Lo que es de otros, en [CREDITOS.md](CREDITOS.md).
