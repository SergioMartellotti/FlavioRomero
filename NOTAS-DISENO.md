# Flavio Romero · notas de diseño

Sitio de Flavio Romero, contrabajista, bajista y compositor de jazz de Avellaneda, que además restaura
contrabajos. Tiene varias páginas, con direcciones `#/`.

## Cómo verlo

```
npm install
npm run dev -- --port 5510 --strictPort     → http://localhost:5510
npm run build
npm run preview -- --port 4510 --strictPort → http://localhost:4510/FlavioRomero/
```

Desde `webs/` están en `.claude/launch.json` como «flavio-romero» (5510) y «flavio-romero-publicado» (4510).
Se publica solo en `sergiomartellotti.github.io/FlavioRomero/` con cada push a `main`
(la primera vez: Settings > Pages > Source: «GitHub Actions»).

## De dónde sale la estética

De sus tapas, que cuentan dos climas:

- **La noche azul** de «Paisajes de un venidero retorno» y del simple «Lienzo» (2021): fotos movidas en duotono
  azul tinta, mayúsculas romanas muy espaciadas y una línea fina en itálica. Es el lenguaje del jazz moderno de
  sello europeo (silencio, aire, una sola foto fuerte). Es el fondo de casi todo el sitio.
- **La madera al sol** de «Ad Cordis» y «Liviandad» (2024): madera naranja con una sombra dura en diagonal.
  Es el Taller, «la página de día», y su bloque en el inicio.

Motivos propios del sitio:

- **La estela**: cuatro líneas iguales que se desvanecen hacia la izquierda, como el movimiento de las fotos y
  como las cuerdas del bajo. Acompaña a cada título. La distancia y el grosor se redondean a píxeles enteros
  (`round()` en `.estela`): con grosores distintos y medidas sueltas, según el tamaño una línea parecía más lejos
  que otra, y Sergio las pidió todas iguales.
- **La efe**: el oído en forma de efe del contrabajo, con las muescas del medio agrandadas hasta formar un
  travesaño, para que se lea como la «f» de Flavio. Es el favicon y la marca de la cabecera y del pie.
- **Las cuatro cuerdas** (Mi, La, Re, Sol) en la portada. Se mecen todo el tiempo, apenas, cada una a su ritmo,
  y vibran y se apagan al pasar el puntero o al tocarlas en el celular. Fuera de la pantalla la animación se
  frena, y con «reducir movimiento» quedan quietas.

## La portada

Es la tapa de «Paisajes» entera, desde el original de 4600 px: la estela de la foto movida llega hasta la
izquierda y el nombre va encima, como pidió Sergio. La foto se ubica según el ancho de «ROMERO» (5,3 veces el
tamaño de la letra, medido en Garamond), así la cara queda siempre a la derecha del nombre. Si cambia la letra o
el tamaño del nombre, revisar ese número.

El fundido de la izquierda oscurece la estela detrás del nombre (la parte más clara de la foto, después de la
cara): la foto llega entera recién en el 34 % de su ancho, donde empieza la cara, que no se toca. Sergio lo pidió
en dos pasos: primero «un poco, nada de exagerar», y como casi no se notaba («siento que no hiciste nada»), más
fuerte en la zona de «AVIO» y «MERO». Así quedó aprobado («dejalo así»). Se ajusta en `--fundido-izq`
(`styles.css`).

- Texto y foto quedan dentro del ancho del contenido. La foto se funde a los dos lados y abajo, así en monitores
  de más de 2000 px no se corta contra el fondo.
- Hay dos tamaños de la foto (`portada.webp` de 1400 px y `portada-grande.webp` de 2400 px) y uno cuadrado para
  el celular (`portada-movil.webp`), donde la foto va arriba y el texto abajo.

## Páginas

