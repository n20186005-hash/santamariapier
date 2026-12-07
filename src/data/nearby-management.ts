const council = 'Câmara Municipal do Sal';
const environment = 'Direção Nacional do Ambiente';
const biodiversity = 'https://www.projectbiodiversity.org/protected-areas';
const mandate = 'https://sosturmac.iter.es/sitecontent/uploads/2021/09/Dossier_localizac_Aloj_Mod_0CO2_ENP_CV_DEF_PT.pdf#page=54';

type Role = 'municipal' | 'market' | 'conservation' | 'cooperation' | 'landscape' | 'concession' | 'port';
type Management = { name: string; url: string; role: Role };

export const management: Record<string, Management> = {
  'santa-maria-beach': { name: council, url: 'https://www.camaramunicipaldosal.com/post/%C3%A7-1', role: 'municipal' },
  'santa-maria-salt-pans': { name: environment, url: mandate, role: 'conservation' },
  'kite-beach': { name: environment, url: mandate, role: 'conservation' },
  'ponta-preta': { name: `${environment} · Project Biodiversity`, url: biodiversity, role: 'cooperation' },
  'pedra-de-lume-salt-pans': { name: 'Paisagem Protegida das Salinas de Pedra Lume e Cagarral', url: 'https://www.governo.cv/documentos/bo-no31-i-serie-conselho-de-ministros-decreto-regulamentar-no23-2022-procede-a-primeira-alteracao-ao-decreto-regulamentar-n-o-6-2014-de-10-de-fevereiro-que-aprova-a-delimitacao-do-monumento-na/#page=45', role: 'landscape' },
  buracona: { name: 'Restaurante Cultura e Café Sociedade Unipessoal, Lda.', url: 'https://boe.incv.cv/Bulletins/Download/6109#page=3', role: 'concession' },
  'palmeira-harbour': { name: 'ENAPOR · Direcção do Porto da Palmeira', url: 'https://www.enapor.cv/page/porto-da-palmeira', role: 'port' },
  espargos: { name: council, url: 'https://www.camaramunicipaldosal.com/localidades-da-ilha', role: 'municipal' },
  'santa-maria-municipal-market': { name: council, url: 'https://www.governo.cv/wp-content/uploads/2026/02/newsletter_janeiro_2026_n31.pdf#page=45', role: 'market' },
  'serra-negra-reserve': { name: `${environment} · Project Biodiversity`, url: biodiversity, role: 'cooperation' },
  'murdeira-bay': { name: `${environment} · Project Biodiversity`, url: biodiversity, role: 'cooperation' },
};

export const nextStop: Record<string, string> = {
  'santa-maria-beach': 'santa-maria-municipal-market',
  'santa-maria-salt-pans': 'santa-maria-municipal-market',
  'kite-beach': 'santa-maria-salt-pans',
  'ponta-preta': 'santa-maria-beach',
  'pedra-de-lume-salt-pans': 'espargos',
  buracona: 'palmeira-harbour',
  'palmeira-harbour': 'buracona',
  espargos: 'pedra-de-lume-salt-pans',
  'santa-maria-municipal-market': 'santa-maria-beach',
  'serra-negra-reserve': 'kite-beach',
  'murdeira-bay': 'espargos',
};
