import type { Lang } from './utils';

type Labels = [background: string, features: string, guide: string, next: string];
export const editorialLabels: Record<Lang, Labels> = {
  zh: ['历史背景', '建筑与景观观察', '地址与导航', '附近下一站'],
  en: ['History', 'Architecture and landscape', 'Address and directions', 'Next nearby stop'],
  pt: ['História', 'Arquitetura e paisagem', 'Morada e direções', 'Próxima paragem nas proximidades'],
  cri: ['Istória', 'Arkitetura y paisajen', 'Morada y kaminhu', 'Prósima parajen li pertu'],
  de: ['Geschichte', 'Architektur und Landschaft', 'Adresse und Anfahrt', 'Nächster Halt in der Nähe'],
  fr: ['Histoire', 'Architecture et paysage', 'Adresse et itinéraire', 'Prochaine étape à proximité'],
  es: ['Historia', 'Arquitectura y paisaje', 'Dirección y cómo llegar', 'Siguiente parada cercana'],
  it: ['Storia', 'Architettura e paesaggio', 'Indirizzo e indicazioni', 'Prossima tappa nei dintorni'],
};
export const managementLabels = {
  zh: { municipal: '市政公共事务', market: '鱼贩安置合作方', conservation: '保护区管理机构', cooperation: '保护区管理机构与实施伙伴', landscape: '法定保护范围', concession: '蓝眼洞片区海岸特许项目（2024 年公告）', port: '港口运营管理' },
  en: { municipal: 'Local municipal authority', market: 'Fish vendor relocation partner', conservation: 'Protected area authority', cooperation: 'Protected area authority and implementation partner', landscape: 'Statutory landscape protection', concession: 'Blue Eye coastal concession project (2024 notice)', port: 'Port operator' },
  pt: { municipal: 'Autoridade municipal', market: 'Parceiro no reassentamento das peixeiras', conservation: 'Entidade gestora da área protegida', cooperation: 'Autoridade e parceiro de execução da área protegida', landscape: 'Proteção legal da paisagem', concession: 'Projeto de concessão costeira do Olho Azul (aviso de 2024)', port: 'Operador portuário' },
  cri: { municipal: 'Autoridadi munisipal', market: 'Parseru na apoiu pa peixeira muda di lugar', conservation: 'Entidadi ki ta jeri área protejidu', cooperation: 'Autoridadi y parseru di área protejidu', landscape: 'Proteson legal di paisajen', concession: 'Projetu di konseson di kosta di Odju Azul (avizu di 2024)', port: 'Operador di portu' },
  de: { municipal: 'Zuständige Gemeinde', market: 'Partner bei der Umsiedlung der Fischverkäuferinnen', conservation: 'Verwaltung des Schutzgebiets', cooperation: 'Schutzgebietsbehörde und Umsetzungspartner', landscape: 'Gesetzlicher Landschaftsschutz', concession: 'Küstenkonzession am Blauen Auge (Bekanntmachung 2024)', port: 'Hafenbetreiber' },
  fr: { municipal: 'Autorité municipale', market: 'Partenaire du relogement des vendeuses de poisson', conservation: 'Autorité de gestion de la zone protégée', cooperation: 'Autorité de gestion et partenaire de mise en œuvre', landscape: 'Protection légale du paysage', concession: 'Projet de concession littorale de l’Œil bleu (avis de 2024)', port: 'Exploitant du port' },
  es: { municipal: 'Autoridad municipal', market: 'Colaborador en la reubicación de las pescaderas', conservation: 'Entidad gestora del área protegida', cooperation: 'Autoridad del área protegida y entidad colaboradora', landscape: 'Protección legal del paisaje', concession: 'Proyecto de concesión costera del Ojo Azul (aviso de 2024)', port: 'Operador portuario' },
  it: { municipal: 'Autorità comunale', market: 'Partner per il trasferimento delle venditrici di pesce', conservation: 'Autorità di gestione dell’area protetta', cooperation: 'Autorità dell’area protetta e partner attuativo', landscape: 'Tutela legale del paesaggio', concession: 'Progetto di concessione costiera dell’Occhio Blu (avviso del 2024)', port: 'Gestore portuale' },
};
