import type { Lang } from '../i18n/utils';

type Access = 'shore' | 'reserve' | 'ticket' | 'market' | 'town' | 'harbour';
type Visit = { kind: number; access: Access; minutes: string; base: 'Santa Maria' | 'Espargos'; tagline: Record<Lang, string> };

export const visits: Record<string, Visit> = {
  'santa-maria-beach': { kind: 0, access: 'shore', minutes: '45–90', base: 'Santa Maria', tagline: {
    zh: '从镇中心走到白沙岸线', en: 'White sand a short walk from town', pt: 'Areia branca a poucos passos do centro', cri: 'Areia branku pertu di sentru', de: 'Weißer Sand in Gehweite vom Zentrum', fr: 'Du sable blanc à deux pas du centre', es: 'Arena blanca a un paseo del centro', it: 'Sabbia bianca a due passi dal centro',
  }},
  'santa-maria-salt-pans': { kind: 1, access: 'reserve', minutes: '30–60', base: 'Santa Maria', tagline: {
    zh: '在镇郊看平地晒盐留下的池格', en: 'Salt basins on the flats outside town', pt: 'Tanques de sal na planície junto à cidade', cri: 'Tankis di sal na planu pertu di vila', de: 'Salzbecken in der Ebene am Ortsrand', fr: 'Des bassins de sel dans la plaine en bordure de ville', es: 'Balsas de sal en la llanura junto al pueblo', it: 'Vasche di sale in pianura alle porte del paese',
  }},
  'kite-beach': { kind: 0, access: 'reserve', minutes: '30–60', base: 'Santa Maria', tagline: {
    zh: '在东南岸看风筝起降与海上转向', en: 'Watch kite launches and offshore turns', pt: 'Lançamentos e manobras de kitesurf', cri: 'Odja pipa ta lanta y vira na mar', de: 'Kites beim Start und bei Wendemanövern', fr: 'Décollages et virages des kitesurfeurs', es: 'Despegues y giros de kitesurf', it: 'Decolli e virate dei kitesurfisti',
  }},
  'ponta-preta': { kind: 0, access: 'shore', minutes: '30–60', base: 'Santa Maria', tagline: {
    zh: '在西岸看浪绕过深色礁角', en: 'Atlantic breakers around a dark headland', pt: 'Ondas atlânticas junto a um promontório escuro', cri: 'Onda di Atlántiku djuntu di punta skuru', de: 'Atlantikbrandung an einer dunklen Landspitze', fr: 'La houle atlantique autour d’une pointe sombre', es: 'Oleaje atlántico junto a un cabo oscuro', it: 'Onde atlantiche intorno a un promontorio scuro',
  }},
  'pedra-de-lume-salt-pans': { kind: 1, access: 'ticket', minutes: '60–90', base: 'Espargos', tagline: {
    zh: '在火山口内看旧盐场和运盐遗迹', en: 'A historic saltworks inside a volcanic crater', pt: 'Salinas históricas dentro de uma cratera vulcânica', cri: 'Salinas antigu dentu di kratera vulkániku', de: 'Eine historische Saline im Vulkankrater', fr: 'Des salines historiques dans un cratère volcanique', es: 'Salinas históricas dentro de un cráter volcánico', it: 'Saline storiche dentro un cratere vulcanico',
  }},
  buracona: { kind: 2, access: 'ticket', minutes: '45–75', base: 'Espargos', tagline: {
    zh: '看蓝眼洞光线与熔岩岸上的天然岩池', en: 'The Blue Eye and seawater pools on a lava shore', pt: 'O Olho Azul e as piscinas naturais na costa de lava', cri: 'Odju Azul y pisina natural na kosta di lava', de: 'Blaues Auge und Naturbecken an der Lavaküste', fr: 'L’Œil bleu et les bassins naturels de la côte de lave', es: 'El Ojo Azul y las pozas en la costa de lava', it: 'Occhio Blu e piscine naturali sulla costa di lava',
  }},
  'palmeira-harbour': { kind: 3, access: 'harbour', minutes: '30–45', base: 'Espargos', tagline: {
    zh: '从村侧岸线看渔船与西岸货港', en: 'Fishing boats and a working west-coast port', pt: 'Barcos de pesca e um porto ativo na costa oeste', cri: 'Barku di peska y portu na kosta oeste', de: 'Fischerboote und ein Arbeitshafen an der Westküste', fr: 'Bateaux de pêche et port actif sur la côte ouest', es: 'Barcas pesqueras y un puerto activo en la costa oeste', it: 'Barche da pesca e un porto operativo sulla costa occidentale',
  }},
  espargos: { kind: 4, access: 'town', minutes: '45–75', base: 'Espargos', tagline: {
    zh: '以市政厅为起点看首府街区', en: 'Explore Sal’s capital from the town hall', pt: 'Explore a capital do Sal a partir da Câmara Municipal', cri: 'Konxe kapital di Sal di Câmara Municipal', de: 'Sals Hauptstadt vom Rathaus aus erkunden', fr: 'Explorer la capitale de Sal depuis la mairie', es: 'Explora la capital de Sal desde el ayuntamiento', it: 'Esplora il capoluogo di Sal dal municipio',
  }},
  'santa-maria-municipal-market': { kind: 5, access: 'market', minutes: '20–40', base: 'Santa Maria', tagline: {
    zh: '从街角正门走进镇区日常市场', en: 'A corner entrance into the town’s everyday market', pt: 'Uma entrada de esquina para o mercado do dia a dia', cri: 'Porta na skina pa merkadu di dia a dia', de: 'Durch den Eckeingang in den Alltagsmarkt der Stadt', fr: 'Par la porte d’angle, le marché du quotidien', es: 'Una puerta de esquina al mercado cotidiano', it: 'Dalla porta all’angolo al mercato di tutti i giorni',
  }},
  'serra-negra-reserve': { kind: 6, access: 'reserve', minutes: '30–60', base: 'Santa Maria', tagline: {
    zh: '从观景点看东南岸山脊、岩坡与古沙丘', en: 'Southeast coastal ridges, dark rock and fossil dunes', pt: 'Cristas do sudeste, rocha escura e dunas fósseis', cri: 'Monti di sudesti, rotxa skuru y duna fóssil', de: 'Höhenrücken, dunkler Fels und fossile Dünen im Südosten', fr: 'Crêtes du sud-est, roches sombres et dunes fossiles', es: 'Crestas del sureste, roca oscura y dunas fósiles', it: 'Creste del sud-est, roccia scura e dune fossili',
  }},
  'murdeira-bay': { kind: 7, access: 'reserve', minutes: '30–60', base: 'Espargos', tagline: {
    zh: '沿村边小海湾观察礁池与对岸山形', en: 'Rock pools and a headland across a village bay', pt: 'Poças costeiras e um promontório do outro lado da baía', cri: 'Posas na bera y punta di tera na otu ladu di baía', de: 'Felsbecken und ein Kap gegenüber der Dorfbucht', fr: 'Mares rocheuses et promontoire de l’autre côté de la baie', es: 'Pozas y un promontorio al otro lado de la bahía', it: 'Pozze e un promontorio sull’altra sponda della baia',
  }},
};

