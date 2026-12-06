# Más o Menos · More or Less

Juego diario de cultura general con **cifras reales del mundo**: arriba ves un dato que ya conoces y tienes que adivinar si el de abajo es **más o menos**. Web, Android e iPhone, en **español, inglés, francés, portugués, italiano y alemán**.

- **Reto del día:** 10 duelos de dificultad creciente, iguales para todo el mundo. Se comparte con cuadritos 🟩🟥.
- **Modo infinito:** encadena aciertos hasta fallar, por tema o todo mezclado, con récords.
- **11 temas:** países (población, superficie, densidad, esperanza de vida, PIB por habitante), ciudades, montañas, ríos, rascacielos, lagos e islas.
- **Sin servidor, sin anuncios y sin recoger datos.** Funciona sin conexión. Coste: 0 €.

Web: https://danieltolosalopez-ops.github.io/MasOMenos/

## Puesta en marcha

No hay que configurar nada: cada cambio en `main` publica la web (workflow **Probar y publicar la web**, que copia `public/` a la rama `gh-pages`) y compila las apps de Android e iPhone. En *Settings → Pages* debe quedar «Implementar desde una rama» → `gh-pages` / `(root)` (se pone solo la primera vez); no lo cambies a «GitHub Actions».

## De dónde salen las cifras

`scripts/datos.mjs` las descarga de fuentes abiertas y genera `public/datos/items.json` (cifras y nombres en 6 idiomas) y `public/datos/diario.json` (los retos de los próximos 400 días). Lo hace GitHub solo (workflow **Generar los datos**) el día 1 de cada mes, o a mano desde la pestaña *Actions*:

- **Banco Mundial** (CC BY 4.0): países de más de un millón de habitantes.
- **Wikidata** (CC0): las ciudades, montañas, ríos, edificios, lagos e islas más conocidos (los que tienen artículo en más Wikipedias), con su nombre en cada idioma.

Si una fuente falla, se conservan las cifras del mes anterior. Si alguna cifra de Wikidata está mal o un elemento es demasiado desconocido, se añade su código (por ejemplo `"Q12345"`, o `"XX"` para un país; `"pais_area:XX"` quita solo ese dato del país, aquí su superficie) a `scripts/excluir.json` y se vuelve a lanzar **Generar los datos**. Los retos ya jugados y los de las próximas dos semanas nunca cambian.

## Idiomas

Textos en `public/i18n.js`. El juego usa el idioma del móvil (inglés si no es ninguno de los seis) y se cambia en *Ajustes*. Para añadir uno, copia el bloque `en`, tradúcelo y añade el idioma a `IDIOMAS` y a `IDIOMAS` de `scripts/datos.mjs` (nombres de Wikidata).

## App de Android (sin Android Studio)

Cada vez que se sube un cambio a `main`, GitHub compila la app solo (workflow **App Android**, pestaña *Actions*). Cuando termina (unos 8-10 minutos), en la pestaña **Releases** del repositorio aparece **«App Android (última versión)»** con:

- `MasOMenos-prueba.apk` (o `MasOMenos.apk` si hay firma): ábrelo desde el móvil para instalar la app y probarla. Android te pedirá permitir «instalar apps de origen desconocido» solo esa vez.
- `MasOMenos-google-play.aab`: el archivo que se sube a Google Play (solo aparece cuando la firma está configurada).

La app usa **Capacitor 8**, que apunta a **Android 16 (API 36)**: lo que Google Play exige desde el 31 de agosto de 2026 para apps nuevas.

### Firma (necesaria para Google Play)

La firma va en los *secrets* del repositorio (*Settings → Secrets and variables → Actions → New repository secret*). Si aún no están, créalos con los datos de `firma-android-LEEME.txt` (el primero es todo el texto de `firma-base64.txt`) y vuelve a lanzar «App Android» desde la pestaña Actions:

| Secret | Qué es |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | el archivo de firma (`.jks`) en base64 |
| `ANDROID_KEYSTORE_PASSWORD` | contraseña del archivo |
| `ANDROID_KEY_ALIAS` | nombre de la clave |
| `ANDROID_KEY_PASSWORD` | contraseña de la clave |

**Guarda una copia del archivo `.jks` y de sus contraseñas fuera de GitHub** (por ejemplo, en tu gestor de contraseñas). Es tu «clave de subida» a Google Play: si la pierdes, hay que pedir a Google que la cambie.