| Dirección | Qué tiene |
| --- | --- |
| `#/` | Portada; un dato de la bio con foto y «Leé la bio completa»; el último disco; un video con su texto al lado y dos más abajo; las tres últimas fechas (o las próximas, si hay); las clases; el Atelier y la franja de contacto. En el celular se esconden la foto de la bio, la fila de dos videos, la tercera fecha y la foto del taller |
| `#/bio` | Bio, ficha de datos, link a sus partituras en Real Book Argentina, cuatro fotos en duotono y «Con qué toca» |
| `#/discos` | Discos propios, cada uno con su ficha de temas y músicos. Abajo, «Con otros músicos» (`#/discos/colaboraciones`), con el Premio Gardel de «Gardel» |
| `#/videos` | Un video destacado y 20 más, con filtros (Solos, Sus grupos, Con otros músicos) y «Ver más videos»: se ven 6 y el resto se despliega. YouTube carga recién al tocar, desde youtube-nocookie.com |
| `#/en-vivo` | Próximas fechas (si hay), las últimas de 2026 con día, hora y lugar, y abajo, en «Antes», la lista vieja por año |
| `#/clases` | La EMPA, las clases particulares, el programa de verano con Pablo Passini y las clínicas que dio |
| `#/taller` | El Atelier de Contrabajos: qué hacen, dónde está cada uno, una restauración paso a paso y «Pasaron por el atelier», del trabajo más nuevo al más viejo |
| `#/contacto` | Contacto y clases |

Cualquier otra dirección muestra «Esta página no existe». Las rutas salen de `src/ruta.js` (`useRuta`, `enlace`)
y las páginas están en `src/paginas/`. Al cambiar de página cambia el título, se vuelve arriba (o al ancla) y el
foco pasa al contenido. Al cargar la página el foco no se mueve, salvo que la dirección traiga un ancla.

Las fechas están en `src/datos/escenarios.js` con fecha ISO: `proximas()` y `pasadas()` las separan según el día
de hoy, así una fecha pasa sola de «Próximas» a «Las últimas». Los trabajos del taller también se ordenan solos:
cada uno lleva `fecha` con año y mes en `src/datos/taller.js`. El aviso del programa de verano, en En vivo y en el
inicio, deja de mostrarse después del `hasta` de `src/datos/clases.js`.

## Botonera de diseño

Abajo a la derecha está el botón «Diseño», para probar combinaciones con Flavio antes de elegir una. Lo elegido
queda guardado en ese navegador (`localStorage`, clave `flavio-romero-diseno`), y un script chico en `index.html`
lo aplica antes de pintar, así no parpadea al recargar. Cada opción es un atributo de `<html>` (`data-letras`,
`data-colores`, `data-portada`) y su CSS está al final de `styles.css`. Las opciones están en `src/datos/diseno.js`.

| Grupo | Opciones (la primera es la base) |
| --- | --- |
| Letras | Garamond · Bodoni (Bodoni Moda, el contraste alto de las tapas de jazz de los sesenta) · Geométrica (Jost, de palo seco, sin itálica) |
| Colores | Noche (el azul de «Paisajes») · Umbral (el verde agua de la tapa de su primer disco) · Madera (la sombra de «Ad Cordis») · Papel (clara, como el cartón de un sobre de vinilo) |
| Portada | Lateral (la tapa entera, con el nombre sobre la estela) · Tapa (la foto cuadrada al lado del nombre, como un sobre de disco) · Completa (la foto de punta a punta) · Cuerdas (sin foto: las cuerdas, grandes, son la imagen) |

Con Umbral y Madera la foto de la portada se tiñe para no chocar con el fondo. Con Papel la cabecera va siempre
sólida, porque el menú claro no se leería sobre la foto.

**Para dejar fija una combinación**: pasar sus reglas al CSS base y poner `botoneraVisible` en `false` en
`src/datos/diseno.js`. Sin botonera se borra lo que haya quedado guardado de las pruebas. Si al final no se usan
Bodoni o Jost, sacar sus paquetes de `package.json` y sus `import` de `main.jsx`.

## Paleta y tipografías

Paleta base (Noche):

