// Recognition only: these dictionaries never create or change calendar events.
export const languages = ['en','ru','fr','de','lb','uk','pt','it','es'];
export const normalize = (value: unknown) => String(value ?? '').normalize('NFD')
  .replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[’']/g, ' ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const entry = (key: string, icon: string, color: string, names: string, aliases: string[] = []) => ({
  key, icon: 'mdi:' + icon, color, names: names.split('|'), aliases
});

const common = {
  newYear: entry('newYear','firework','#C62828','New Year’s Day|Новый год|Jour de l’an|Neujahr|Neijoerschdag|Новий рік|Ano Novo|Capodanno|Año Nuevo',['New Year','Neujahrstag','Jour de l’an / Nouvel An','Nouvel An','1er janvier']),
  easter: entry('easter','egg-easter','#7B1FA2','Easter Sunday|Пасха|Dimanche de Pâques|Ostersonntag|Ouschtersonndeg|Великдень|Domingo de Páscoa|Pasqua|Domingo de Pascua',['Easter','Pâques','Ostern']),
  easterMonday: entry('easterMonday','egg-easter','#7B1FA2','Easter Monday|Пасхальный понедельник|Lundi de Pâques|Ostermontag|Ouschterméindeg|Великодній понеділок|Segunda-feira de Páscoa|Lunedì dell’Angelo|Lunes de Pascua'),
  goodFriday: entry('goodFriday','cross','#795548','Good Friday|Страстная пятница|Vendredi saint|Karfreitag|Karfreideg|Страсна п’ятниця|Sexta-feira Santa|Venerdì Santo|Viernes Santo'),
  labor: entry('labor','hammer','#D84315','Labour Day|День труда|Fête du Travail|Tag der Arbeit|Dag vun der Aarbecht|День праці|Dia do Trabalhador|Festa dei lavoratori|Día del Trabajo',['Labor Day','May Day','1er mai','Fête du travail','Erster Mai','Праздник Весны и Труда','День весны и труда']),
  ascension: entry('ascension','church','#7B1FA2','Ascension Day|Вознесение|Ascension|Christi Himmelfahrt|Christi Himmelfaart|Вознесіння|Ascensão|Ascensione|Ascensión',['Jeudi de l’Ascension','Ascension of Jesus']),
  pentecost: entry('pentecost','church','#7B1FA2','Whit Sunday|Троица|Dimanche de Pentecôte|Pfingstsonntag|Péngschtsonndeg|Трійця|Domingo de Pentecostes|Pentecoste|Domingo de Pentecostés',['Pentecost','Pentecôte','Pfingsten']),
  pentecostMonday: entry('pentecostMonday','church','#7B1FA2','Whit Monday|Духов день|Lundi de Pentecôte|Pfingstmontag|Péngschtméindeg|День Святого Духа|Segunda-feira de Pentecostes|Lunedì di Pentecoste|Lunes de Pentecostés',['Pentecost Monday']),
  assumption: entry('assumption','church','#7B1FA2','Assumption Day|Успение Богородицы|Assomption|Mariä Himmelfahrt|Léiffrawëschdag|Успіння Богородиці|Assunção de Nossa Senhora|Assunzione di Maria|Asunción de María',['Assumption of Mary','Assomption de Marie']),
  allSaints: entry('allSaints','candle','#795548','All Saints’ Day|День всех святых|Toussaint|Allerheiligen|Allerhellgen|День усіх святих|Dia de Todos os Santos|Ognissanti|Día de Todos los Santos',['La Toussaint','All Saints Day']),
  christmas: entry('christmas','pine-tree','#2E7D32','Christmas Day|Рождество|Noël|1. Weihnachtstag|Chrëschtdag|Різдво|Natal|Natale|Navidad',['Christmas','Weihnachten','Premier jour de Noël','1. Weihnachtsfeiertag','Erster Weihnachtstag','Рождество Христово']),
  boxing: entry('boxing','gift','#2E7D32','Second Day of Christmas|Второй день Рождества|Saint-Étienne|2. Weihnachtstag|Stiefesdag|Другий день Різдва|Segundo dia de Natal|Santo Stefano|San Esteban',['Boxing Day','St Stephen’s Day','Saint Stephen’s Day','Second Christmas Day','2. Weihnachtsfeiertag','Zweiter Weihnachtstag','Deuxième jour de Noël']),
  women: entry('women','flower','#AD1457','International Women’s Day|Международный женский день|Journée internationale des femmes|Internationaler Frauentag|Internationalen Dag vun de Fraen|Міжнародний жіночий день|Dia Internacional da Mulher|Giornata internazionale della donna|Día Internacional de la Mujer',['Women’s Day','8 марта','International Women Day']),
  victory: entry('victory','medal','#C62828','Victory Day|День Победы|Jour de la Victoire|Tag des Sieges|Dag vun der Victoire|День перемоги|Dia da Vitória|Giorno della Vittoria|Día de la Victoria',['День Победы 9 мая','Victory Day (Russia)']),
};
const europe = entry('europe','star-circle','#1565C0','Europe Day|День Европы|Journée de l’Europe|Europatag|Europadag|День Європи|Dia da Europa|Giornata dell’Europa|Día de Europa',['Schuman Day','Fête de l’Europe']);
const lux = entry('luNational','flag','#0288D1','Luxembourg National Day|Национальный праздник Люксембурга|Fête nationale|Luxemburgischer Nationalfeiertag|Nationalfeierdag|Національне свято Люксембургу|Dia Nacional do Luxemburgo|Festa nazionale del Lussemburgo|Fiesta Nacional de Luxemburgo',['National Day','Fête nationale luxembourgeoise','Nationalfeiertag','Grand Duke’s Official Birthday','Anniversaire du Grand-Duc']);
const france = entry('frNational','flag','#1565C0','Bastille Day|Национальный праздник Франции|Fête nationale|Französischer Nationalfeiertag|Franséischen Nationalfeierdag|Національне свято Франції|Dia Nacional da França|Festa nazionale francese|Fiesta Nacional de Francia',['National Day','14 juillet','Fête nationale française','French National Day','Bastille Day (National Day)']);
const armistice = entry('armistice','medal','#546E7A','Armistice Day|День перемирия|Armistice du 11 novembre|Waffenstillstandstag|Waffestëllstandsdag|День перемир’я|Dia do Armistício|Giorno dell’armistizio|Día del Armisticio',['Armistice 1918','11 novembre','Armistice Day 1918','Armistice de 1918']);
const frVictory = entry('frVictory','medal','#1565C0','Victory in Europe Day|День Победы в Европе|Victoire du 8 mai 1945|Tag der Befreiung|Dag vun der Victoire an Europa|День перемоги в Європі|Dia da Vitória na Europa|Giorno della vittoria in Europa|Día de la Victoria en Europa',['Victory Day','VE Day','8 mai','Victoire 1945','Fête de la Victoire','WWII Victory Day']);
const germany = entry('deUnity','flag','#D84315','German Unity Day|День германского единства|Jour de l’Unité allemande|Tag der Deutschen Einheit|Dag vun der däitscher Eenheet|День німецької єдності|Dia da Unidade Alemã|Giorno dell’unità tedesca|Día de la Unidad Alemana',['Day of German Unity','German Reunification Day','Tag der deutschen Einheit']);
const reformation = entry('reformation','church','#7B1FA2','Reformation Day|День Реформации|Fête de la Réformation|Reformationstag|Reformatiounsdag|День Реформації|Dia da Reforma|Giorno della Riforma|Día de la Reforma');
const corpus = entry('corpus','church','#7B1FA2','Corpus Christi|Праздник Тела Христова|Fête-Dieu|Fronleichnam|Fronleichnam|Свято Тіла Христового|Corpo de Deus|Corpus Domini|Corpus Christi');
const epiphany = entry('epiphany','star','#7B1FA2','Epiphany|Богоявление|Épiphanie|Heilige Drei Könige|Dräikinneksdag|Богоявлення|Dia de Reis|Epifania|Día de Reyes',['Three Kings Day','Dreikönigstag']);
const repentance = entry('repentance','church','#795548','Day of Repentance and Prayer|День покаяния и молитвы|Jour de pénitence et de prière|Buß- und Bettag|Bouss- a Gebietsdag|День покаяння і молитви|Dia de Penitência e Oração|Giorno di penitenza e preghiera|Día de Penitencia y Oración');
const defender = entry('defender','shield','#C62828','Defender of the Fatherland Day|День защитника Отечества|Jour du défenseur de la patrie|Tag des Verteidigers des Vaterlandes|Dag vum Verdeedeger vum Vaterland|День захисника Вітчизни|Dia do Defensor da Pátria|Giorno del difensore della patria|Día del Defensor de la Patria',['Defenders of the Fatherland Day','23 февраля']);
const russia = entry('ruNational','flag','#C62828','Russia Day|День России|Jour de la Russie|Tag Russlands|Dag vu Russland|День Росії|Dia da Rússia|Giorno della Russia|Día de Rusia',['Russian National Day','12 июня','День Российской Федерации']);
const unity = entry('ruUnity','account-group','#C62828','National Unity Day|День народного единства|Jour de l’unité nationale|Tag der nationalen Einheit|Dag vun der nationaler Eenheet|День народної єдності|Dia da Unidade Nacional|Giorno dell’unità nazionale|Día de la Unidad Nacional',['Unity Day','4 ноября','National Unity Day (Russia)']);
const newYearHolidays = entry('newYearHolidays','firework','#C62828','New Year Holidays|Новогодние каникулы|Vacances du Nouvel An|Neujahrsferien|Neijoerschvakanz|Новорічні канікули|Feriados de Ano Novo|Vacanze di Capodanno|Vacaciones de Año Nuevo',['New Year Holiday','Новогодние праздники','Новый год (каникулы)']);
const orthodoxChristmas = entry('orthodoxChristmas','church','#2E7D32','Orthodox Christmas Day|Рождество Христово|Noël orthodoxe|Orthodoxes Weihnachten|Orthodoxe Chrëschtdag|Різдво Христове|Natal Ortodoxo|Natale ortodosso|Navidad ortodoxa',['Orthodox Christmas','Christmas Day','Рождество','7 января']);
const waste = [
  entry('hazardous','alert-circle','#B45309','Hazardous waste|Опасные отходы|Déchets dangereux|Sondermüll|Geféierlechen Offall|Небезпечні відходи|Resíduos perigosos|Rifiuti pericolosi|Residuos peligrosos',['SuperDrecksKëscht']),
  entry('tree','pine-tree','#2E7D32','Christmas trees|Новогодние ёлки|Arbres de Noël|Weihnachtsbäume|Chrëschtbeem|Новорічні ялинки|Árvores de Natal|Alberi di Natale|Árboles de Navidad',['Sapins de Noël','Christmas tree']),
  entry('garden','grass','#558B2F','Garden waste|Садовые отходы|Déchets de verdure|Grünschnitt|Gaardenoffall|Садові відходи|Resíduos verdes|Rifiuti verdi|Residuos verdes',['Déchets verts','Green waste']),
  entry('valorlux','recycle','#0277BD','Valorlux|Valorlux|Valorlux|Valorlux|Valorlux|Valorlux|Valorlux|Valorlux|Valorlux'),
  entry('paper','newspaper','#1565C0','Paper and cardboard|Бумага и картон|Papier et carton|Papier und Pappe|Pabeier a Kartong|Папір і картон|Papel e cartão|Carta e cartone|Papel y cartón',['Papier/Carton','Papier','Carton','Paper','Cardboard','Pappe','Karton','Бумага','Картон']),
  entry('glass','bottle-wine','#2E7D32','Glass|Стекло|Verre|Glas|Glas|Скло|Vidro|Vetro|Vidrio'),
  entry('organic','leaf','#795548','Organic waste|Биоотходы|Biodéchets|Bioabfall|Biooffall|Біовідходи|Resíduos orgânicos|Rifiuti organici|Residuos orgánicos',['Déchets organiques','Biomüll']),
  entry('waste','trash-can','#616161','Household waste|Бытовые отходы|Déchets ménagers|Restmüll|Reschtoffall|Побутові відходи|Resíduos domésticos|Rifiuti domestici|Residuos domésticos',['Déchets ménagers en mélange','Ordures ménagères','Residual waste','Hausmüll']),
];
const birthday = entry('birthday','cake-variant','#6A1B9A','Birthday|День рождения|Anniversaire|Geburtstag|Gebuertsdag|День народження|Aniversário|Compleanno|Cumpleaños',['birthdays','дни рождения']);

export const presets: Record<string, ReturnType<typeof entry>[]> = {
  waste_lu: waste,
  holidays_lu: [common.newYear,common.easter,common.easterMonday,common.labor,europe,common.ascension,common.pentecost,common.pentecostMonday,lux,common.assumption,common.allSaints,common.christmas,common.boxing],
  holidays_fr: [common.newYear,common.goodFriday,common.easter,common.easterMonday,common.labor,frVictory,common.ascension,common.pentecost,common.pentecostMonday,france,common.assumption,common.allSaints,armistice,common.christmas,common.boxing],
  holidays_de: [common.newYear,epiphany,common.women,common.goodFriday,common.easter,common.easterMonday,common.labor,common.ascension,common.pentecost,common.pentecostMonday,corpus,common.assumption,germany,reformation,common.allSaints,repentance,common.christmas,common.boxing],
  holidays_ru: [newYearHolidays,common.newYear,orthodoxChristmas,defender,common.women,common.labor,common.victory,russia,unity],
  birthdays: [birthday],
};
const variants = (item: ReturnType<typeof entry>) => [...item.names,...item.aliases].map(normalize);
const languageIndex = (locale: string) => Math.max(0,languages.indexOf(String(locale || 'en').toLowerCase().split(/[-_]/)[0]));
export function matchPreset(preset: string, title: string, locale: string) {
  const subject = normalize(title);
  if (!subject) return null;
  const items = presets[preset] || [];
  const found = items.find(item => variants(item).includes(subject)
    || (preset === 'waste_lu' || preset === 'birthdays') &&
      variants(item).some(alias => alias && (' '+subject+' ').includes(' '+alias+' ')));
  if (!found) return null;
  return {label: preset === 'birthdays' && !variants(found).includes(subject)
    ? title : found.names[languageIndex(locale)], icon: found.icon, color: found.color, key: found.key};
}
export const presetColors = [...new Set(Object.values(presets).flat().map(item => item.color))];