export const visitExperience: Record<string, Record<Lang, string>> = {
  'santa-maria-beach': {
    zh: '先从公共入口辨认码头和渔船，再往西走到沙岸更开阔的一段。想把海滩与镇上日常串在一起，可以先逛内陆的市政市场，再回海边散步。',
    en: 'Pick out the pier and fishing boats from the public entrance, then head west to a wider stretch of sand. Visit the inland municipal market first if you want to pair the beach with a look at everyday town life.',
    pt: 'Localize o pontão e os barcos a partir do acesso público e siga para oeste até ao areal mais aberto. Para combinar a praia com a vida da cidade, comece no mercado municipal e regresse ao mar.',
    cri: 'Odja ponton y barku di entrada públiku, dipôs bai pa oeste undi areia é mas largu. Pa djunta praia ku vida di vila, kumesa na merkadu munisipal y volta pa bera-mar.',
    de: 'Vom öffentlichen Zugang aus Steg und Boote ausmachen und westwärts zum breiteren Strand gehen. Für einen Einblick in den Ortsalltag zuerst die Markthalle im Landesinneren besuchen.',
    fr: 'Repérez la jetée et les bateaux depuis l’accès public, puis prenez vers l’ouest jusqu’au sable plus large. Pour voir la vie du bourg, passez d’abord au marché municipal en retrait du rivage.',
    es: 'Localiza el muelle y las barcas desde el acceso público y camina hacia el oeste, donde se abre la arena. Para conocer la vida del pueblo, pasa primero por el mercado municipal.',
    it: 'Individua pontile e barche dall’accesso pubblico, poi cammina a ovest dove la sabbia si allarga. Per vedere la vita del paese, passa prima dal mercato municipale.',
  },
  'santa-maria-salt-pans': {
    zh: '沿外缘先找大池和小池之间的分界，再把视线拉到地平线，理解为什么这里需要的是开阔平地。早晨走完盐田再回镇补给，日晒更容易安排。',
    en: 'From the edge, find the division between larger and smaller pans, then look out to the horizon to see how much flat ground the works used. Walk the pans in the morning and resupply back in town.',
    pt: 'Da borda, repare na divisão entre os tanques maiores e menores e veja quanto terreno plano as salinas aproveitavam. Visite de manhã e volte à cidade para se abastecer.',
    cri: 'Di bera, odja divizon entri tankis grandi y pikinoti y odja planu ti horizonte. Vizita di manhã y volta pa vila pa kumpra agu.',
    de: 'Am Rand die Trennung zwischen großen und kleinen Becken suchen und erkennen, wie viel ebenen Boden die Saline nutzte. Morgens besuchen und anschließend im Ort Getränke holen.',
    fr: 'Depuis la bordure, repérez la séparation entre grands et petits bassins et mesurez le terrain plat utilisé. Visitez le matin, puis ravitaillez-vous en ville.',
    es: 'Desde el borde, busca la división entre las balsas grandes y pequeñas y aprecia el terreno llano que ocupan. Ve por la mañana y repón agua al volver al pueblo.',
    it: 'Dal bordo osserva la divisione tra vasche grandi e piccole e quanto terreno piano occupavano. Visita al mattino e fai rifornimento al ritorno in paese.',
  },
  'kite-beach': {
    zh: '先在干沙区确认风筝线的活动范围，再选能看见海上转向的位置。随行人只想看海时，可以和上课的人先约好在落客点碰面。',
    en: 'Identify the area used by kite lines from dry sand before choosing a place to watch offshore turns. If your group splits between lessons and watching, use the drop-off point as your meeting place.',
    pt: 'Da areia seca, veja onde passam as linhas antes de escolher um lugar para observar as manobras. Se o grupo se dividir entre aulas e observação, combine o reencontro no ponto de chegada.',
    cri: 'Di areia seku, odja undi linha di pipa ta pasa antis di skodje lugar. Si un parti di grupu ta faze aula, kombina enkontru undi nhos disi di karu.',
    de: 'Vom trockenen Sand aus zuerst den Bereich der Leinen erkennen und dann einen Platz mit Blick auf die Wendemanöver wählen. Wer einen Kurs bucht, trifft die übrige Gruppe am Ausstiegspunkt.',
    fr: 'Depuis le sable sec, repérez la zone des lignes avant de choisir un point où regarder les virages. Si certains prennent un cours, convenez d’un rendez-vous au point de dépose.',
    es: 'Desde la arena seca, identifica el área de las líneas antes de elegir un punto para ver los giros. Si parte del grupo toma clases, queda en el punto donde os dejaron.',
    it: 'Dalla sabbia asciutta individua la zona dei cavi e scegli dove osservare le virate. Se una parte del gruppo segue una lezione, ritrovatevi al punto di arrivo.',
  },
  'ponta-preta': {
    zh: '不要追着浪头换位置。从同一块干沙地观察几组浪，比匆匆走近岩角更容易看清浪线和岸线的关系。',
    en: 'Watch several sets from one patch of dry sand. Staying in place makes it easier to see how waves wrap around the headland.',
    pt: 'Observe várias séries de ondas do mesmo ponto na areia seca. Assim é mais fácil ver como contornam a ponta rochosa.',
    cri: 'Odja vários onda di mesmu lugar na areia seku. Asin bu ta odja midjor modi onda ta roda punta di rotxa.',
    de: 'Mehrere Wellengruppen vom selben trockenen Sandstück beobachten. So sieht man besser, wie die Wellen um die Landspitze laufen.',
    fr: 'Regardez plusieurs séries de vagues depuis le même endroit sur le sable sec. Vous verrez mieux comment elles contournent la pointe.',
    es: 'Observa varias series de olas desde el mismo punto en la arena seca. Así se aprecia mejor cómo rodean el cabo.',
    it: 'Osserva più serie di onde dallo stesso punto sulla sabbia asciutta. Vedrai meglio come aggirano il promontorio.',
  },
  'pedra-de-lume-salt-pans': {
    zh: '进通道前看入口与山壁的高差，穿过通道后再看盐池所处的低地。先走看盐场的路线，再决定是否另外安排盐水浴。',
    en: 'Notice the gap between the entrance and the rim before passing through the tunnel. Inside, look down into the low pan floor. Walk the saltworks first, then decide whether to allow time for bathing.',
    pt: 'Antes do túnel, veja a diferença de altura entre a entrada e a borda. No interior, observe o fundo baixo dos tanques. Percorra as salinas antes de decidir se quer reservar tempo para o banho.',
    cri: 'Antis di túnel odja diferensa di altura entri entrada y bera. Dentu, odja tankis na fundu baxu. Anda na salinas antis di disidi si bu kre banhu.',
    de: 'Vor dem Tunnel den Höhenunterschied zum Kraterrand wahrnehmen und drinnen auf den tiefen Beckenboden schauen. Erst die Saline erkunden und dann über ein Salzbad entscheiden.',
    fr: 'Avant le tunnel, regardez le dénivelé entre l’entrée et le rebord. À l’intérieur, observez le fond bas des bassins. Visitez les salines avant de réserver du temps au bain.',
    es: 'Antes del túnel, observa el desnivel entre la entrada y el borde. Dentro, mira el fondo bajo de las balsas. Recorre las salinas antes de decidir si reservas tiempo para bañarte.',
    it: 'Prima del tunnel nota il dislivello tra ingresso e bordo. Dentro osserva il fondo basso delle vasche. Visita le saline prima di decidere se dedicare tempo al bagno.',
  },
  buracona: {
    zh: '把洞口和海岸平台分成两个停留点。看到蓝眼的光线后，在开放平台观察海浪冲过熔岩沟槽，给回程留出走岩地的时间。',
    en: 'Treat the cave and coastal platform as separate stops. After looking for the Blue Eye light, watch waves move through lava channels from the open platform and allow time for the rocky return.',
    pt: 'Separe a gruta e a plataforma costeira em duas paragens. Depois de observar a luz do Olho Azul, veja as ondas atravessar os canais de lava e reserve tempo para regressar pelo piso rochoso.',
    cri: 'Faze dos parajen, un na gruta y otu na plataforma. Dipôs di odja luz di Odju Azul, odja onda pasa na kanal di lava y guarda tempu pa volta na rotxa.',
    de: 'Höhle und Küstenplattform als zwei Halte planen. Nach dem Blauen Auge beobachten, wie Wellen durch Lavakanäle laufen, und Zeit für den felsigen Rückweg lassen.',
    fr: 'Faites deux arrêts, à la grotte puis à la plateforme. Après l’Œil bleu, regardez les vagues franchir les chenaux de lave et gardez du temps pour le retour rocheux.',
    es: 'Separa la cueva y la plataforma en dos paradas. Después del Ojo Azul, observa las olas en los canales de lava y reserva tiempo para volver por el terreno rocoso.',
    it: 'Fai due soste, alla grotta e alla piattaforma. Dopo l’Occhio Blu guarda le onde nei canali di lava e calcola il tempo per rientrare sul percorso roccioso.',
  },
  'palmeira-harbour': {
    zh: '把视线从靠岸的小渔船移到货运设施，理解港湾如何同时容纳捕鱼与补给。码头忙时就在公共岸段停留，不穿过装卸通道。',
    en: 'Follow the shoreline with your eyes from the small fishing boats to the cargo facilities. During unloading, remain on the village waterfront instead of crossing work lanes.',
    pt: 'Siga com o olhar dos barcos de pesca até às instalações de carga. Durante a descarga, observe da orla da vila e deixe livres os corredores de trabalho.',
    cri: 'Odja di barku pikinoti ti instalason di karga. Ora ten diskarga, fika na bera-mar di vila y dexa kaminhu di trabadju livre.',
    de: 'Vom Dorf aus den Blick von Fischerbooten zu Frachtanlagen wandern lassen. Beim Entladen am Ufer bleiben und Arbeitswege freihalten.',
    fr: 'Suivez du regard les petits bateaux jusqu’aux installations de fret. Pendant le déchargement, restez côté village et laissez les voies de travail libres.',
    es: 'Sigue con la vista desde las barcas pequeñas hasta las instalaciones de carga. Durante la descarga, quédate en la orilla del pueblo y deja libres los accesos de trabajo.',
    it: 'Segui con lo sguardo le barche fino alle strutture di carico. Durante lo scarico resta sul lungomare del paese e lascia liberi i passaggi operativi.',
  },
  espargos: {
    zh: '从市政厅沿中心街区走几个路口，留意住宅、商铺和山坡在不同方向的组合。要去盐场或西岸港口，走完再从原下车点接车。',
    en: 'Walk a few junctions from the town hall and compare how homes, shops and hillside appear from different streets. For onward trips to the salt pans or west-coast port, meet your driver where you started.',
    pt: 'Caminhe alguns cruzamentos a partir da Câmara e compare casas, lojas e encosta de várias direções. Para seguir às salinas ou ao porto, volte ao ponto onde saiu do carro.',
    cri: 'Anda uns kruzamentu di Câmara y konpara kasa, loja y ladera di vários rua. Pa bai salinas ou portu, volta undi bu disi di karu.',
    de: 'Vom Rathaus einige Kreuzungen ablaufen und Häuser, Läden und Hang aus verschiedenen Richtungen vergleichen. Für die Weiterfahrt zur Saline oder zum Hafen zum Ausgangspunkt zurückkehren.',
    fr: 'Depuis la mairie, passez quelques carrefours et comparez les vues sur maisons, commerces et colline. Pour les salines ou le port, retrouvez votre chauffeur au point de départ.',
    es: 'Desde el ayuntamiento, recorre varios cruces y compara las vistas de casas, tiendas y ladera. Para seguir a las salinas o al puerto, vuelve al punto inicial.',
    it: 'Dal municipio percorri alcuni incroci e confronta case, negozi e pendio da prospettive diverse. Per saline o porto, ritrova il conducente al punto di partenza.',
  },
  'santa-maria-municipal-market': {
    zh: '从街角大门进去先顺着通道走一圈，再决定在哪个摊位购物。与摊主交流时避开称重和搬货最忙的一刻，回海边前先安置好鲜食。',
    en: 'Enter at the corner and make one circuit of the aisles before buying. Speak to vendors between deliveries and weighing, and store chilled purchases before walking back to the beach.',
    pt: 'Entre pela esquina e faça uma volta pelos corredores antes de comprar. Fale com os vendedores entre entregas e pesagens e guarde os frescos antes de voltar à praia.',
    cri: 'Entra pa skina y da un volta na koridor antis di kumpra. Papia ku vendedor ora el ka ta peza ô karrega, y guarda kumpra friu antis di volta praia.',
    de: 'Am Eckeingang hineingehen und vor dem Einkauf einen Rundgang machen. Händler zwischen Lieferungen und Wiegen ansprechen und Kühlware vor dem Strandbesuch unterbringen.',
    fr: 'Entrez à l’angle et faites le tour des allées avant d’acheter. Privilégiez un moment entre livraisons et pesées pour parler aux vendeurs et rangez les produits frais avant la plage.',
    es: 'Entra por la esquina y da una vuelta antes de comprar. Saluda a los vendedores entre entregas y pesajes y guarda los productos frescos antes de volver a la playa.',
    it: 'Entra all’angolo e fai un giro delle corsie prima di acquistare. Parla con i venditori tra consegne e pesatura e sistema i prodotti freschi prima di andare in spiaggia.',
  },
  'serra-negra-reserve': {
    zh: '观景时先认山脊与海岸的走向，再看浅色古沙丘和深色岩坡如何交错。把白天观景与海龟夜间活动分开预约，并按向导指定路线返回。',
    en: 'Trace the direction of the ridge and coast before picking out light fossil dunes against dark slopes. Book daylight sightseeing separately from night turtle watching and return by the guide’s route.',
    pt: 'Siga primeiro a linha da crista e da costa, depois distinga dunas fósseis claras e encostas escuras. Separe a saída diurna da observação noturna de tartarugas e regresse pelo percurso indicado.',
    cri: 'Odja linha di monti y kosta, dipôs odja duna fóssil klaru y ladera skuru. Marka vizita di dia separadu di tartaruga di noti y volta pa kaminhu ki guia indica.',
    de: 'Zuerst Höhenrücken und Küstenverlauf verfolgen, dann helle fossile Dünen und dunkle Hänge unterscheiden. Tagesbesuch und nächtliche Schildkrötentour getrennt buchen und dem Rückweg des Guides folgen.',
    fr: 'Suivez la crête et le littoral, puis distinguez dunes fossiles claires et pentes sombres. Séparez la sortie de jour de celle des tortues et reprenez le chemin indiqué par le guide.',
    es: 'Sigue primero la cresta y la costa, luego distingue las dunas fósiles claras y las laderas oscuras. Separa la salida diurna de la visita nocturna de tortugas y vuelve por la ruta del guía.',
    it: 'Segui prima la cresta e la costa, poi distingui dune fossili chiare e pendii scuri. Prenota separatamente l’uscita diurna e quella notturna per le tartarughe e rientra lungo il percorso della guida.',
  },
  'murdeira-bay': {
    zh: '从村侧看近岸礁池，再抬头找对岸山形。风大时把行程留在干燥的岸线和开放通道，沿来路回村，不把退路留在会涨水的低处。',
    en: 'Look into the shore pools from the village side, then pick out the headland across the water. In windy conditions keep to dry shore and open paths, with a return route above the rising tide.',
    pt: 'Observe as poças do lado da vila e depois localize o promontório do outro lado. Com vento, fique nos trechos secos e mantenha o regresso acima da maré.',
    cri: 'Odja posas di ladu di vila, dipôs atxa punta di tera na otu ladu. Ku bentu, fika na tera seku y guarda volta riba di maré.',
    de: 'Von der Dorfseite in die Felsbecken schauen und dann das gegenüberliegende Kap suchen. Bei Wind am trockenen Ufer bleiben und den Rückweg oberhalb der steigenden Flut halten.',
    fr: 'Observez les mares côté village, puis repérez la pointe opposée. Par vent, restez sur le sol sec et gardez un retour hors d’atteinte de la marée montante.',
    es: 'Mira las pozas desde el pueblo y busca el cabo de enfrente. Con viento, quédate en la orilla seca y conserva una vuelta por encima de la marea ascendente.',
    it: 'Guarda le pozze dal lato del paese e individua il promontorio opposto. Con vento resta sulla riva asciutta e tieni il ritorno al riparo dalla marea in salita.',
  },
};