| Variable | Color | Uso |
| --- | --- | --- |
| `--tinta` | `#122432` | fondo; medido en la tapa de «Paisajes» |
| `--tinta-honda` | `#0b1620` | secciones alternas, menú del celular |
| `--plata` / `--papel` | `#c8d3da` / `#eef2f4` | texto |
| `--niebla` | `#8fa3b0` | texto secundario |
| `--madera` / `--madera-luz` | `#a24c18` / `#dc8a4e` | Taller y acentos (quién toca en cada fecha, el Premio Gardel, el programa de verano); medido en «Liviandad» |
| `--madera-sombra` / `--crema` | `#3a1403` / `#fff4e6` | sombra y texto del Taller |

Las paletas de la botonera cambian solo los colores de base. Las líneas, el velo de la cabecera y las sombras
salen de esos colores con `color-mix`, así que se acomodan solas.

- **EB Garamond Variable**: el nombre en mayúsculas espaciadas, títulos en itálica, textos, el día de cada fecha.
- **Hanken Grotesk Variable**: etiquetas chicas en mayúscula, botones, filtros, datos.
- **Bodoni Moda Variable** y **Jost Variable**: solo para la botonera. El navegador las baja recién si se eligen.

## Qué se probó y se descartó

- **La efe dibujada a mano** (el primer logo) y **la tabla de madera con la efe calada** en el Taller: no se
  entendían. La efe nueva es el calco de un grabado de 1885.
- **La efe sin travesaño**: con las muescas chicas del grabado se leía como el signo de integral («∫»). Se
  agrandaron hasta cruzar el trazo, en una forma aparte (`TRAVESANO` en `Efe.jsx` y el segundo trazo del favicon).
- **Otras efes libres**: la de FreeSVG no se pudo bajar, y la de «F-Loch Stradivari Medici.png» (Wikimedia
  Commons) es CC BY-SA, que pide crédito y la misma licencia en lo que se haga con ella. Para un logo convenía una
  de dominio público.
- **Una home mínima** (solo el último disco y un video): quedaba corta, y el video, de todo el ancho, no dejaba
  ver su texto. Ahora el video va con el texto al lado y cada tema tiene un bloque corto con link a su página.
- **La letra pintada de «Ideario» (2013)**: es de otra etapa y no conversa con las tapas nuevas. Se dejó la tapa
  tal cual en Discos.
- **Sonido en las cuerdas**: un sitio de músico que suena solo molesta. Las cuerdas son solo visuales.
- **La mano con la rosa de «Liviandad»** como foto grande del Taller: es la tapa de un disco y ahí parecía un
  trabajo del taller. Quedó en `material/sin-usar/` de la compu donde se hizo la primera versión, con la madera.
- **El contrabajo de Cristofori del Met** en el Taller: era de tres cuerdas y de museo, no un trabajo del atelier.
  Se cambió por fotos del Instagram del atelier. Está en `material/sin-usar/contrabajo-met.webp` (CC0, The Met).
- **«Con qué toca» en el Taller**: no tenía que ver con el taller. Pasó a la bio, por ahora con texto.
- **El botón a YouTube** en Videos: ahora los videos se ven en el sitio, con filtros y «Ver más».
- **Solo la lista de lugares por año** en En vivo: eran fechas viejas. Quedó abajo, en «Antes».
- **Una foto de un contrabajo húngaro vendido** (`material/sin-usar/hungaro-vendido.webp`): puede ser el mismo
  instrumento de la restauración, y no se usa hasta confirmarlo.
- **Cuadros propios para algunos videos**: el de «Contextura física» salía torcido y blando, los de «Ad Cordis»
  son la tapa y en los de «Puna» no aparece Flavio. Quedaron las miniaturas de YouTube.
- **El mail de PR Estudio** que trae el afiche del programa de verano: Sergio prefirió no publicarlo. Las
  consultas van por Instagram.
- **Los textos** se reescribieron con datos concretos y frases que diría una persona. Se fueron las fórmulas del
  tipo «Grabó cuatro discos con música propia y tocó en…» y la bajada de la portada.

## De dónde salen las imágenes

Salvo la efe, que es de dominio público, ninguna es propia.
**Falta permiso y crédito de los fotógrafos y diseñadores de las tapas y de las fotos**: casi ninguna fuente los
nombra.

