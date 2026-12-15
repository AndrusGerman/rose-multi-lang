# Rosa Eterna

Explora [Rosa Eterna](https://rose.andrusdiaz.dev) en un navegador con WebGL 2. La flor se forma con 22.186 frases en 180 idiomas. Para usarla sin conexión, descarga la [versión portátil](https://rose.andrusdiaz.dev/Rosa-Eterna.html) y abre el archivo guardado.

## Dedicar una rosa

1. Pulsa el **lápiz** de la esquina superior derecha y escribe un nombre o deja el campo vacío.
2. Elige **Te amo**, **Te adoro** o **Ambos**.
3. **Crear mi rosa** actualiza la vista. **Descargar rosa interactiva** prepara una copia HTML con el nombre y la opción del formulario. Puedes compartir ese archivo. Quien lo recibe podrá leer el nombre y editarlo.

La vista general se abre con «Te amo» sin coma ni nombre y combina ambos mensajes en los pétalos. Las copias descargadas conservan el nombre y el modo que elegiste al crearlas.

El navegador procesa el nombre en tu dispositivo. Revisa la dedicatoria antes de compartir el archivo.

## Explorar

- Arrastra con el botón izquierdo o un dedo para girar. Usa la rueda encima de un pétalo o separa dos dedos para leer las frases.
- Desplázate con el botón derecho o dos dedos. Haz doble clic o usa el botón de encuadre para restaurar la vista. Pulsa **R** para reiniciar tanto la vista como la animación.
- Puedes girar desde el primer instante, mover el deslizador, repetir la floración, activar el giro automático y ocultar la interfaz. Con movimiento reducido la rosa aparece abierta y puedes reproducir la animación manualmente.
- Pulsa el recuento de idiomas para buscar frases. Con el foco en la escena, usa las flechas para girar, + y − para el zoom, Inicio para volver y la barra espaciadora para pausar o continuar.

## Desarrollo

Con Node.js 22.18 o superior y npm, ejecuta `npm ci` y `npm run dev`. El servidor de desarrollo genera antes la versión portátil. Si cambias el código, ejecuta `npm run build` para actualizar la copia descargable en `dist/`. Usa `npm run preview` para revisar la compilación.

`npm test` comprueba geometría y catálogo. Después de compilar, `npm run test:browser` prueba el HTML sin red con Playwright. En Windows usa Microsoft Edge. Las capturas se guardan en `.check/`.

La especificación de Spec Kit está en [specs/001-rosa-multilingue](specs/001-rosa-multilingue/spec.md). La flor se calcula en [flower.ts](src/flower.ts) y cada una de las 22.186 instancias utiliza una frase de [languages.ts](src/languages.ts). Las frases se repiten y el modo combinado alterna 240 entradas en 180 idiomas. Los 60 mensajes de adoración incluyen equivalentes afectivos. Algunas fórmulas varían con el género, el registro y la región. La cobertura de caracteres depende de las fuentes de cada dispositivo.

## Publicación

Ejecuta `npm run preparar:kaido` y revisa los cambios antes de confirmar el código y la copia portátil generada en `k8s/kaido/site/`. Flux sincroniza esa carpeta de despliegue desde `main`. Nginx sirve la misma rosa sin personalizar en la portada y en la descarga. El contenedor reserva 64 MiB de RAM y 25m de CPU, con límites de 192 MiB y 250m.

## Referencias

Para consultar variantes lingüísticas puedes visitar [Omniglot](https://www.omniglot.com/language/phrases/iloveyou.htm), [uTalk](https://utalk.com/en/news/how-to-say-i-love-you-in-99-languages-infographic), [Rosetta Stone](https://blog.rosettastone.com/love-in-different-languages/), [Terraverba](https://terraverba.org/words/iloveyou/) y [Freelang](https://www.freelang.net/expressions/iloveyou.php).