Para crear una firma nueva: `keytool -genkeypair -v -keystore firma.jks -alias subida -keyalg RSA -keysize 2048 -validity 10000` y `base64 -w0 firma.jks` para el primer secret.

### Publicar en Google Play

1. Cuenta de desarrollador de Google Play (25 $, una sola vez; sirve para todas tus apps).
2. *Crear aplicación* → nombre, idioma español, gratuita.
3. **Prueba cerrada** con al menos **12 testers durante 14 días seguidos** (obligatorio en cuentas personales nuevas). Puedes usar el mismo grupo de testers para todas tus apps.
4. Sube el `.aab` de *Releases*. Activa *Firma de apps de Google Play* (Google guarda la clave final; la tuya es solo la de subida).
5. Ficha de la tienda: icono `store/play-icon-512.png`, imagen destacada `store/play-destacada-1024x500.png`, 2-8 capturas hechas con el móvil, y la política de privacidad: `https://danieltolosalopez-ops.github.io/MasOMenos/privacy.html`.
6. Formularios: *Seguridad de los datos* → «No se recoge ni se comparte ningún dato»; *Anuncios* → no; *Clasificación de contenido* → cuestionario (apta para todos).

---

## App de iPhone (App Store) sin Mac

El workflow **App iPhone** compila la app en un Mac de GitHub (macOS 26 con Xcode 26, lo que exige App Store desde abril de 2026):

- **Sin configurar nada:** en cada cambio comprueba que la app de iPhone compila.
- **Con tu cuenta de Apple configurada:** la firma y la sube a App Store Connect. Aparece en **TestFlight** y desde ahí la envías a revisión.

La app es solo para iPhone y en vertical, así que App Store no pide capturas de iPad.

### Lo que hay que hacer una vez (vale para todas tus apps)

1. Darte de alta en el **Apple Developer Program** (99 $/año) en developer.apple.com.
2. **App Store Connect → Usuarios y acceso → Integraciones → App Store Connect API → Generar clave**, con acceso **Admin** (lo necesita Xcode para crear los certificados él solo). Descarga el archivo `.p8` (solo se puede descargar una vez) y apunta el **Key ID** y el **Issuer ID**.
3. Tu **Team ID**: developer.apple.com → Account → Membership details.
4. En este repositorio, *Settings → Secrets and variables → Actions*:

| Secret | Qué es |
|---|---|
| `APPLE_TEAM_ID` | el Team ID |
| `ASC_KEY_ID` | el Key ID de la clave |
| `ASC_ISSUER_ID` | el Issuer ID |
| `ASC_KEY_P8` | el contenido completo del archivo `.p8` (desde `-----BEGIN PRIVATE KEY-----` hasta el final) |

5. **App Store Connect → Apps → «+» → Nueva app**: iOS, nombre, idioma español, Bundle ID `io.github.danieltolosalopezops.masomenos` y un SKU cualquiera (por ejemplo, `masomenos-ios`). Si el Bundle ID aún no aparece, lanza una vez el workflow *App iPhone*: Xcode lo registra solo.
6. *Actions → App iPhone → Run workflow*. En unos 15-20 minutos la versión aparece en TestFlight. Rellena la ficha con los textos de `store/FICHA.md`, añade las capturas de `store/capturas/iphone-6.9/` y `store/capturas/iphone-6.3/` y envía a revisión.

## Ficha de las tiendas

Textos en 6 idiomas, categoría, clasificación y formularios de privacidad en [`store/FICHA.md`](store/FICHA.md). Las capturas se hacen solas (workflow **Capturas de las tiendas**) en español (`store/capturas/`) y en inglés (`store/en/capturas/`).

## Pruebas

```
node --test test/*.test.mjs                                   # lógica, textos de los 6 idiomas y datos publicados
node test/probar.mjs public test/visual.pasos.mjs /tmp/v      # partida completa en un móvil simulado (necesita Chrome)
NATIVO=1 node test/probar.mjs public test/nativo.pasos.mjs /tmp/n   # comportamiento de la app nativa
```

## Mantenimiento

Una tarea automática revisa el juego dos veces al día y anota lo que arregla en [`MANTENIMIENTO.md`](MANTENIMIENTO.md).