| Archivo | Origen |
| --- | --- |
| `portada.webp`, `portada-grande.webp`, `portada-movil.webp` | tapa de «Paisajes de un venidero retorno» (Club del Disco, 2021), del original de 4600 px de iTunes (`material/originales/`) |
| `compartir.jpg` | la misma tapa, de la versión anterior |
| `lienzo-voluta.webp` | tapa del simple «Lienzo» (2021) |
| `retrato.webp` | foto de perfil de su canal de YouTube |
| `fotos/thelonious-2021.webp` | cuadro de «Mi Buenos Aires querido» (YouTube, Thelonious Club, 2021). Filmación de Hernán Gnesutta |
| `fotos/ensamble-2015.webp` | cuadro de «Lunes» (YouTube, Flavio Romero & Ensamble, 2015) |
| `fotos/estudio-lito-vitale.webp` | cuadro de «Mi Buenos Aires querido» del Hernán Jacinto Trío, en el estudio de Lito Vitale (YouTube, 2024) |
| `fotos/afiche-2026.webp` | recorte del afiche del Thelonious Club (septiembre de 2026), sin crédito |
| `fotos/con-pablo-passini-2026.webp` | foto del posteo de Pablo Passini sobre el programa de verano (diciembre de 2026) |
| `taller/*.webp` | posteos de 2026 del Instagram del atelier, @atelierdecontrabajos |
| `favicon.svg` y `src/componentes/Efe.jsx` | la efe de la figura 153 de *Violin-making, as it was and is*, de Edward Heron-Allen (1885), dominio público (Wikimedia Commons, Internet Archive Book Images). Calcada con potrace y espejada para que se lea como una «f»; el travesaño se dibujó aparte |
| `discos/*.webp` | tapas de los discos, bajadas de Deezer, Spotify, Club del Disco y Bandcamp |
| `videos/*.webp` | miniaturas y cuadros de sus videos, de `i.ytimg.com` |

Los originales están en `material/originales/` (la tapa grande) y `material/instagram/` (el afiche y los
posteos). Las miniaturas y los cuadros de YouTube, en `material/youtube/`. Las imágenes grandes del Met y de
Heron-Allen, con los scripts de los recortes, quedaron en `material/fuentes/` de la compu de la primera versión.
Nada de `material/` se sube.

Datos: bio de Real Book Argentina, su Instagram (@flavio_a_romero) y el del atelier, Spotify y Deezer (temas y
duraciones), descripciones de sus videos de YouTube (músicos, grabación, lugares), Club del Disco (Ad Cordis),
Ponte Producciones (Premio Gardel y gira de julio de 2026), Ruta 66 (22/7/2026), la agenda de Música BA, posteos
de Bluzz Bar y de Pablo Passini, el afiche del Thelonious Club, Río Negro (28/8/2019), La Nación y Unidiversidad
(3/2/2021).
Su web anterior, flavioromero.com.ar, ya no existe.

## Qué falta del cliente (PROVISORIO en `src/datos/`)

- **Elegir el diseño** en la botonera (letras, colores y portada) y después apagarla.
- **Fechas**: las más recientes que falten (Sergio ofreció pasar las últimas 5 o 10), y confirmar el día de
  Bluzz Bar (miércoles 16 de diciembre, deducido de un posteo). Faltan los instrumentos de Dante Picca, Joaquín
  Lombardo y Juan Cava en la fecha del Thelonious.
- **Contacto**: un mail o teléfono de Flavio. Hoy todo va por Instagram.
- **Equipo**: confirmar Massa Guitars, Gallien-Krueger y Cool Sound (Magma está vigente), y conseguir los logos.
- **Taller**: si la foto del húngaro vendido es el mismo instrumento que el restaurado, y si se quiere mostrar qué
  está a la venta.
- **«Ideario»**: confirmar el autor de «Eulogia» (figura Guillermo Capocci).
- **«Gardel»** (2024): el link de Spotify salió de una búsqueda; abrirlo y confirmar.
- **Fotos propias** en buena resolución, con crédito del fotógrafo, para no depender de cuadros de video.
