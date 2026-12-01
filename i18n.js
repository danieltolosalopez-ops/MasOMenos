// i18n.js — textos de «Más o Menos». Para añadir un idioma: copia el bloque `en`, tradúcelo y añádelo a IDIOMAS.
// Los nombres de los países salen del propio navegador (Intl.DisplayNames); los de ciudades, montañas… de Wikidata.

export const IDIOMAS = { es: 'Español', en: 'English', fr: 'Français', pt: 'Português', it: 'Italiano', de: 'Deutsch' };
const LOCALES = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', pt: 'pt-PT', it: 'it-IT', de: 'de-DE' };

const T = {
  es: {
    marca: 'Más o Menos', lema: 'El mundo en cifras', titulo: 'Más o Menos · El mundo en cifras',
    retoDia: 'Reto del día', retoN: 'Reto n.º {n}', jugar: 'Jugar', verResultado: 'Ver resultado', jugado: 'Hecho: {n}/10',
    infinito: 'Modo infinito', infinitoTxt: 'Encadena aciertos hasta que falles.', elige: 'Elige tema', mezcla: 'Todo mezclado', record: 'Récord: {n}',
    mas: 'Más', menos: 'Menos', masOMenos: '¿más o menos?', ronda: 'Duelo {i} de {n}', racha: 'Racha: {n}',
    bien: '¡Correcto!', mal: 'No…', siguiente: 'Siguiente', verFinal: 'Ver resultado',
    resultado: 'Tu resultado', puntos: '{n} de {total}', compartir: 'Compartir', copiado: 'Copiado: pégalo en WhatsApp',
    proximo: 'Siguiente reto en {t}', otraVez: 'Otra vez', menu: 'Menú', nuevoRecord: '¡Nuevo récord!', fallaste: 'Racha final: {n}',
    estadisticas: 'Estadísticas', jugados: 'Jugados', media: 'Media', rachaDias: 'Días seguidos', mejorRacha: 'Mejor racha',
    distribucion: 'Aciertos por reto', records: 'Récords del modo infinito', sinRecords: 'Aún no has jugado al modo infinito.',
    ajustes: 'Ajustes', idioma: 'Idioma', aviso: 'Avísame cada día a las 19:00 cuando haya reto nuevo', cerrar: 'Cerrar',
    ayuda: 'Cómo se juega',
    ayuda1: 'Arriba tienes un dato que ya conoces. Abajo, otro de la misma categoría: ¿tiene más o menos?',
    ayuda2: 'El reto del día son 10 duelos, cada vez más difíciles. Es igual para todo el mundo: compara tu resultado con tus amigos.',
    ayuda3: 'En el modo infinito encadenas duelos hasta que falles. ¿Hasta dónde llegas?',
    aJugar: 'A jugar',
    cargando: 'Preparando las cifras…', sinDatos: 'No se pudieron cargar los datos. Revisa la conexión y vuelve a abrir el juego.',
    fuentes: 'Datos: Banco Mundial (CC BY 4.0) y Wikidata (CC0). Los países son los de más de un millón de habitantes.',
    privacidad: 'Privacidad', avisoTitulo: 'Nuevo reto de Más o Menos', avisoTexto: '10 duelos de cifras te esperan.',
    volver: 'Volver', año: 'dato de {a}',
    cats: {
      pais_pob: ['Población', 'habitantes'], pais_area: ['Superficie', 'km²'], pais_dens: ['Densidad de población', 'hab. por km²'],
      pais_vida: ['Esperanza de vida', 'años'], pais_pib: ['Riqueza por habitante (PIB)', 'por habitante al año'],
      ciudad: ['Habitantes de la ciudad', 'habitantes'], montana: ['Altura de la montaña', 'metros'], rio: ['Longitud del río', 'km'],
      edificio: ['Altura del edificio', 'metros'], lago: ['Superficie del lago', 'km²'], isla: ['Superficie de la isla', 'km²'],
    },
  },
  en: {
    marca: 'More or Less', lema: 'The world in numbers', titulo: 'More or Less · The world in numbers',
    retoDia: 'Daily challenge', retoN: 'Challenge #{n}', jugar: 'Play', verResultado: 'See result', jugado: 'Done: {n}/10',
    infinito: 'Endless mode', infinitoTxt: 'Keep your streak going until you miss.', elige: 'Choose a topic', mezcla: 'Mixed', record: 'Best: {n}',
    mas: 'Higher', menos: 'Lower', masOMenos: 'higher or lower?', ronda: 'Duel {i} of {n}', racha: 'Streak: {n}',
    bien: 'Correct!', mal: 'Nope…', siguiente: 'Next', verFinal: 'See result',
    resultado: 'Your result', puntos: '{n} out of {total}', compartir: 'Share', copiado: 'Copied: paste it into a chat',
    proximo: 'Next challenge in {t}', otraVez: 'Play again', menu: 'Menu', nuevoRecord: 'New record!', fallaste: 'Final streak: {n}',
    estadisticas: 'Statistics', jugados: 'Played', media: 'Average', rachaDias: 'Day streak', mejorRacha: 'Best streak',
    distribucion: 'Correct answers per challenge', records: 'Endless mode records', sinRecords: 'You haven’t played endless mode yet.',
    ajustes: 'Settings', idioma: 'Language', aviso: 'Remind me every day at 7 pm when there’s a new challenge', cerrar: 'Close',
    ayuda: 'How to play',
    ayuda1: 'At the top you see a number you already know. Below, another one from the same category: is it higher or lower?',
    ayuda2: 'The daily challenge is 10 duels that get harder and harder. It’s the same for everyone: compare your score with friends.',
    ayuda3: 'In endless mode you keep going until you miss. How far can you get?',
    aJugar: 'Let’s play',
    cargando: 'Getting the numbers ready…', sinDatos: 'The data couldn’t be loaded. Check your connection and open the game again.',
    fuentes: 'Data: World Bank (CC BY 4.0) and Wikidata (CC0). Countries with more than one million people.',
    privacidad: 'Privacy', avisoTitulo: 'New More or Less challenge', avisoTexto: '10 number duels are waiting for you.',
    volver: 'Back', año: '{a} data',
    cats: {
      pais_pob: ['Population', 'people'], pais_area: ['Area', 'km²'], pais_dens: ['Population density', 'people per km²'],
      pais_vida: ['Life expectancy', 'years'], pais_pib: ['Wealth per person (GDP)', 'per person per year'],
      ciudad: ['City population', 'people'], montana: ['Mountain height', 'metres'], rio: ['River length', 'km'],
      edificio: ['Building height', 'metres'], lago: ['Lake area', 'km²'], isla: ['Island area', 'km²'],
    },
  },
  fr: {
    marca: 'Plus ou Moins', lema: 'Le monde en chiffres', titulo: 'Plus ou Moins · Le monde en chiffres',
    retoDia: 'Défi du jour', retoN: 'Défi n° {n}', jugar: 'Jouer', verResultado: 'Voir le résultat', jugado: 'Fait : {n}/10',
    infinito: 'Mode infini', infinitoTxt: 'Enchaînez les bonnes réponses jusqu’à la première erreur.', elige: 'Choisissez un thème', mezcla: 'Tout mélangé', record: 'Record : {n}',
    mas: 'Plus', menos: 'Moins', masOMenos: 'plus ou moins ?', ronda: 'Duel {i} sur {n}', racha: 'Série : {n}',
    bien: 'Bravo !', mal: 'Raté…', siguiente: 'Suivant', verFinal: 'Voir le résultat',
    resultado: 'Votre résultat', puntos: '{n} sur {total}', compartir: 'Partager', copiado: 'Copié : collez-le dans une discussion',
    proximo: 'Prochain défi dans {t}', otraVez: 'Rejouer', menu: 'Menu', nuevoRecord: 'Nouveau record !', fallaste: 'Série finale : {n}',
    estadisticas: 'Statistiques', jugados: 'Joués', media: 'Moyenne', rachaDias: 'Jours d’affilée', mejorRacha: 'Meilleure série',
    distribucion: 'Bonnes réponses par défi', records: 'Records du mode infini', sinRecords: 'Vous n’avez pas encore joué au mode infini.',
    ajustes: 'Réglages', idioma: 'Langue', aviso: 'Me prévenir chaque jour à 19 h quand un nouveau défi est prêt', cerrar: 'Fermer',
    ayuda: 'Comment jouer',
    ayuda1: 'En haut, un chiffre que vous connaissez déjà. En bas, un autre de la même catégorie : est-il plus grand ou plus petit ?',
    ayuda2: 'Le défi du jour, c’est 10 duels de plus en plus difficiles. Le même pour tout le monde : comparez votre score avec vos amis.',
    ayuda3: 'En mode infini, vous continuez jusqu’à la première erreur. Jusqu’où irez-vous ?',
    aJugar: 'C’est parti',
    cargando: 'Préparation des chiffres…', sinDatos: 'Impossible de charger les données. Vérifiez la connexion et rouvrez le jeu.',
    fuentes: 'Données : Banque mondiale (CC BY 4.0) et Wikidata (CC0). Pays de plus d’un million d’habitants.',
    privacidad: 'Confidentialité', avisoTitulo: 'Nouveau défi Plus ou Moins', avisoTexto: '10 duels de chiffres vous attendent.',
    volver: 'Retour', año: 'donnée de {a}',
    cats: {
      pais_pob: ['Population', 'habitants'], pais_area: ['Superficie', 'km²'], pais_dens: ['Densité de population', 'hab. par km²'],
      pais_vida: ['Espérance de vie', 'ans'], pais_pib: ['Richesse par habitant (PIB)', 'par habitant et par an'],
      ciudad: ['Population de la ville', 'habitants'], montana: ['Altitude de la montagne', 'mètres'], rio: ['Longueur du fleuve', 'km'],
      edificio: ['Hauteur de l’édifice', 'mètres'], lago: ['Superficie du lac', 'km²'], isla: ['Superficie de l’île', 'km²'],
    },
  },
  pt: {
    marca: 'Mais ou Menos', lema: 'O mundo em números', titulo: 'Mais ou Menos · O mundo em números',
    retoDia: 'Desafio do dia', retoN: 'Desafio n.º {n}', jugar: 'Jogar', verResultado: 'Ver resultado', jugado: 'Feito: {n}/10',
    infinito: 'Modo infinito', infinitoTxt: 'Encadeie acertos até falhar.', elige: 'Escolha um tema', mezcla: 'Tudo misturado', record: 'Recorde: {n}',
    mas: 'Mais', menos: 'Menos', masOMenos: 'mais ou menos?', ronda: 'Duelo {i} de {n}', racha: 'Sequência: {n}',
    bien: 'Certo!', mal: 'Errado…', siguiente: 'Seguinte', verFinal: 'Ver resultado',
    resultado: 'O seu resultado', puntos: '{n} de {total}', compartir: 'Partilhar', copiado: 'Copiado: cole numa conversa',
    proximo: 'Próximo desafio em {t}', otraVez: 'Jogar de novo', menu: 'Menu', nuevoRecord: 'Novo recorde!', fallaste: 'Sequência final: {n}',
    estadisticas: 'Estatísticas', jugados: 'Jogados', media: 'Média', rachaDias: 'Dias seguidos', mejorRacha: 'Melhor sequência',
    distribucion: 'Acertos por desafio', records: 'Recordes do modo infinito', sinRecords: 'Ainda não jogou o modo infinito.',
    ajustes: 'Definições', idioma: 'Idioma', aviso: 'Avisar-me todos os dias às 19:00 quando houver desafio novo', cerrar: 'Fechar',
    ayuda: 'Como se joga',
    ayuda1: 'Em cima tem um número que já conhece. Em baixo, outro da mesma categoria: é mais ou menos?',
    ayuda2: 'O desafio do dia são 10 duelos, cada vez mais difíceis. É igual para todos: compare o resultado com os amigos.',
    ayuda3: 'No modo infinito continua até falhar. Até onde consegue chegar?',
    aJugar: 'Vamos jogar',
    cargando: 'A preparar os números…', sinDatos: 'Não foi possível carregar os dados. Verifique a ligação e volte a abrir o jogo.',
    fuentes: 'Dados: Banco Mundial (CC BY 4.0) e Wikidata (CC0). Países com mais de um milhão de habitantes.',
    privacidad: 'Privacidade', avisoTitulo: 'Novo desafio Mais ou Menos', avisoTexto: '10 duelos de números à sua espera.',
    volver: 'Voltar', año: 'dado de {a}',
    cats: {
      pais_pob: ['População', 'habitantes'], pais_area: ['Área', 'km²'], pais_dens: ['Densidade populacional', 'hab. por km²'],
      pais_vida: ['Esperança de vida', 'anos'], pais_pib: ['Riqueza por habitante (PIB)', 'por habitante por ano'],
      ciudad: ['População da cidade', 'habitantes'], montana: ['Altitude da montanha', 'metros'], rio: ['Comprimento do rio', 'km'],
      edificio: ['Altura do edifício', 'metros'], lago: ['Área do lago', 'km²'], isla: ['Área da ilha', 'km²'],
    },
  },
  it: {
    marca: 'Più o Meno', lema: 'Il mondo in cifre', titulo: 'Più o Meno · Il mondo in cifre',
    retoDia: 'Sfida del giorno', retoN: 'Sfida n. {n}', jugar: 'Gioca', verResultado: 'Vedi risultato', jugado: 'Fatto: {n}/10',
    infinito: 'Modalità infinita', infinitoTxt: 'Continua a indovinare finché non sbagli.', elige: 'Scegli un tema', mezcla: 'Tutto misto', record: 'Record: {n}',
    mas: 'Di più', menos: 'Di meno', masOMenos: 'di più o di meno?', ronda: 'Duello {i} di {n}', racha: 'Serie: {n}',
    bien: 'Giusto!', mal: 'No…', siguiente: 'Avanti', verFinal: 'Vedi risultato',
    resultado: 'Il tuo risultato', puntos: '{n} su {total}', compartir: 'Condividi', copiado: 'Copiato: incollalo in una chat',
    proximo: 'Prossima sfida tra {t}', otraVez: 'Gioca ancora', menu: 'Menu', nuevoRecord: 'Nuovo record!', fallaste: 'Serie finale: {n}',
    estadisticas: 'Statistiche', jugados: 'Giocate', media: 'Media', rachaDias: 'Giorni di fila', mejorRacha: 'Serie migliore',
    distribucion: 'Risposte giuste per sfida', records: 'Record della modalità infinita', sinRecords: 'Non hai ancora giocato alla modalità infinita.',
    ajustes: 'Impostazioni', idioma: 'Lingua', aviso: 'Avvisami ogni giorno alle 19:00 quando c’è una nuova sfida', cerrar: 'Chiudi',
    ayuda: 'Come si gioca',
    ayuda1: 'In alto c’è un dato che già conosci. In basso, un altro della stessa categoria: è di più o di meno?',
    ayuda2: 'La sfida del giorno è fatta di 10 duelli sempre più difficili. È uguale per tutti: confronta il punteggio con gli amici.',
    ayuda3: 'Nella modalità infinita continui finché non sbagli. Fin dove arrivi?',
    aJugar: 'Giochiamo',
    cargando: 'Preparo le cifre…', sinDatos: 'Impossibile caricare i dati. Controlla la connessione e riapri il gioco.',
    fuentes: 'Dati: Banca Mondiale (CC BY 4.0) e Wikidata (CC0). Paesi con più di un milione di abitanti.',
    privacidad: 'Privacy', avisoTitulo: 'Nuova sfida di Più o Meno', avisoTexto: 'Ti aspettano 10 duelli di cifre.',
    volver: 'Indietro', año: 'dato del {a}',
    cats: {
      pais_pob: ['Popolazione', 'abitanti'], pais_area: ['Superficie', 'km²'], pais_dens: ['Densità di popolazione', 'ab. per km²'],
      pais_vida: ['Aspettativa di vita', 'anni'], pais_pib: ['Ricchezza per abitante (PIL)', 'per abitante all’anno'],
      ciudad: ['Abitanti della città', 'abitanti'], montana: ['Altezza della montagna', 'metri'], rio: ['Lunghezza del fiume', 'km'],
      edificio: ['Altezza dell’edificio', 'metri'], lago: ['Superficie del lago', 'km²'], isla: ['Superficie dell’isola', 'km²'],
    },
  },
  de: {
    marca: 'Mehr oder Weniger', lema: 'Die Welt in Zahlen', titulo: 'Mehr oder Weniger · Die Welt in Zahlen',
    retoDia: 'Tagesrätsel', retoN: 'Rätsel Nr. {n}', jugar: 'Spielen', verResultado: 'Ergebnis ansehen', jugado: 'Erledigt: {n}/10',
    infinito: 'Endlosmodus', infinitoTxt: 'Rate weiter, bis du danebenliegst.', elige: 'Thema wählen', mezcla: 'Alles gemischt', record: 'Rekord: {n}',
    mas: 'Mehr', menos: 'Weniger', masOMenos: 'mehr oder weniger?', ronda: 'Duell {i} von {n}', racha: 'Serie: {n}',
    bien: 'Richtig!', mal: 'Leider nicht…', siguiente: 'Weiter', verFinal: 'Ergebnis ansehen',
    resultado: 'Dein Ergebnis', puntos: '{n} von {total}', compartir: 'Teilen', copiado: 'Kopiert: in einen Chat einfügen',
    proximo: 'Nächstes Rätsel in {t}', otraVez: 'Nochmal', menu: 'Menü', nuevoRecord: 'Neuer Rekord!', fallaste: 'Serie am Ende: {n}',
    estadisticas: 'Statistik', jugados: 'Gespielt', media: 'Schnitt', rachaDias: 'Tage in Folge', mejorRacha: 'Beste Serie',
    distribucion: 'Richtige Antworten pro Rätsel', records: 'Rekorde im Endlosmodus', sinRecords: 'Du hast den Endlosmodus noch nicht gespielt.',
    ajustes: 'Einstellungen', idioma: 'Sprache', aviso: 'Erinnere mich täglich um 19 Uhr an das neue Rätsel', cerrar: 'Schließen',
    ayuda: 'So wird gespielt',
    ayuda1: 'Oben steht eine Zahl, die du schon kennst. Unten eine weitere aus derselben Kategorie: ist sie größer oder kleiner?',
    ayuda2: 'Das Tagesrätsel hat 10 Duelle, die immer schwerer werden. Es ist für alle gleich: Vergleiche dein Ergebnis mit Freunden.',
    ayuda3: 'Im Endlosmodus spielst du weiter, bis du danebenliegst. Wie weit kommst du?',
    aJugar: 'Los geht’s',
    cargando: 'Die Zahlen werden vorbereitet…', sinDatos: 'Die Daten konnten nicht geladen werden. Prüfe die Verbindung und öffne das Spiel erneut.',
    fuentes: 'Daten: Weltbank (CC BY 4.0) und Wikidata (CC0). Länder mit mehr als einer Million Einwohnern.',
    privacidad: 'Datenschutz', avisoTitulo: 'Neues Rätsel bei Mehr oder Weniger', avisoTexto: '10 Zahlenduelle warten auf dich.',
    volver: 'Zurück', año: 'Stand {a}',
    cats: {
      pais_pob: ['Bevölkerung', 'Einwohner'], pais_area: ['Fläche', 'km²'], pais_dens: ['Bevölkerungsdichte', 'Einw. pro km²'],
      pais_vida: ['Lebenserwartung', 'Jahre'], pais_pib: ['Wohlstand pro Kopf (BIP)', 'pro Kopf und Jahr'],
      ciudad: ['Einwohner der Stadt', 'Einwohner'], montana: ['Höhe des Berges', 'Meter'], rio: ['Länge des Flusses', 'km'],
      edificio: ['Höhe des Gebäudes', 'Meter'], lago: ['Fläche des Sees', 'km²'], isla: ['Fläche der Insel', 'km²'],
    },
  },
};

