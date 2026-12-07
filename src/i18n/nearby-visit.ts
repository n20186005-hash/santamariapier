import type { Lang } from './utils';

type VisitCopy = {
  labels: [discover: string, tips: string, highlights: string, localName: string, type: string, region: string, visitTime: string, hours: string, fees: string, charm: string, conduct: string, stay: string, rating: string, durationQuestion: string, packingQuestion: string, minutes: string];
  types: [string, string, string, string, string, string, string, string];
  stay: [string, string];
  access: Record<'shore' | 'reserve' | 'ticket' | 'market' | 'town' | 'harbour', [hours: string, fees: string, conduct: string, pack: string]>;
};

export const visitCopy: Record<Lang, VisitCopy> = {
  zh: {
    labels: ['探索景点','游览建议','景点特色','当地名称','景点类型','所在地区','建议停留','开放时间','门票与费用','历史、景观与体验','游览须知','住宿建议','在 Google 地图查看评分与评价','参观要留多久？','出发前带什么？','分钟'],
    types: ['海滩','盐业景观','熔岩海岸与海蚀洞','作业港口','市中心街区','市政市场','陆海自然保护区','海洋保护区'],
    stay: ['住圣玛丽亚镇中心，早晚步行补给方便，去镇郊可在住宿处约回程车。','住埃斯帕戈斯，便于从岛中部安排往返车辆。想兼顾海滩度假，可住圣玛丽亚并把北部景点放进同一日行程。'],
    access: {
      shore: ['日间从公共沙滩入口进入，遵循现场旗帜、围挡和通行提示。','公共沙滩无需购票。水上课程、器材租赁和接送另算。','在干沙地散步，把湿礁、渔船作业线和施工区留在路线外。','带水、防晒和便于走沙地的鞋。'],
      reserve: ['安排白天到访，沿保护区当日开放的入口与路线行走。','导览、接送和课程按服务方报价。预约时问清费用包含哪些项目。','留在开放通道，绕开沙丘、巢区和潮间池边缘，原路返回。','带水、遮阳帽和包脚鞋。偏远路线出发前存好集合位置。'],
      ticket: ['安排白天抵达，先在游客入口查看当日开放及最后入场时间。','到入口查看票价；参加一日游时，出发前问清门票和现场项目是否包含。','沿游客步道行走。到观景点先看地面和通行边界，再停下来拍摄。','带现金、遮阳帽和抓地稳的鞋，方便现场购票和走岩地。'],
      market: ['按市场正门张贴的时段入内；想看摊位日常，优先安排上午。','购买食品或商品按摊位标价。','沿公共过道逛，给卸货和称重留空间；拍摊主近照先征同意。','带小额现金和购物袋，购买需冷藏的食品时预留直接返程时间。'],
      town: ['公共街道适合白天步行，商铺与市政设施各按自身时段开放。','在公共街道散步无需购票，购物和交通另计。','过街先看车辆，在商铺门前停留拍照时把行人通道留出来。','带水和轻便步行鞋，先保存市政厅一带的下车点。'],
      harbour: ['日间从村侧公共岸段观察；作业码头依港口通行规定开放。','公共岸边散步无需购票；接送或船游按服务方报价。','看到卸货车辆和工人作业时退到公共岸边，把工作通道让出来。','带遮阳帽和水。拍远处渔船可带长焦镜头。'],
    },
  },
  en: {
    labels: ['Explore','Visit tips','Highlights','Local name','Attraction type','Area','Suggested visit','Opening hours','Admission and costs','History, landscape and experience','Visitor notes','Where to stay','See ratings and reviews on Google Maps','How long should I allow?','What should I bring?','min'],
    types: ['Beach','Salt-making landscape','Lava coast and sea cave','Working harbour','Town-centre district','Municipal market','Land and marine nature reserve','Marine reserve'],
    stay: ['Stay in central Santa Maria for supplies on foot and arrange return transport from your accommodation for outlying stops.','Base yourself in Espargos for trips starting in the middle of Sal. For a beach stay, choose Santa Maria and group northern stops in one day.'],
    access: {
      shore: ['Visit by daylight from the public sand access and follow flags, barriers and access signs.','Public beach access is free. Lessons, hire and transfers cost extra.','Walk on dry sand, clear of wet rocks, boat operations and work zones.','Bring water, sun protection and shoes suitable for sand.'],
      reserve: ['Go by daylight and follow the reserve entrances and routes open that day.','Guides, transfers and lessons are priced by the provider. Check inclusions when booking.','Use open paths, leave dunes and nesting areas clear, and keep back from the edges of tide pools.','Bring water, a hat and closed shoes. Save the meeting point before setting out for remote stops.'],
      ticket: ['Go by daylight and check opening and last admission at the visitor entrance.','Check the ticket price at the gate and ask whether a tour includes admission and on-site activities.','Stay on visitor paths. Check footing and route limits before stopping for a picture.','Carry cash for admission, a hat and grippy shoes for the rocky ground.'],
      market: ['Use the hours posted at the entrance. Go in the morning to see the stalls at work.','Pay stall prices for food or goods.','Keep aisles clear for deliveries and weighing, and ask before taking close-up portraits.','Bring small notes and a bag. Take chilled purchases straight back to your accommodation.'],
      town: ['Walk public streets in daylight. Shops and municipal facilities keep their own hours.','There is no admission for a street walk. Shopping and transport are separate.','Watch for traffic when crossing and leave pavement space when taking photos.','Bring water and walking shoes. Save the drop-off point near the town hall.'],
      harbour: ['Use the public village shore in daylight. Port rules apply to working quays.','The public waterfront has no admission fee. Transfers and boat trips are priced separately.','Stay on the public shore and give unloading crews and vehicles room to work.','Bring water and a hat. A long lens helps with photos of boats across the bay.'],
    },
  },
  pt: {
    labels: ['Explorar','Dicas de visita','Destaques','Nome local','Tipo de local','Zona','Tempo sugerido','Horário','Entrada e preços','História, paisagem e experiência','Cuidados na visita','Onde ficar','Ver classificações e avaliações no Google Maps','Quanto tempo devo reservar?','O que devo levar?','min'],
    types: ['Praia','Paisagem salineira','Costa de lava e gruta marinha','Porto em atividade','Centro urbano','Mercado municipal','Reserva terrestre e marinha','Reserva marinha'],
    stay: ['Fique no centro de Santa Maria para fazer compras a pé e combine no alojamento a recolha para saídas fora da cidade.','Fique em Espargos para partir do centro da ilha. Se preferir alojamento de praia, fique em Santa Maria e reúna as paragens do norte num dia.'],
    access: {
      shore: ['Visite de dia pelo acesso público e respeite bandeiras, vedações e sinais.','O acesso à praia pública é gratuito. Aulas, aluguer e transporte pagam-se à parte.','Ande na areia seca, longe de rochas molhadas, barcos em atividade e obras.','Leve água, proteção solar e calçado para areia.'],
      reserve: ['Visite de dia pelos acessos e percursos abertos na reserva.','Guias, transporte e aulas têm preços próprios. Pergunte o que está incluído ao reservar.','Siga os caminhos abertos, contorne dunas e zonas de desova e fique longe da borda das poças.','Leve água, chapéu e calçado fechado. Guarde o ponto de encontro antes de sair.'],
      ticket: ['Chegue de dia e consulte o horário e a última entrada no acesso de visitantes.','Consulte o preço à entrada e pergunte se o passeio inclui bilhete e atividades no local.','Siga os caminhos de visita e veja o piso e os limites antes de parar para fotografar.','Leve dinheiro, chapéu e calçado aderente para terreno rochoso.'],
      market: ['Consulte o horário à porta. Vá de manhã para ver as bancas em atividade.','Compre pelos preços indicados nas bancas.','Deixe os corredores livres para entregas e pesagem e peça licença antes de retratar alguém.','Leve notas pequenas e um saco. Leve compras refrigeradas diretamente ao alojamento.'],
      town: ['Percorra as ruas públicas de dia. Lojas e serviços municipais têm horários próprios.','O passeio nas ruas é gratuito. Compras e transporte são à parte.','Veja o trânsito ao atravessar e deixe passagem no passeio ao fotografar.','Leve água e calçado confortável e guarde o ponto de saída junto à Câmara.'],
      harbour: ['Use a orla pública da vila de dia. Os cais de trabalho seguem as regras do porto.','Passear na orla pública é gratuito. Transporte e passeios de barco pagam-se à parte.','Fique na orla pública e dê espaço às equipas e aos veículos de descarga.','Leve água e chapéu. Uma teleobjetiva ajuda a fotografar barcos do outro lado.'],
    },
  },
  cri: {
    labels: ['Splora','Dika di vizita','Pontus prinsipal','Nomi lokal','Tipu di lugar','Zona','Tempu pa vizita','Oráriu','Entrada y presu','Istória, paisajen y speriénsia','Kuidadu na vizita','Undi fika','Odja nota y avaliasons na Google Maps','Kantu tempu N ta guarda pa vizita?','Ki N ta leva?','min'],
    types: ['Praia','Paisajen di salinas','Kosta di lava y gruta di mar','Portu na funson','Sentru di vila','Merkadu munisipal','Rezerva natural di tera y mar','Rezerva marinha'],
    stay: ['Fika na sentru di Santa Maria pa kumpra a pé y kombina transporti di volta na alojamentu.','Fika na Espargos pa sai di sentru di ilha. Si bu kre fika na praia, fika na Santa Maria y djunta parajen di norti nun dia.'],
    access: {
      shore: ['Bai di dia pa asésu públiku y sigi bandera, vedason y sinal.','Entrada na praia públiku é grátis. Aula, aluguer y transporti ta paga separadu.','Anda na areia seku lonji di rotxa modjadu, barku na trabadju y obra.','Leva agu, proteson di sol y sapatu pa areia.'],
      reserve: ['Bai di dia y sigi asésu y kaminhu abertu na rezerva.','Guia, transporti y aula ten ses presu. Pergunta kuzé ki sta inkluídu ora bu rezerva.','Sigi kaminhu abertu, dexa duna y zona di ovu livre y fika lonji di bera di posas.','Leva agu, xapéu y sapatu fitxadu. Guarda lugar di enkontru antis di sai.'],
      ticket: ['Txiga di dia y odja oráriu y últimu entrada na porta di visita.','Odja presu na entrada y pergunta si paseiu ten bilheti y atividadi inkluídu.','Sigi kaminhu di visita y odja piso antis di para pa tira fotografia.','Leva dinheru, xapéu y sapatu ki ka ta skorega na rotxa.'],
      market: ['Odja oráriu na porta. Bai di manhã pa odja banka na trabadju.','Paga presu markadu na banka pa kumida y otu kuza.','Dexa koridor livre pa entrega y peza. Pidi lisénsa antis di retratu di perto.','Leva nota pikinoti y un saku. Leva kumpra friu dretu pa alojamentu.'],
      town: ['Anda na rua públiku di dia. Loja y sirvisu munisipal ten ses oráriu.','Anda na rua é grátis. Kumpra y transporti ta paga separadu.','Odja karu antis di travesa y dexa spasu pa djenti pasa ora bu tira fotografia.','Leva agu y sapatu pa anda. Guarda lugar undi bu ta disi pertu di Câmara.'],
      harbour: ['Usa bera-mar públiku di dia. Kais di trabadju ta sigi regra di portu.','Anda na bera-mar públiku é grátis. Transporti y barku ta paga separadu.','Fika na bera-mar públiku y da spasu pa ken ta diskarega y pa karu pasa.','Leva agu y xapéu. Objetiva longu ta djuda fotografia barku na otu ladu.'],
    },
  },
  de: {
    labels: ['Entdecken','Besuchstipps','Besonderheiten','Name vor Ort','Art des Ausflugsziels','Gebiet','Empfohlene Dauer','Öffnungszeiten','Eintritt und Kosten','Geschichte, Landschaft und Erlebnisse','Hinweise für den Besuch','Wo übernachten','Bewertungen auf Google Maps ansehen','Wie viel Zeit sollte ich einplanen?','Was sollte ich mitbringen?','Min.'],
    types: ['Strand','Salzlandschaft','Lavaküste und Meereshöhle','Arbeitshafen','Innenstadtviertel','Markthalle','Naturreservat an Land und im Meer','Meeresschutzgebiet'],
    stay: ['Im Zentrum von Santa Maria sind Einkäufe zu Fuß möglich. Die Rückfahrt von Zielen außerhalb des Ortes lässt sich von der Unterkunft aus vereinbaren.','Espargos eignet sich als Ausgangspunkt in der Inselmitte. Für einen Strandurlaub in Santa Maria übernachten und Ziele im Norden an einem Tag bündeln.'],
    access: {
      shore: ['Tagsüber den öffentlichen Strandzugang nutzen und Flaggen, Sperren und Schilder beachten.','Der öffentliche Strandzugang ist kostenlos. Kurse, Verleih und Fahrten kosten extra.','Auf trockenem Sand bleiben und Abstand zu nassen Felsen, Bootsarbeiten und Baustellen halten.','Wasser, Sonnenschutz und Schuhe für den Sand mitbringen.'],
      reserve: ['Tagsüber die freigegebenen Zugänge und Wege des Schutzgebiets nutzen.','Führungen, Fahrten und Kurse kosten je nach Anbieter. Vorab nach enthaltenen Leistungen fragen.','Freigegebene Wege nutzen, Dünen und Nistplätze meiden und Abstand zum Rand der Gezeitentümpel halten.','Wasser, Hut und geschlossene Schuhe mitbringen. Den Treffpunkt vor Abfahrt speichern.'],
      ticket: ['Tagsüber anreisen und Öffnungszeiten sowie letzten Einlass am Besuchereingang prüfen.','Den Eintrittspreis am Eingang prüfen und bei Touren nach enthaltenen Leistungen fragen.','Auf Besucherwegen bleiben und vor dem Fotografieren Untergrund und Absperrungen prüfen.','Bargeld, einen Hut und Schuhe mit gutem Profil mitbringen.'],
      market: ['Die Zeiten am Eingang beachten. Morgens lassen sich die Stände bei der Arbeit erleben.','Für Einkäufe gelten die Preise der Stände.','Gänge für Lieferungen und Waagen freihalten und vor Porträts fragen.','Kleine Geldscheine und eine Tasche mitnehmen. Gekühlte Einkäufe direkt zur Unterkunft bringen.'],
      town: ['Tagsüber durch die öffentlichen Straßen gehen. Läden und städtische Stellen haben eigene Öffnungszeiten.','Der Spaziergang kostet keinen Eintritt. Einkäufe und Fahrten sind separat.','Beim Überqueren auf den Verkehr achten und beim Fotografieren Platz lassen.','Wasser und bequeme Schuhe mitnehmen. Den Ausstiegspunkt am Rathaus speichern.'],
      harbour: ['Tagsüber das öffentliche Dorfufer nutzen. An Arbeitskais gelten Hafenregeln.','Am öffentlichen Ufer kostet der Spaziergang keinen Eintritt. Fahrten und Bootstouren kosten extra.','Am öffentlichen Ufer bleiben und Platz für Fahrzeuge und Ladearbeiten lassen.','Wasser und einen Hut mitnehmen. Ein Teleobjektiv hilft bei entfernten Booten.'],
    },
  },
  fr: {
    labels: ['Découvrir','Conseils de visite','Points forts','Nom local','Type de site','Secteur','Durée conseillée','Horaires','Entrée et tarifs','Histoire, paysage et expérience','Consignes de visite','Où loger','Voir les notes et avis sur Google Maps','Combien de temps prévoir ?','Que faut-il emporter ?','min'],
    types: ['Plage','Paysage salin','Côte de lave et grotte marine','Port en activité','Quartier central','Marché municipal','Réserve naturelle terrestre et marine','Réserve marine'],
    stay: ['Logez au centre de Santa Maria pour faire vos achats à pied et organiser les retours depuis les sites excentrés.','Logez à Espargos pour rayonner depuis le milieu de l’île. Pour un séjour balnéaire, choisissez Santa Maria et regroupez les visites du nord.'],
    access: {
      shore: ['Venez de jour par l’accès public et respectez drapeaux, barrières et panneaux.','L’accès public à la plage est gratuit. Cours, locations et transferts se paient à part.','Marchez sur le sable sec à distance des rochers mouillés, des bateaux en activité et des travaux.','Emportez de l’eau, une protection solaire et des chaussures pour le sable.'],
      reserve: ['Venez de jour par les accès et sentiers ouverts de la réserve.','Guides, transports et cours ont leurs propres tarifs. Vérifiez ce qui est inclus à la réservation.','Restez sur les sentiers ouverts, contournez dunes et secteurs de ponte et éloignez-vous du bord des mares.','Emportez eau, chapeau et chaussures fermées. Enregistrez le point de rendez-vous avant le départ.'],
      ticket: ['Arrivez de jour et consultez les horaires et la dernière admission à l’entrée.','Consultez le tarif à l’entrée et demandez ce que comprend votre excursion.','Suivez les sentiers de visite et vérifiez le sol avant de vous arrêter pour une photo.','Prévoyez des espèces, un chapeau et des chaussures adhérentes.'],
      market: ['Consultez les horaires à la porte. Venez le matin pour voir les étals en activité.','Les prix des achats sont ceux des étals.','Laissez de la place pour les livraisons et la pesée, et demandez l’accord avant un portrait rapproché.','Emportez de petites coupures et un sac. Rapportez les achats réfrigérés directement au logement.'],
      town: ['Parcourez les rues publiques de jour. Les commerces et services municipaux ont leurs propres horaires.','La promenade dans les rues est gratuite. Achats et transport se paient à part.','Surveillez la circulation en traversant et laissez de la place sur le trottoir pour vos photos.','Emportez eau et chaussures de marche. Enregistrez le point de dépose près de la mairie.'],
      harbour: ['Accédez de jour au rivage public du village. Les quais de travail suivent les règles portuaires.','La promenade sur le rivage public est gratuite. Transport et sorties en bateau se paient à part.','Restez sur le rivage public et laissez de la place aux véhicules et équipes de déchargement.','Emportez eau, chapeau et, pour les bateaux éloignés, un téléobjectif.'],
    },
  },
  es: {
    labels: ['Explorar','Consejos para la visita','Puntos destacados','Nombre local','Tipo de lugar','Zona','Duración sugerida','Horario','Entradas y precios','Historia, paisaje y experiencia','Indicaciones para la visita','Dónde alojarse','Ver valoraciones y opiniones en Google Maps','¿Cuánto tiempo debo reservar?','¿Qué debo llevar?','min'],
    types: ['Playa','Paisaje salinero','Costa de lava y cueva marina','Puerto en actividad','Barrio céntrico','Mercado municipal','Reserva natural terrestre y marina','Reserva marina'],
    stay: ['Alójate en el centro de Santa Maria para comprar a pie y organizar desde el alojamiento la recogida en los lugares más alejados.','Alójate en Espargos para salir desde el centro de la isla. Si prefieres la playa, quédate en Santa Maria y agrupa las paradas del norte en un día.'],
    access: {
      shore: ['Ve de día por el acceso público y respeta banderas, vallas y señales.','El acceso a la playa pública es gratuito. Clases, alquileres y traslados se pagan aparte.','Camina por la arena seca, lejos de rocas mojadas, embarcaciones en faena y obras.','Lleva agua, protección solar y calzado para la arena.'],
      reserve: ['Ve de día por los accesos y caminos abiertos de la reserva.','Guías, transportes y clases tienen su propio precio. Pregunta qué incluye la reserva.','Sigue los senderos abiertos, rodea dunas y zonas de puesta, y mantente lejos del borde de las pozas.','Lleva agua, sombrero y calzado cerrado. Guarda el punto de encuentro antes de salir.'],
      ticket: ['Llega de día y consulta en la entrada el horario y la última admisión.','Consulta el precio en la entrada y pregunta si tu excursión incluye la entrada y las actividades.','Usa los senderos de visita y comprueba el suelo antes de pararte a fotografiar.','Lleva efectivo, sombrero y calzado con buena suela.'],
      market: ['Consulta el horario en la puerta. Ve por la mañana para ver los puestos en actividad.','Paga el precio indicado en cada puesto.','Deja espacio para entregas y pesaje y pide permiso antes de hacer retratos de cerca.','Lleva billetes pequeños y una bolsa. Lleva las compras refrigeradas directamente a tu alojamiento.'],
      town: ['Recorre las calles públicas de día. Tiendas y servicios municipales tienen su propio horario.','El paseo por las calles es gratuito. Compras y transporte van aparte.','Mira el tráfico al cruzar y deja paso en la acera si haces fotos.','Lleva agua y calzado cómodo y guarda el punto de llegada cerca del ayuntamiento.'],
      harbour: ['Ve de día por la orilla pública del pueblo. Los muelles operativos se rigen por las normas del puerto.','Pasear por la orilla pública es gratuito. Traslados y salidas en barco se cobran aparte.','Quédate en la orilla pública y deja espacio para vehículos y equipos de descarga.','Lleva agua y sombrero. Un teleobjetivo ayuda con las barcas lejanas.'],
    },
  },
  it: {
    labels: ['Esplora','Consigli per la visita','Punti salienti','Nome locale','Tipo di luogo','Zona','Durata consigliata','Orari di apertura','Ingresso e tariffe','Storia, paesaggio ed esperienza','Indicazioni per la visita','Dove alloggiare','Vedi valutazioni e recensioni su Google Maps','Quanto tempo devo prevedere?','Cosa conviene portare?','min'],
    types: ['Spiaggia','Paesaggio delle saline','Costa di lava e grotta marina','Porto operativo','Quartiere centrale','Mercato municipale','Riserva naturale terrestre e marina','Riserva marina'],
    stay: ['Alloggia nel centro di Santa Maria per fare acquisti a piedi e concordare il rientro dalle mete fuori paese.','Alloggia a Espargos per partire dal centro di Sal. Per una vacanza al mare scegli Santa Maria e riunisci le tappe a nord in una giornata.'],
    access: {
      shore: ['Vai di giorno dall’accesso pubblico e rispetta bandiere, transenne e segnaletica.','L’accesso alla spiaggia pubblica è gratuito. Lezioni, noleggio e passaggi si pagano a parte.','Cammina sulla sabbia asciutta, lontano da rocce bagnate, barche al lavoro e cantieri.','Porta acqua, protezione solare e scarpe per la sabbia.'],
      reserve: ['Visita di giorno dagli accessi e sentieri aperti della riserva.','Guide, trasporti e lezioni hanno tariffe proprie. Chiedi cosa è compreso al momento della prenotazione.','Usa i sentieri aperti, aggira dune e aree di nidificazione e resta a distanza dal bordo delle pozze.','Porta acqua, cappello e scarpe chiuse. Salva il punto di ritrovo prima di partire.'],
      ticket: ['Arriva di giorno e consulta all’ingresso orari e ultimo accesso.','Verifica il prezzo all’ingresso e chiedi cosa è incluso nell’escursione.','Segui i sentieri di visita e controlla il terreno prima di fermarti a fare foto.','Porta contanti, cappello e scarpe con buona aderenza.'],
      market: ['Consulta gli orari all’ingresso. Vai al mattino per vedere i banchi in attività.','Per gli acquisti valgono i prezzi indicati ai banchi.','Lascia spazio per consegne e pesatura e chiedi il permesso prima di fare ritratti ravvicinati.','Porta banconote di piccolo taglio e una borsa. Riporta subito in alloggio gli acquisti da refrigerare.'],
      town: ['Percorri le vie pubbliche di giorno. Negozi e servizi municipali hanno orari propri.','Camminare per le vie è gratuito. Acquisti e trasporti si pagano a parte.','Controlla il traffico attraversando e lascia spazio sul marciapiede quando scatti.','Porta acqua e scarpe comode. Salva il punto di arrivo vicino al municipio.'],
      harbour: ['Vai di giorno sul lungomare pubblico del paese. Le banchine operative seguono le regole del porto.','Passeggiare sul lungomare pubblico è gratuito. Trasferimenti e gite in barca si pagano a parte.','Resta sul lungomare pubblico e lascia spazio a mezzi e addetti allo scarico.','Porta acqua e cappello. Per le barche lontane aiuta un teleobiettivo.'],
    },
  },
};

