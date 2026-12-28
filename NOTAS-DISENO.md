# Flavio Romero · notas de diseño

Sitio de Flavio Romero, contrabajista, bajista y compositor de jazz de Avellaneda. Tiene varias páginas,
con direcciones `#/`.

## Cómo verlo

```
npm install
npm run dev -- --port 5310 --strictPort     → http://localhost:5310
npm run build
npm run preview -- --port 4310 --strictPort → http://localhost:4310/FlavioRomero/
```

Desde `webs/` están en `.claude/launch.json` como «flavio-romero» (5310) y «flavio-romero-publicado» (4310).
Se publica solo en `sergiomartellotti.github.io/FlavioRomero/` con cada push a `main`
(la primera vez: Settings > Pages > Source: «GitHub Actions»).

## De dónde sale la estética

De sus tapas, que cuentan dos climas:

- **La noche azul** de «Paisajes de un venidero retorno» y del simple «Lienzo» (2021): fotos movidas en duotono
  azul tinta, mayúsculas romanas muy espaciadas y una línea fina en itálica. Es el lenguaje del jazz moderno de
  sello europeo (silencio, aire, una sola foto fuerte). Es el fondo de casi todo el sitio.
- **La madera al sol** de «Ad Cordis» y «Liviandad» (2024): madera naranja con una sombra dura en diagonal.
  Se usa en una sola página, el Taller, que es «la página de día».

Motivos propios del sitio:

- **La estela**: rayas finas que se desvanecen, como el movimiento de las fotos. Acompaña a cada título.
- **La efe**: el oído en forma de efe del contrabajo. Es el favicon y la marca de la cabecera y del pie.
- **Las cuatro cuerdas** (Mi, La, Re, Sol) en la portada. Se mecen todo el tiempo, apenas, cada una a su ritmo,
  y vibran y se apagan al pasar el puntero o al tocarlas en el celular. Fuera de la pantalla la animación se
  frena, y con «reducir movimiento» quedan quietas.

## Páginas

| Dirección | Qué tiene |
| --- | --- |
| `#/` | Portada, el último disco, un video y una franja de contacto. Nada más: el resto está en su página |
| `#/bio` | Bio, ficha de datos y link a sus partituras en Real Book Argentina |
| `#/discos` | Discos propios, cada uno con su ficha de temas y músicos. Abajo, «Con otros músicos» (`#/discos/colaboraciones`) |
| `#/videos` | Videos. YouTube carga recién al tocar, desde youtube-nocookie.com |
| `#/en-vivo` | Dónde tocó, por año, y el aviso de que las fechas nuevas salen en su Instagram |
| `#/taller` | Luthería, el equipo con que toca y un video |
| `#/contacto` | Contacto y clases |

Cualquier otra dirección muestra «Esta página no existe». Las rutas salen de `src/ruta.js` (`useRuta`, `enlace`)
y las páginas están en `src/paginas/`. Al cambiar de página cambia el título, se vuelve arriba (o al ancla) y el
foco pasa al contenido. Al cargar la página el foco no se mueve, salvo que la dirección traiga un ancla.

## Botonera de diseño

Abajo a la derecha está el botón «Diseño», para probar combinaciones con Flavio antes de elegir una. Lo elegido
queda guardado en ese navegador (`localStorage`, clave `flavio-romero-diseno`), y un script chico en `index.html`
lo aplica antes de pintar, así no parpadea al recargar. Cada opción es un atributo de `<html>` (`data-letras`,
`data-colores`, `data-portada`) y su CSS está al final de `styles.css`. Las opciones están en `src/datos/diseno.js`.

| Grupo | Opciones (la primera es la base) |
| --- | --- |
| Letras | Garamond · Bodoni (Bodoni Moda, el contraste alto de las tapas de jazz de los sesenta) · Geométrica (Jost, de palo seco, sin itálica) |
| Colores | Noche (el azul de «Paisajes») · Umbral (el verde agua de la tapa de su primer disco) · Madera (la sombra de «Ad Cordis») · Papel (clara, como el cartón de un sobre de vinilo) |
| Portada | Lateral · Tapa (la foto cuadrada al lado del nombre, como un sobre de disco) · Completa (la foto de punta a punta) · Cuerdas (sin foto: las cuerdas, grandes, son la imagen) |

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
| `--madera` / `--madera-luz` | `#a24c18` / `#dc8a4e` | Taller y acentos; medido en «Liviandad» |
| `--madera-sombra` / `--crema` | `#3a1403` / `#fff4e6` | sombra y texto del Taller |

Las paletas de la botonera cambian solo los colores de base. Las líneas, el velo de la cabecera y las sombras
salen de esos colores con `color-mix`, así que se acomodan solas.

- **EB Garamond Variable**: el nombre en mayúsculas espaciadas, títulos en itálica, textos.
- **Hanken Grotesk Variable**: etiquetas chicas en mayúscula, botones, datos.
- **Bodoni Moda Variable** y **Jost Variable**: solo para la botonera. El navegador las baja recién si se eligen.