export function detectarIdioma(guardado, navegador = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || []) {
  if (guardado && T[guardado]) return guardado;
  for (const l of navegador) { const b = String(l || '').toLowerCase().split('-')[0]; if (T[b]) return b; }
  return 'en';
}

let idioma = 'es';
export function ponerIdioma(l) { idioma = T[l] ? l : 'en'; nombresPais = null; }
export function idiomaActual() { return idioma; }
export function locale() { return LOCALES[idioma]; }

export function t(clave, vars = {}) {
  const s = T[idioma]?.[clave] ?? T.en[clave] ?? clave;
  return typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : s;
}
export function cat(id) { return T[idioma].cats[id] || T.en.cats[id] || [id, '']; }

let nombresPais = null;
export function nombrePais(iso) {
  try { nombresPais ||= new Intl.DisplayNames([locale()], { type: 'region' }); return nombresPais.of(iso) || iso; } catch { return iso; }
}
/** Nombre de una cosa de Wikidata en el idioma actual (si falta, inglés, español o el primero que haya). */
export function nombreCosa(nombres) {
  const n = nombres?.[idioma] || nombres?.en || nombres?.es || Object.values(nombres || {})[0] || '?';
  return n.charAt(0).toLocaleUpperCase(locale()) + n.slice(1); // Wikidata escribe «lago Hurón», «río Paraná»…
}

export function traducirPagina(raiz = document) {
  document.documentElement.lang = idioma;
  document.title = t('titulo');
  for (const el of raiz.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of raiz.querySelectorAll('[data-t-attr]')) {
    for (const par of el.dataset.tAttr.split(',')) { const [a, k] = par.split(':'); el.setAttribute(a.trim(), t(k.trim())); }
  }
}

export const _textos = T;