export const publishedVisitDetails: Record<Lang, [string, string, string]> = {
  zh: ['蓝眼洞游览指南列出的时段为每天 09:00–18:00。','一日游行程列出的蓝眼洞门票预算为 €3，另于现场支付。','按每人约 €6 准备盐场门票，带现金到通道前的售票处。'],
  en: ['The Blue Eye visitor guide lists 09:00–18:00 daily.', 'The island tour itinerary lists €3 for Blue Eye admission, payable separately on site.', 'Budget about €6 per person for the saltworks. Bring cash to the booth before the tunnel.'],
  pt: ['O guia do Olho Azul indica 09:00–18:00 todos os dias.', 'O itinerário da ilha indica 3 € para o Olho Azul, pagos à parte no local.', 'Conte com cerca de 6 € por pessoa para as salinas. Leve dinheiro à bilheteira antes do túnel.'],
  cri: ['Guia di Odju Azul ta mostra 09:00–18:00 tudu dia.', 'Paseiu di ilha ta mostra 3 € pa entrada di Odju Azul, pagadu separadu na lugar.', 'Prepara más ô menus 6 € pa kada pesoa pa salinas. Leva dinheru pa bilhetaria antis di túnel.'],
  de: ['Der Besucherführer zum Blauen Auge nennt täglich 09:00–18:00 Uhr.', 'Das Ausflugsprogramm nennt 3 € für das Blaue Auge, separat vor Ort zu zahlen.', 'Für die Saline rund 6 € pro Person einplanen und Bargeld für die Kasse vor dem Tunnel mitnehmen.'],
  fr: ['Le guide de l’Œil bleu indique 09 h–18 h tous les jours.', 'L’itinéraire de l’excursion indique 3 € pour l’Œil bleu, à régler séparément sur place.', 'Prévoyez environ 6 € par personne pour les salines, en espèces au guichet devant le tunnel.'],
  es: ['La guía del Ojo Azul indica 09:00–18:00 todos los días.', 'El itinerario de la excursión indica 3 € para el Ojo Azul, pagados aparte en el lugar.', 'Calcula unos 6 € por persona para las salinas. Lleva efectivo a la taquilla antes del túnel.'],
  it: ['La guida dell’Occhio Blu indica 09:00–18:00 tutti i giorni.', 'L’itinerario dell’escursione indica 3 € per l’Occhio Blu, da pagare a parte sul posto.', 'Calcola circa 6 € a persona per le saline. Porta contanti alla biglietteria prima del tunnel.'],
};