## Qué se probó y se descartó

- **La efe dibujada a mano** (el primer logo) y **la tabla de madera con la efe calada** en el Taller: no se
  entendían. La efe nueva es el calco de un grabado de 1885 y la madera se cambió por la foto de un contrabajo.
- **Otras efes libres**: la de FreeSVG no se pudo bajar, y la de «F-Loch Stradivari Medici.png» (Wikimedia
  Commons) es CC BY-SA, que pide crédito y la misma licencia en lo que se haga con ella. Para un logo convenía una
  de dominio público.
- **Una home con todo**: pesaba demasiado. Quedó lo último (disco y video) y cada tema tiene su página.
- **La letra pintada de «Ideario» (2013)**: es de otra etapa y no conversa con las tapas nuevas. Se dejó la tapa
  tal cual en Discos.
- **Sonido en las cuerdas**: un sitio de músico que suena solo molesta. Las cuerdas son solo visuales.
- **La mano con la rosa de «Liviandad»** como foto grande del Taller: es la tapa de un disco y ahí parecía un
  trabajo del taller. Está en `material/sin-usar/`, con la madera de la versión anterior.
- **Agenda de fechas**: no hay fechas próximas publicadas; se manda a su Instagram.
- **«Romero Luthier»** (YouTube, Instagram y Facebook como @romeroluthier): aparece al buscar, pero son reseñas de
  guitarras y pedales y nada indica que sea de Flavio. No se enlaza.
- En la portada, el texto quedaba sobre la parte clara de la foto movida: se corrió la foto y el fundido empieza
  más adentro. En la portada «Completa» del celular la cara quedaba detrás del nombre: ahí la foto sube.
- **Los textos** se reescribieron con datos concretos y frases que diría una persona. Se fueron las fórmulas del
  tipo «Grabó cuatro discos con música propia y tocó en…» y la bajada de la portada.

## De dónde salen las imágenes

Salvo la efe y el contrabajo del Taller, que son de dominio público, ninguna es propia.
**Falta permiso y crédito de los fotógrafos y diseñadores de las tapas**: no figuran en las fuentes.

| Archivo | Origen |
| --- | --- |
| `portada.webp`, `portada-movil.webp`, `compartir.jpg` | tapa de «Paisajes de un venidero retorno» (Club del Disco, 2021) |
| `lienzo-voluta.webp` | tapa del simple «Lienzo» (2021) |
| `retrato.webp` | foto de perfil de su canal de YouTube |
| `taller/contrabajo.webp` | contrabajo de Bartolomeo Cristofori (Italia, siglo XVIII), de The Met: «Double Bass», foto DP217153, Open Access, CC0, bajada de Wikimedia Commons. Recortada en la efe, el puente y el cordal, y sin el fondo gris del estudio |
| `favicon.svg` y `src/componentes/Efe.jsx` | la efe de la figura 153 de *Violin-making, as it was and is*, de Edward Heron-Allen (1885), dominio público (Wikimedia Commons, Internet Archive Book Images). Calcada con potrace y espejada para que se lea como una «f» |
| `discos/*.webp` | tapas de los discos, bajadas de Deezer, Spotify, Club del Disco y Bandcamp |
| `videos/*.webp` | cuadros de sus videos, de `i.ytimg.com` |

Los originales están en `material/originales/`. Las imágenes grandes del Met y de Heron-Allen, con los scripts
que hacen los recortes, están en `material/fuentes/`. Nada de `material/` se sube.

Datos: bio de Real Book Argentina, Spotify y Deezer (temas y duraciones), descripciones de sus videos de YouTube
(músicos, grabación, lugares), Río Negro (28/8/2019), La Nación y Unidiversidad (3/2/2021).
Su web anterior, flavioromero.com.ar, ya no existe. Instagram no se pudo abrir desde acá.

## Qué falta del cliente (PROVISORIO en `src/datos/`)

- **Elegir el diseño** en la botonera (letras, colores y portada) y después apagarla.
- **Taller**: usuario de la cuenta de luthería y restauraciones, qué trabajos hace y fotos de trabajos.
  Hoy el botón lleva a su Instagram personal, y la foto es un contrabajo del Met, no un trabajo suyo.
- **Contacto**: un mail o teléfono. Hoy todo va por Instagram.
- **«Ad Cordis»**: músicos del trío y del cuarteto, y datos de grabación.
- **«Ideario»**: confirmar el autor de «Eulogia» (figura Guillermo Capocci).
- **Clases**: confirmar en qué escuela de Avellaneda enseña.
- **Equipo** (Massa Guitars, Magma Strings, Gallien-Krueger, Cool Sound): confirmar que sigue vigente.
- **«Gardel»** (2024): el link de Spotify salió de una búsqueda; abrirlo y confirmar.
- **Fotos propias** en buena resolución, con crédito del fotógrafo, para no depender de las tapas.
- Fechas próximas, si quiere tener agenda.
