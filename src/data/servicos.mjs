// Páginas de tratamento. Cada item vira uma página em /tratamentos/<slug>.
// Para tirar um tratamento do ar, mude "ativo" para false.
// "resumo" é o parágrafo que responde a pergunta logo no início da página:
// é o trecho que o Google e as IAs costumam citar. Mantenha entre 40 e 60 palavras.

import { servicosNovos, ordemServicos } from './servicos-novos.mjs';

export const categorias = {
  facial: { nome: 'Rosto', descricao: 'Estrutura, firmeza e qualidade de pele.', cor: 'facial' },
  corporal: { nome: 'Corpo', descricao: 'Drenagem, modelagem e bem-estar.', cor: 'corporal' },
  nutricao: { nome: 'Nutrição', descricao: 'O que acontece por dentro aparece na pele.', cor: 'nutricao' },
};

// Queixas: como a paciente descreve o que sente, no lugar do nome técnico.
// Cada uma aponta para o tratamento que a resolve. Usadas na página inicial.
export const queixas = [
  { titulo: 'Rugas na testa e pés de galinha', texto: 'Marcas que aparecem quando você sorri ou franze e, com o tempo, ficam mesmo parada.', servico: 'toxina-botulinica' },
  { titulo: 'Bigode chinês marcado', texto: 'O vinco do nariz à boca costuma vir da perda de suporte das maçãs do rosto, não da pele.', servico: 'bigode-chines' },
  { titulo: 'Rosto caído ou flácido', texto: 'A pele perde colágeno e firmeza, e o contorno do rosto começa a ceder.', servico: 'bioestimuladores-de-colageno' },
  { titulo: 'Olheiras e olhar cansado', texto: 'Parece cansaço mesmo depois de dormir bem. Muitas vezes é perda de volume embaixo dos olhos.', servico: 'olheiras' },
  { titulo: 'Manchas e melasma', texto: 'Manchas de sol, de acne ou melasma que voltam e deixam o tom da pele irregular.', servico: 'tratamento-de-manchas' },
  { titulo: 'Pele opaca e sem viço', texto: 'A pele desidratada perde brilho e mostra linhas finas mais cedo.', servico: 'skinbooster' },
  { titulo: 'Lábios finos ou sem contorno', texto: 'Com os anos, os lábios perdem volume e o desenho da boca fica menos definido.', servico: 'preenchimento-labial' },
  { titulo: 'Mandíbula e queixo sem definição', texto: 'Quando o contorno do rosto perde a linha, ele parece mais pesado e mais velho.', servico: 'harmonizacao-do-queixo' },
  { titulo: 'Cicatrizes de acne e poros', texto: 'Textura irregular que a maquiagem não disfarça.', servico: 'microagulhamento' },
  { titulo: 'Inchaço e pernas pesadas', texto: 'Retenção de líquido que piora no fim do dia ou antes da menstruação.', servico: 'drenagem-linfatica' },
  { titulo: 'Celulite e contorno do corpo', texto: 'Furinhos e sensação de corpo pesado, mesmo cuidando da alimentação.', servico: 'celulite' },
  { titulo: 'Papada', texto: 'Gordura embaixo do queixo que não sai com dieta e apaga a linha da mandíbula.', servico: 'lipo-enzimatica-de-papada' },
  { titulo: 'Suor nas axilas', texto: 'Axilas que suam muito além do normal e marcam a roupa, mesmo com antitranspirante.', servico: 'botox-para-suor-excessivo' },
  { titulo: 'Axilas escuras', texto: 'Escurecimento causado por atrito, lâmina e irritação, que faz você evitar regata.', servico: 'clareamento-de-axilas' },
  { titulo: 'Manchas nas costas', texto: 'Marcas de espinha e tom irregular que fazem você desistir do decote nas costas.', servico: 'clareamento-de-costas' },
  { titulo: 'Emagrecer sem ficar flácida', texto: 'Perder medidas mantendo músculo, firmeza e uma pele bonita.', servico: 'nutricao-estetica' },
];

// Carros-chefes: os tratamentos que aparecem em cartões na página inicial.
// Os demais ficam em "Ver todos os tratamentos". Troque ou reordene à vontade.
export const destaquesHome = ['harmonizacao-facial', 'bioestimuladores-de-colageno', 'toxina-botulinica', 'preenchimento-labial'];

export const pilares = {
  reestruturacao: { nome: 'Reestruturação', queixa: 'Quando o rosto parece caído ou cansado', resumo: 'Estrutura e volume', texto: 'Repor o suporte que o rosto perde com o tempo: osso, gordura e ligamentos mudam com o passar dos anos, e por isso o contorno do rosto cai.' },
  pelequetoca: { nome: 'Pele que toca', queixa: 'Quando a pele perdeu firmeza', resumo: 'Firmeza', texto: 'Estimular colágeno e elastina para a pele voltar a ter densidade e firmeza ao toque.' },
  pelequeseve: { nome: 'Pele que se vê', queixa: 'Quando incomodam rugas, manchas e textura', resumo: 'Linhas, manchas e textura', texto: 'Tratar o que aparece na superfície: rugas de expressão, manchas, poros e viço.' },
};

const servicosBase = [
  // ===================================================== ROSTO
  {
    slug: 'harmonizacao-facial',
    ativo: true,
    categoria: 'facial',
    pilar: 'reestruturacao',
    profissional: 'girlane',
    nome: 'Harmonização facial',
    curto: 'Proporções do rosto em equilíbrio, com resultado natural.',   // frase curta da página Serviços
    h1: 'Harmonização facial em Joinville',
    seoTitle: 'Harmonização facial em Joinville | Dra. Girlane Ferreira',
    metaDescription: 'Harmonização facial em Joinville com plano individual, feito pela biomédica esteta Dra. Girlane Ferreira. Resultado natural, sem exageros.',
    resumo: 'Harmonização facial é um conjunto de procedimentos, como ácido hialurônico, toxina botulínica e bioestimuladores, planejados juntos para equilibrar as proporções do rosto. Na Clínica Girlane Ferreira, em Joinville, ela começa com uma consulta e uma análise da estrutura facial e vira um plano em etapas, para o resultado continuar parecendo você.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'Harmonização facial não é um procedimento. É um jeito de planejar vários deles olhando o rosto inteiro, e não só a ruga que incomoda no espelho.',
      'Na prática, a gente avalia testa, olhos, maçãs do rosto, nariz, lábios, mandíbula e queixo, entende o que mudou com o tempo (ou o que sempre esteve desproporcional) e decide o que tratar, em que ordem e com qual técnica.',
      'O objetivo aqui é ser discreto, alcançar resultados onde as pessoas digam que você está melhor, e não que você "fez alguma coisa".',
    ],
    indicacoes: ['Perda de contorno da mandíbula e do queixo', 'Olhar cansado ou olheiras profundas', 'Perda de volume nas maçãs do rosto', 'Desequilíbrio entre lábios, nariz e queixo', 'Rugas de expressão na testa e ao redor dos olhos', 'Quem quer começar a prevenir o envelhecimento com acompanhamento'],
    etapas: [
      { titulo: 'Consulta', texto: 'Conversa sobre o que te incomoda, histórico de saúde, fotos padronizadas e análise das proporções do rosto em repouso e em movimento.' },
      { titulo: 'Plano de tratamento', texto: 'Você recebe a proposta por etapas, com prioridades, técnicas, número estimado de sessões e investimento. Nada é feito no impulso.' },
      { titulo: 'Sessões', texto: 'Cada etapa é feita com anestésico tópico ou associado ao produto, material descartável e técnica escolhida para a área.' },
      { titulo: 'Acompanhamento', texto: 'Entre 15 e 30 dias depois, para comparar as fotos, ajustar detalhes e programar a manutenção.' },
    ],
    dados: { duracao: '45 a 90 minutos por sessão', sessoes: 'Planejada em etapas, conforme o plano', recuperacao: 'Volta à rotina no mesmo dia; inchaço e pequenos roxos podem durar alguns dias', resultado: 'Parte imediato, parte progressivo ao longo de semanas', durabilidade: 'Varia por produto e área, em geral de 6 a 18 meses' },
    contraindicacoes: ['Gestação e amamentação', 'Infecção ativa ou herpes na região', 'Doenças autoimunes descompensadas', 'Alergia conhecida aos componentes', 'Expectativas que o procedimento não consegue atender (isso também é contraindicação)'],
    cuidados: ['Evitar exercício intenso, sauna e calor excessivo por 24 a 48 horas', 'Não massagear a região, a menos que tenha sido orientado', 'Dormir com a cabeça mais elevada na primeira noite', 'Usar protetor solar todos os dias', 'Falar com a clínica se notar dor forte, mudança de cor da pele ou inchaço que aumenta'],
    faqs: [
      { q: 'Harmonização facial deixa o rosto artificial?', a: 'Depende de como é planejada. O rosto artificial costuma vir de excesso de produto, áreas tratadas fora de proporção ou procedimentos repetidos sem acompanhamento. Aqui o plano parte da sua anatomia e é feito em etapas, com acompanhamento para ajuste.' },
      { q: 'Quanto custa uma harmonização facial em Joinville?', a: 'O valor depende de quais procedimentos entram no plano e da quantidade de produto. Por isso a gente só passa o investimento depois da consulta, já com o plano por escrito.' },
      { q: 'Com que idade posso fazer harmonização facial?', a: 'Não existe idade certa. Aos 25 a indicação costuma ser preventiva e pontual; aos 45 o foco costuma ser repor estrutura e firmeza. O que define é a consulta.' },
      { q: 'Dói?', a: 'Usamos anestésico tópico e produtos com anestésico na fórmula. A maior parte das pacientes descreve como um incômodo suportável.' },
      { q: 'Biomédica pode fazer harmonização facial?', a: 'Sim. O biomédico com habilitação em Biomedicina Estética, registrado no Conselho Regional de Biomedicina, tem respaldo do Conselho Federal de Biomedicina (CFBM) para realizar procedimentos estéticos injetáveis não cirúrgicos.' },
    ],
    relacionados: ['preenchimento-labial', 'toxina-botulinica', 'bioestimuladores-de-colageno'],
    artigos: ['harmonizacao-facial-natural', 'como-escolher-profissional-estetica-injetavel'],
  },
  {
    slug: 'preenchimento-com-acido-hialuronico',
    ativo: false,   // dividido em preenchimento labial, olheiras e bigode chinês (27/11/2026)
    categoria: 'facial',
    pilar: 'reestruturacao',
    profissional: 'girlane',
    nome: 'Preenchimento com ácido hialurônico',
    curto: 'Volume e suporte onde o rosto perdeu estrutura.',   // frase curta da página Serviços
    h1: 'Preenchimento com ácido hialurônico em Joinville',
    seoTitle: 'Preenchimento com ácido hialurônico em Joinville',
    metaDescription: 'Preenchimento com ácido hialurônico em Joinville: lábios, olheiras, mandíbula, queixo e malar. Consulta com a biomédica esteta Dra. Girlane Ferreira.',
    resumo: 'O preenchimento com ácido hialurônico repõe volume e devolve suporte a áreas do rosto que perderam estrutura, como malar, mandíbula, queixo, olheiras e lábios. O efeito é imediato e dura, em média, de 6 a 18 meses, dependendo da área e do produto. O ácido hialurônico pode ser dissolvido com hialuronidase se for preciso.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'O ácido hialurônico é uma substância que o próprio corpo produz. Nos preenchedores, ele vem em forma de gel com densidades diferentes: os mais firmes servem para dar estrutura (mandíbula, queixo, malar) e os mais macios para áreas delicadas (lábios, olheiras).',
      'A escolha do produto importa tanto quanto a técnica. Um gel feito para lábios não sustenta uma mandíbula, e um gel estruturante não deve ir para a olheira.',
      'Uma vantagem do ácido hialurônico em relação a outros preenchedores é que ele é reversível. Se algo não ficar como planejado, existe uma enzima (hialuronidase) que dissolve o produto.',
    ],
    indicacoes: ['Lábios finos ou com perda de contorno', 'Olheiras profundas (sulco lacrimal)', 'Mandíbula e queixo pouco definidos', 'Perda de volume nas maçãs do rosto', 'Sulco nasogeniano e "bigode chinês" marcados por perda de suporte'],
    etapas: [
      { titulo: 'Consulta', texto: 'Análise de proporções e da causa do sulco ou da falta de volume. Muitas vezes o sulco é tratado repondo suporte em outra área.' },
      { titulo: 'Escolha do produto', texto: 'Definimos a densidade do gel e a técnica (agulha ou cânula) para cada área.' },
      { titulo: 'Aplicação', texto: 'Assepsia, anestesia e aplicação em pequenos volumes, conferindo o resultado durante o procedimento.' },
      { titulo: 'Acompanhamento', texto: 'Entre 15 e 30 dias, quando o produto já assentou.' },
    ],
    dados: { duracao: '30 a 60 minutos', sessoes: 'Normalmente uma, com acompanhamento para ajuste', recuperacao: 'Inchaço leve por 2 a 5 dias; lábios podem inchar mais', resultado: 'Imediato, final em cerca de 15 dias', durabilidade: 'De 6 a 18 meses, conforme área, produto e metabolismo' },
    contraindicacoes: ['Gestação e amamentação', 'Herpes ativo (no caso dos lábios)', 'Infecção na região', 'Uso recente de anticoagulantes sem orientação médica', 'Doenças autoimunes descompensadas'],
    cuidados: ['Evitar maquiagem por 12 horas', 'Evitar calor intenso, sauna e exercício pesado por 48 horas', 'Não pressionar nem massagear sem orientação', 'Avisar a clínica imediatamente em caso de dor intensa ou pele esbranquiçada ou arroxeada'],
    faqs: [
      { q: 'Quanto tempo dura o preenchimento com ácido hialurônico?', a: 'Em geral de 6 a 18 meses. Lábios, por terem muito movimento, costumam durar menos. Áreas de estrutura, como mandíbula e queixo, costumam durar mais.' },
      { q: 'O preenchimento pode ser desfeito?', a: 'Sim. O ácido hialurônico pode ser dissolvido com hialuronidase, aplicada por profissional habilitado.' },
      { q: 'Preenchimento labial fica exagerado?', a: 'Fica quando o volume é desproporcional ao rosto. A gente prefere hidratar e contornar em pequenas quantidades e avaliar no acompanhamento antes de acrescentar.' },
      { q: 'Preenchimento de olheira funciona para qualquer olheira?', a: 'Não. Funciona para a olheira de sulco, causada por perda de volume. Olheira de pigmento ou de vasinhos precisa de outro tratamento. A consulta define isso.' },
    ],
    relacionados: ['harmonizacao-facial', 'bioestimuladores-de-colageno', 'toxina-botulinica'],
    artigos: ['toxina-botulinica-ou-preenchimento', 'envelhecimento-facial-camadas'],
  },
  {
    slug: 'toxina-botulinica',
    ativo: true,
    categoria: 'facial',
    pilar: 'pelequeseve',
    profissional: 'girlane',
    nome: 'Toxina botulínica',
    curto: 'Suaviza as rugas de expressão da testa e ao redor dos olhos.',   // frase curta da página Serviços
    h1: 'Botox',
    subtitulo: 'Toxina botulínica',
    casosMax: 6,   // seis casos de antes e depois
    seoTitle: 'Botox em Joinville: toxina botulínica | Girlane Ferreira',
    metaDescription: 'Botox em Joinville para rugas da testa, entre as sobrancelhas e pés de galinha, com aplicação que preserva a expressão. Com a Dra. Girlane Ferreira.',
    resumo: 'A toxina botulínica, conhecida como botox, relaxa músculos da expressão e suaviza rugas dinâmicas da testa, da região entre as sobrancelhas e dos pés de galinha. O efeito começa entre 3 e 7 dias, fica completo em cerca de 15 dias e dura em média de 4 a 6 meses. Bem dosada, preserva a expressão.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'A ruga entre as sobrancelhas que faz você parecer brava sem estar. As linhas da testa que continuam lá com o rosto parado. Os pés de galinha que aparecem em toda foto sorrindo. Quase todas nascem do mesmo movimento, repetido milhares de vezes por dia.',
      'A toxina botulínica é um medicamento que bloqueia por um tempo a comunicação entre o nervo e o músculo. O músculo contrai menos, a pele para de dobrar sempre no mesmo lugar e as linhas suavizam. Bem dosada, tira o ar de cansaço e mantém o seu jeito de sorrir e de olhar.',
      'Cada rosto tem uma força muscular diferente. Por isso o atendimento é personalizado: planejamos a aplicação na consulta, olhando você em movimento, e não seguindo uma tabela de pontos.',
      '"Botox" é o nome de uma das marcas. Existem outras aprovadas pela Anvisa, e todas têm o mesmo princípio.',
    ],
    indicacoes: ['Rugas horizontais da testa', 'Linhas entre as sobrancelhas (glabela)', 'Pés de galinha', 'Prevenção de rugas em quem franze muito', 'Sorriso gengival e bruxismo (após consulta)'],
    etapas: [
      { titulo: 'Consulta', texto: 'Observamos o rosto em movimento para mapear a força de cada músculo.' },
      { titulo: 'Aplicação', texto: 'Microinjeções com agulha muito fina. Leva de 10 a 20 minutos.' },
      { titulo: 'Acompanhamento', texto: 'Em 15 dias, para conferir o resultado e fazer ajuste fino se necessário.' },
    ],
    dados: { duracao: '15 a 30 minutos', sessoes: 'Uma, com acompanhamento em 15 dias', recuperacao: 'Imediata; pequenas pápulas somem em minutos', resultado: 'Começa em 3 a 7 dias, completo em cerca de 15', durabilidade: 'Em média de 4 a 6 meses' },
    contraindicacoes: ['Gestação e amamentação', 'Doenças neuromusculares, como miastenia gravis', 'Infecção no local', 'Uso de alguns antibióticos (aminoglicosídeos) sem consulta'],
    cuidados: ['Ficar em pé ou sentada por 4 horas', 'Não massagear a região no dia', 'Evitar exercício físico intenso nas primeiras 24 horas', 'Não deitar de bruços na primeira noite'],
    faqs: [
      { q: 'Botox deixa o rosto parado?', a: 'Só quando a dose ou o ponto de aplicação não respeitam a sua musculatura. A técnica que a gente usa busca suavizar a ruga mantendo movimento.' },
      { q: 'Com que frequência preciso reaplicar?', a: 'Em média a cada 4 a 6 meses. Com o tempo e a regularidade, algumas pessoas passam a precisar de menos produto.' },
      { q: 'Quem faz botox desde cedo envelhece melhor?', a: 'A toxina reduz a formação de rugas marcadas pelo movimento repetido, por isso é usada como prevenção. Ela não trata flacidez nem perda de volume, que pedem outros tratamentos.' },
      { q: 'Posso fazer botox e preenchimento no mesmo dia?', a: 'Muitas vezes sim, dependendo das áreas. Isso é decidido no plano de tratamento.' },
    ],
    relacionados: ['botox-para-suor-excessivo', 'bigode-chines', 'harmonizacao-facial'],
    artigos: ['toxina-botulinica-ou-preenchimento'],
  },
  {
    slug: 'bioestimuladores-de-colageno',
    ativo: true,
    categoria: 'facial',
    pilar: 'pelequetoca',
    profissional: 'girlane',
    casosMax: 3,
    nome: 'Estímulo de colágeno',   // antes "Bioestimuladores de colágeno"; o endereço da página continua o mesmo
    curto: 'Estimula o seu próprio colágeno para devolver firmeza.',   // frase curta da página Serviços
    h1: 'Estímulo de colágeno em Joinville',
    seoTitle: 'Estímulo de colágeno (bioestimulador) em Joinville | Girlane Ferreira',
    metaDescription: 'Estímulo de colágeno com bioestimuladores em Joinville para flacidez do rosto, pescoço e corpo. Resultado gradual e natural, com a biomédica esteta Dra. Girlane Ferreira.',
    resumo: 'Bioestimuladores de colágeno são substâncias injetáveis, como o ácido poli-L-lático e a hidroxiapatita de cálcio, que estimulam o corpo a produzir colágeno novo. Tratam flacidez e perda de firmeza com resultado gradual, que aparece entre 30 e 90 dias e pode durar de 12 a 24 meses.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'A partir dos 25 anos o corpo produz cerca de 1% menos colágeno por ano, e na menopausa essa perda acelera. A pele fica mais fina e perde firmeza.',
      'O bioestimulador não preenche. Ele provoca uma resposta do próprio organismo, que fabrica colágeno novo ao redor das partículas aplicadas. Por isso o resultado é lento e natural: ninguém acorda diferente no dia seguinte.',
      'É o tratamento central do pilar "pele que toca" do nosso método, e costuma ser combinado com reposição de estrutura e cuidados de superfície.',
    ],
    indicacoes: ['Flacidez leve a moderada no rosto', 'Pele fina e sem densidade', 'Flacidez no pescoço, colo e braços', 'Flacidez de abdome e glúteos', 'Prevenção da perda de firmeza a partir dos 30 anos'],
    etapas: [
      { titulo: 'Consulta', texto: 'Grau de flacidez, espessura da pele e áreas prioritárias.' },
      { titulo: 'Aplicação', texto: 'Produto diluído aplicado com cânula ou agulha, em plano específico para cada área.' },
      { titulo: 'Intervalo', texto: 'Normalmente 2 a 3 sessões com intervalo de 30 a 60 dias.' },
      { titulo: 'Manutenção', texto: 'Uma sessão por ano costuma manter o resultado.' },
    ],
    dados: { duracao: '40 a 60 minutos', sessoes: 'Em geral 2 a 3', recuperacao: 'Inchaço leve por 1 a 3 dias', resultado: 'Progressivo, visível entre 30 e 90 dias', durabilidade: 'De 12 a 24 meses, com manutenção' },
    contraindicacoes: ['Gestação e amamentação', 'Doenças autoimunes ativas', 'Infecção ou inflamação na área', 'Tendência a queloide (avaliar)'],
    cuidados: ['Massagear a região conforme orientação (no caso do ácido poli-L-lático)', 'Evitar calor intenso por 48 horas', 'Manter boa hidratação e alimentação com proteína', 'Protetor solar diário'],
    faqs: [
      { q: 'Em quanto tempo vejo o resultado do bioestimulador?', a: 'Os primeiros sinais aparecem por volta de 30 dias, e o resultado mais evidente entre 60 e 90 dias, porque depende da produção de colágeno pelo seu corpo.' },
      { q: 'Bioestimulador engorda o rosto?', a: 'Não. Ele não adiciona volume como um preenchedor. Melhora a densidade e a firmeza da pele.' },
      { q: 'Qual a diferença entre Sculptra e Radiesse?', a: 'São marcas de substâncias diferentes: ácido poli-L-lático e hidroxiapatita de cálcio. Ambas estimulam colágeno, com comportamentos e indicações um pouco diferentes. A escolha é feita na consulta.' },
    ],
    relacionados: ['skinbooster', 'harmonizacao-facial', 'nutricao-estetica'],
    artigos: ['bioestimuladores-de-colageno-como-funcionam', 'envelhecimento-facial-camadas'],
  },
  {
    slug: 'skinbooster',
    ativo: true,
    categoria: 'facial',
    pilar: 'pelequeseve',
    profissional: 'girlane',
    nome: 'Skinbooster',
    curto: 'Hidratação profunda para uma pele com mais viço.',   // frase curta da página Serviços
    h1: 'Skinbooster em Joinville',
    seoTitle: 'Skinbooster em Joinville | Clínica Girlane Ferreira',
    metaDescription: 'Skinbooster em Joinville para pele desidratada, sem viço e com linhas finas. Hidratação injetável com ácido hialurônico, com a Dra. Girlane Ferreira.',
    resumo: 'Skinbooster é a aplicação de microgotas de ácido hialurônico fluido na pele para hidratar de dentro para fora. Melhora viço, textura e linhas finas sem mudar o volume do rosto. O protocolo costuma ter 2 ou 3 sessões com intervalo de 30 dias.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'Diferente do preenchimento, o skinbooster não serve para dar forma. O ácido hialurônico usado é bem fluido e vai em pequenas quantidades espalhadas pela pele, como uma rede de hidratação.',
      'Funciona bem em quem sente a pele opaca mesmo com bons cosméticos, e em áreas como pescoço, colo e mãos.',
    ],
    indicacoes: ['Pele desidratada e opaca', 'Linhas finas na bochecha e ao redor dos olhos', 'Pescoço, colo e mãos com aspecto envelhecido', 'Preparação da pele antes de eventos'],
    etapas: [
      { titulo: 'Consulta', texto: 'Análise de textura, hidratação e linhas finas.' },
      { titulo: 'Aplicação', texto: 'Microinjeções ou cânula, com anestésico tópico.' },
      { titulo: 'Protocolo', texto: '2 a 3 sessões com intervalo de cerca de 30 dias.' },
    ],
    dados: { duracao: '30 a 45 minutos', sessoes: '2 a 3', recuperacao: 'Pequenas pápulas por algumas horas; roxinhos ocasionais', resultado: 'Melhora em 2 a 3 semanas', durabilidade: 'Cerca de 6 a 9 meses, com manutenção' },
    contraindicacoes: ['Gestação e amamentação', 'Infecção ou acne inflamada na área', 'Herpes ativo'],
    cuidados: ['Sem maquiagem por 12 horas', 'Evitar sol e calor por 48 horas', 'Protetor solar diário'],
    faqs: [
      { q: 'Skinbooster é igual a preenchimento?', a: 'Não. Usa ácido hialurônico mais fluido, em pequenas doses, para hidratar e melhorar a qualidade da pele. Não muda o contorno do rosto.' },
      { q: 'Posso fazer skinbooster antes de um evento?', a: 'Pode, mas o ideal é fazer pelo menos 3 semanas antes, para as pápulas e eventuais roxos sumirem e a pele responder.' },
    ],
    relacionados: ['bioestimuladores-de-colageno', 'tratamento-de-manchas', 'microagulhamento'],
    artigos: ['envelhecimento-facial-camadas'],
  },
  {
    slug: 'tratamento-de-manchas',
    ativo: true,
    categoria: 'facial',
    pilar: 'pelequeseve',
    profissional: 'girlane',
    nome: 'Tratamento de manchas e melasma',
    curto: 'Tom de pele mais uniforme, com constância e proteção.',   // frase curta da página Serviços
    h1: 'Tratamento de manchas e melasma em Joinville',
    seoTitle: 'Tratamento de melasma e manchas em Joinville',
    metaDescription: 'Tratamento de melasma e manchas em Joinville com peelings, microagulhamento e manutenção. Consulta com a biomédica esteta Dra. Girlane Ferreira.',
    resumo: 'Manchas e melasma são tratados com uma combinação de peelings químicos, microagulhamento, ativos clareadores e proteção solar rigorosa. O melasma não tem cura definitiva, mas pode ser controlado. O tratamento é feito em etapas e exige manutenção, porque calor, sol e hormônios fazem a mancha voltar.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'Nem toda mancha é melasma. Manchas de sol (melanoses), marcas de acne (hipercromia pós-inflamatória) e melasma têm causas diferentes e respondem a tratamentos diferentes.',
      'O melasma é crônico: piora com sol, calor, luz visível e alterações hormonais. Tratamento agressivo demais costuma piorar a mancha. Aqui a gente trabalha com constância e controle, não com promessa de sumir em uma sessão.',
    ],
    indicacoes: ['Melasma', 'Manchas de sol no rosto, colo e mãos', 'Manchas de acne', 'Tom de pele irregular'],
    etapas: [
      { titulo: 'Diagnóstico da mancha', texto: 'Consulta para identificar o tipo de mancha, fototipo, histórico hormonal e hábitos de exposição.' },
      { titulo: 'Preparo da pele', texto: 'Rotina domiciliar com clareadores e proteção solar por algumas semanas.' },
      { titulo: 'Sessões', texto: 'Peelings e/ou microagulhamento com ativos, em intervalos definidos no plano.' },
      { titulo: 'Manutenção', texto: 'Rotina de longo prazo e sessões espaçadas para controlar recidivas.' },
    ],
    dados: { duracao: '30 a 60 minutos', sessoes: 'Em geral de 4 a 8, conforme o caso', recuperacao: 'Vermelhidão e descamação leve por alguns dias', resultado: 'Gradual, ao longo de semanas', durabilidade: 'Depende da manutenção e da proteção solar' },
    contraindicacoes: ['Gestação (alguns ativos)', 'Pele com lesões ativas ou queimadura de sol', 'Uso recente de isotretinoína (avaliar)', 'Herpes ativo'],
    cuidados: ['Protetor solar com cor, reaplicado ao longo do dia', 'Evitar calor direto no rosto (fogão, sauna, secador próximo)', 'Não arrancar a pele que descama', 'Seguir a rotina domiciliar'],
    faqs: [
      { q: 'Melasma tem cura?', a: 'Não existe cura definitiva, mas existe controle. Com tratamento e manutenção, a maioria das pacientes consegue clarear bastante e manter a pele estável.' },
      { q: 'Por que o melasma volta?', a: 'Porque os gatilhos continuam: sol, luz visível, calor e hormônios. Por isso a fase de manutenção é parte do tratamento.' },
      { q: 'Laser é melhor para melasma?', a: 'Nem sempre. Alguns lasers e luzes podem piorar o melasma por gerar calor. Cada caso precisa de consulta.' },
    ],
    relacionados: ['microagulhamento', 'skinbooster', 'nutricao-estetica'],
    artigos: ['melasma-por-que-volta'],
  },
  {
    slug: 'microagulhamento',
    ativo: true,
    categoria: 'facial',
    pilar: 'pelequeseve',
    profissional: 'girlane',
    nome: 'Microagulhamento',
    curto: 'Textura, poros e cicatrizes de acne com indução de colágeno.',   // frase curta da página Serviços
    h1: 'Microagulhamento em Joinville',
    seoTitle: 'Microagulhamento em Joinville | Clínica Girlane Ferreira',
    metaDescription: 'Microagulhamento em Joinville para cicatrizes de acne, poros dilatados, textura e manchas. Indução de colágeno com protocolo individual. Agende sua consulta.',
    resumo: 'Microagulhamento é uma técnica de indução de colágeno feita com microagulhas que criam microcanais na pele. Melhora cicatrizes de acne, poros, textura e manchas, e aumenta a absorção de ativos aplicados na sessão. O protocolo costuma ter de 3 a 6 sessões, com intervalo de 30 dias.',
    procedimentoTipo: 'NoninvasiveProcedure',
    oQueE: [
      'As microlesões controladas ativam a cicatrização da pele, que responde produzindo colágeno e elastina. Ao mesmo tempo, os microcanais deixam ativos (como clareadores e fatores de crescimento) chegarem mais fundo.',
      'A profundidade das agulhas muda conforme o objetivo: mais superficial para viço e manchas, mais profunda para cicatrizes.',
    ],
    indicacoes: ['Cicatrizes de acne', 'Poros dilatados', 'Textura irregular', 'Manchas (associado a ativos)', 'Estrias'],
    etapas: [
      { titulo: 'Consulta', texto: 'Definição da profundidade e dos ativos.' },
      { titulo: 'Sessão', texto: 'Anestésico tópico, microagulhamento e aplicação de ativos.' },
      { titulo: 'Protocolo', texto: '3 a 6 sessões com intervalo de 30 dias.' },
    ],
    dados: { duracao: '45 a 60 minutos', sessoes: '3 a 6', recuperacao: 'Vermelhidão de 1 a 3 dias', resultado: 'Progressivo, a partir de 30 dias', durabilidade: 'Duradouro, com manutenção' },
    contraindicacoes: ['Acne inflamada ativa', 'Herpes ativo', 'Uso recente de isotretinoína', 'Tendência a queloide', 'Gestação (avaliar ativos)'],
    cuidados: ['Sem maquiagem por 24 horas', 'Sem sol por 7 dias e protetor solar rigoroso', 'Não usar ácidos em casa até liberação'],
    faqs: [
      { q: 'Microagulhamento resolve cicatriz de acne?', a: 'Melhora bastante, principalmente cicatrizes mais rasas. Cicatrizes profundas podem precisar de técnicas combinadas.' },
      { q: 'Quantos dias fico vermelha?', a: 'Em geral de 1 a 3 dias, dependendo da profundidade usada.' },
    ],
    relacionados: ['tratamento-de-manchas', 'skinbooster', 'bioestimuladores-de-colageno'],
    artigos: ['melasma-por-que-volta'],
  },

  // ===================================================== CORPO
  {
    slug: 'drenagem-linfatica',
    ativo: true,
    categoria: 'corporal',
    pilar: null,
    profissional: 'diva',
    nome: 'Drenagem linfática',
    curto: 'Para inchaço, retenção de líquido e pernas pesadas.',   // frase curta da página Serviços
    h1: 'Drenagem linfática em Joinville',
    seoTitle: 'Drenagem linfática em Joinville | Clínica Girlane Ferreira',
    metaDescription: 'Drenagem linfática manual em Joinville para retenção de líquido, inchaço e pós-procedimento estético. Feita pela esteticista Diva na Clínica Girlane Ferreira.',
    resumo: 'Drenagem linfática é uma massagem com movimentos lentos, leves e rítmicos que estimula o sistema linfático a eliminar o excesso de líquido. Reduz inchaço e sensação de peso nas pernas e ajuda na recuperação de procedimentos estéticos. As sessões duram cerca de 60 minutos.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'Diferente da massagem relaxante ou modeladora, a drenagem usa pressão suave e segue o caminho da linfa até os gânglios. Força demais atrapalha.',
      'É indicada tanto para quem sente o corpo inchado no fim do dia quanto para quem fez procedimentos e quer desinchar com mais conforto.',
    ],
    indicacoes: ['Retenção de líquido e inchaço', 'Pernas pesadas no fim do dia', 'Pós-procedimentos estéticos (com liberação)', 'Período pré-menstrual', 'Gestação (com liberação do obstetra)'],
    etapas: [
      { titulo: 'Conversa inicial', texto: 'Histórico de saúde e objetivo.' },
      { titulo: 'Sessão', texto: 'Cerca de 60 minutos de manobras manuais.' },
      { titulo: 'Frequência', texto: 'De 1 a 3 vezes por semana, conforme o objetivo.' },
    ],
    dados: { duracao: 'Cerca de 60 minutos', sessoes: 'Pacotes conforme objetivo', recuperacao: 'Nenhuma', resultado: 'Sensação de leveza logo após', durabilidade: 'Melhor com regularidade e hidratação' },
    contraindicacoes: ['Trombose venosa profunda', 'Infecções agudas e febre', 'Insuficiência cardíaca descompensada', 'Câncer em tratamento sem liberação médica'],
    cuidados: ['Beber água ao longo do dia', 'Reduzir excesso de sal'],
    faqs: [
      { q: 'Drenagem linfática emagrece?', a: 'Não. Ela reduz líquido retido, o que diminui medidas e inchaço, mas não elimina gordura.' },
      { q: 'Quantas sessões preciso?', a: 'Depende do objetivo. Para inchaço do dia a dia, uma vez por semana já ajuda. No pós-procedimento, a frequência é maior.' },
    ],
    relacionados: ['massagem-modeladora', 'nutricao-estetica'],
    artigos: [],
  },
  {
    slug: 'massagem-modeladora',
    ativo: true,
    categoria: 'corporal',
    pilar: null,
    profissional: 'diva',
    nome: 'Massagem modeladora',
    curto: 'Circulação ativa e cuidado com o contorno do corpo.',   // frase curta da página Serviços
    h1: 'Massagem modeladora em Joinville',
    seoTitle: 'Massagem modeladora em Joinville | Clínica Girlane Ferreira',
    metaDescription: 'Massagem modeladora em Joinville para contorno corporal, celulite e circulação. Com a esteticista Diva, na Clínica Girlane Ferreira.',
    resumo: 'A massagem modeladora usa manobras firmes e rápidas para ativar a circulação, melhorar a aparência da celulite e ajudar no contorno do corpo. Funciona melhor dentro de um plano com alimentação e atividade física, em sessões de 50 a 60 minutos, de uma a três vezes por semana.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'É uma massagem de pressão mais intensa, feita principalmente em abdome, flancos, coxas e glúteos.',
      'Sozinha ela não faz milagre, e a gente prefere dizer isso logo. Combinada com nutrição e treino, ajuda a acelerar a mudança de contorno e melhora a textura da pele.',
    ],
    indicacoes: ['Aparência de celulite', 'Contorno corporal', 'Sensação de corpo "pesado"', 'Complemento a planos de emagrecimento'],
    etapas: [
      { titulo: 'Consulta', texto: 'Medidas corporais e objetivo.' },
      { titulo: 'Sessões', texto: '50 a 60 minutos, 1 a 3 vezes por semana.' },
    ],
    dados: { duracao: '50 a 60 minutos', sessoes: 'Pacotes de 8 a 10 sessões', recuperacao: 'Nenhuma', resultado: 'Progressivo', durabilidade: 'Depende dos hábitos' },
    contraindicacoes: ['Trombose ou varizes importantes', 'Gestação', 'Inflamação ou feridas na região', 'Fragilidade capilar acentuada'],
    cuidados: ['Hidratação', 'Atividade física regular'],
    faqs: [
      { q: 'Massagem modeladora elimina gordura?', a: 'Não elimina gordura por si só. Ela melhora circulação, textura e contorno, e potencializa o resultado de alimentação e exercício.' },
      { q: 'Massagem modeladora dói?', a: 'É firme. A pressão é ajustada ao seu limite durante a sessão.' },
    ],
    relacionados: ['drenagem-linfatica', 'nutricao-estetica', 'bioestimuladores-de-colageno'],
    artigos: [],
  },

  // ===================================================== NUTRIÇÃO
  // Serviços do Hericles Ferreira (nutricionista). Textos adaptados do site dele
  // (nutrihericles.com.br, repositório hericlesnutricionista-site), em 27/11/2026.
  // Ele deve revisar antes de publicar.
  {
    slug: 'emagrecimento',
    ativo: true,
    categoria: 'nutricao',
    pilar: null,
    profissional: 'hericles',
    nome: 'Emagrecimento',
    curto: 'Perder gordura com estratégia, sem dieta maluca.',   // frase curta da página Serviços
    h1: 'Nutricionista para emagrecimento em Joinville',
    seoTitle: 'Nutricionista para emagrecimento em Joinville',
    metaDescription: 'Acompanhamento nutricional para emagrecimento em Joinville com o nutricionista Hericles Ferreira: plano alimentar adaptado à sua rotina e check-ins semanais.',
    resumo: 'Emagrecer não precisa significar cortar tudo o que você gosta. Na Clínica Girlane Ferreira, em Joinville, o nutricionista Hericles Ferreira monta um plano alimentar a partir da sua rotina, das suas preferências e do seu histórico, com acompanhamento semanal para ajustar o caminho.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'O acompanhamento considera sua rotina, preferências, histórico e objetivos para planejar mudanças que façam sentido na vida real. A ideia é reduzir gordura corporal sem transformar cada refeição em uma lista de proibições.',
      'Não existe uma proibição universal de arroz, pão ou da vida social. O planejamento pode acomodar alimentos de que você gosta e ocasiões sociais, considerando quantidades, frequência e as suas necessidades.',
    ],
    indicacoes: ['Reduzir gordura corporal com estratégia', 'Quem já tentou dietas restritivas e não conseguiu manter', 'Emagrecer preservando massa muscular', 'Organizar a alimentação para a rotina real', 'Apoio aos tratamentos corporais da clínica'],
    etapas: [
      { titulo: 'Consulta', texto: 'Histórico, alimentação, rotina, dificuldades e medidas.' },
      { titulo: 'Plano alimentar', texto: 'Plano personalizado em até 72 horas, com acesso ao aplicativo Dietitian.' },
      { titulo: 'Acompanhamento', texto: 'Check-ins semanais e suporte pelo WhatsApp para ajustar a estratégia.' },
    ],
    dados: { duracao: '', sessoes: 'Consulta (presencial na clínica ou on-line) e acompanhamento semanal', recuperacao: 'Não se aplica', resultado: 'Progressivo', durabilidade: 'Depende da manutenção dos hábitos' },
    contraindicacoes: [],
    cuidados: [],
    faqs: [
      { q: 'Preciso passar fome para emagrecer?', a: 'Não. O plano considera saciedade, preferências e adequação energética, para buscar uma estratégia que você consiga manter.' },
      { q: 'Existe acompanhamento depois da consulta?', a: 'Sim. O acompanhamento inclui check-ins semanais, orientações e ajustes conforme a sua evolução e o plano contratado.' },
      { q: 'É preciso cortar arroz, pão ou sair da vida social?', a: 'Não. O planejamento pode incluir alimentos de que você gosta e ocasiões sociais, ajustando quantidades e frequência.' },
    ],
    relacionados: ['hipertrofia', 'nutricao-comportamental', 'nutricao-estetica'],
    artigos: [],
  },
  {
    slug: 'hipertrofia',
    ativo: true,
    categoria: 'nutricao',
    pilar: null,
    profissional: 'hericles',
    nome: 'Hipertrofia',
    curto: 'Ganho de massa muscular com alimentação ajustada aos treinos.',   // frase curta da página Serviços
    h1: 'Nutrição para hipertrofia e ganho de massa muscular em Joinville',
    seoTitle: 'Nutricionista para hipertrofia em Joinville',
    metaDescription: 'Nutrição para hipertrofia e ganho de massa muscular em Joinville com o nutricionista Hericles Ferreira: estratégia ajustada aos treinos, à rotina e à composição corporal.',
    resumo: 'Hipertrofia é o ganho de massa muscular, e a alimentação é parte central desse processo. Na Clínica Girlane Ferreira, em Joinville, o nutricionista Hericles Ferreira ajusta energia e nutrientes aos seus treinos, à sua rotina e ao seu objetivo, com metas realistas e acompanhamento da evolução.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'O planejamento ajusta a ingestão de energia e de nutrientes de acordo com os seus objetivos e as suas necessidades individuais, considerando intensidade e frequência dos treinos, rotina e preferências alimentares.',
      'A estratégia pode ser direcionada para ganho de massa muscular (bulking) ou para redução de gordura preservando músculo (cutting), sem extremismos e com adaptações conforme a sua resposta.',
    ],
    indicacoes: ['Ganhar massa muscular', 'Recomposição corporal (perder gordura e ganhar músculo)', 'Quem está começando a musculação', 'Quem já treina e não vê evolução', 'Organizar as refeições em torno dos treinos'],
    etapas: [
      { titulo: 'Consulta', texto: 'Rotina de treinos, alimentação, objetivos e medidas.' },
      { titulo: 'Plano alimentar', texto: 'Energia e nutrientes ajustados ao seu objetivo, em até 72 horas.' },
      { titulo: 'Acompanhamento', texto: 'Evolução física, adesão e ajustes da estratégia.' },
    ],
    dados: { duracao: '', sessoes: 'Consulta (presencial na clínica ou on-line) e acompanhamento semanal', recuperacao: 'Não se aplica', resultado: 'Progressivo', durabilidade: 'Depende da manutenção dos hábitos e dos treinos' },
    contraindicacoes: [],
    cuidados: [],
    faqs: [
      { q: 'Preciso usar whey para ganhar massa muscular?', a: 'Não necessariamente. A necessidade de suplementos depende da sua alimentação, da rotina e da análise individual.' },
      { q: 'Atende quem está começando a musculação?', a: 'Sim. A estratégia é adaptada tanto a quem está começando quanto a quem já treina com regularidade.' },
    ],
    relacionados: ['nutricao-esportiva', 'emagrecimento', 'nutricao-estetica'],
    artigos: [],
  },
  {
    slug: 'nutricao-esportiva',
    ativo: true,
    categoria: 'nutricao',
    pilar: null,
    profissional: 'hericles',
    nome: 'Nutrição esportiva',
    curto: 'Alimentação alinhada aos seus treinos e objetivos.',   // frase curta da página Serviços
    h1: 'Nutricionista esportivo em Joinville',
    seoTitle: 'Nutricionista esportivo em Joinville | Nutrição esportiva',
    metaDescription: 'Nutrição esportiva em Joinville com o nutricionista Hericles Ferreira: alimentação alinhada aos treinos, composição corporal e praticidade para quem treina.',
    resumo: 'Nutrição esportiva é o planejamento da alimentação para quem treina, alinhado aos seus treinos e objetivos. Na Clínica Girlane Ferreira, em Joinville, o nutricionista Hericles Ferreira considera intensidade e frequência dos exercícios, rotina e preferências alimentares, e acompanha a sua composição corporal ao longo do processo.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'Nutrição esportiva vai além dos suplementos. Antes de pensar em produtos, olhamos o conjunto da alimentação: energia, proteínas, carboidratos, gorduras, hidratação e distribuição das refeições.',
      'As refeições e as alternativas são planejadas para conciliar alimentação, treino, trabalho e vida social. O atendimento não é só para atletas: quem pratica atividade física e quer melhorar a alimentação e a composição corporal também se beneficia.',
    ],
    indicacoes: ['Quem treina e quer melhorar o desempenho', 'Composição corporal', 'Alimentação antes e depois do treino', 'Rotina corrida com treinos', 'Dúvidas sobre suplementos'],
    etapas: [
      { titulo: 'Consulta', texto: 'Alimentação, rotina de treinos, objetivos e medidas.' },
      { titulo: 'Plano alimentar', texto: 'Refeições organizadas em torno dos treinos, em até 72 horas.' },
      { titulo: 'Acompanhamento', texto: 'Revisão da adesão, dos treinos e da evolução corporal.' },
    ],
    dados: { duracao: '', sessoes: 'Consulta (presencial na clínica ou on-line) e acompanhamento semanal', recuperacao: 'Não se aplica', resultado: 'Progressivo', durabilidade: 'Depende da manutenção dos hábitos e dos treinos' },
    contraindicacoes: [],
    cuidados: [],
    faqs: [
      { q: 'O atendimento é apenas para atletas?', a: 'Não. Quem pratica atividade física e quer melhorar a alimentação e a composição corporal também pode se beneficiar.' },
      { q: 'Vou precisar tomar suplementos?', a: 'Depende. Antes de qualquer produto, olhamos o conjunto da alimentação; o suplemento só entra se fizer sentido para o seu caso.' },
    ],
    relacionados: ['hipertrofia', 'emagrecimento', 'nutricao-estetica'],
    artigos: [],
  },
  {
    slug: 'nutricao-estetica',
    ativo: true,
    categoria: 'nutricao',
    pilar: null,
    profissional: 'hericles',
    nome: 'Nutrição estética',
    curto: 'A pele também se cuida por dentro.',   // frase curta da página Serviços
    h1: 'Nutricionista em Joinville: nutrição estética',
    seoTitle: 'Nutricionista em Joinville | Nutrição estética',
    metaDescription: 'Nutricionista em Joinville com foco em nutrição estética: pele, envelhecimento, composição corporal e emagrecimento. Clínica Girlane Ferreira.',
    resumo: 'Nutrição estética é o acompanhamento nutricional voltado para pele, composição corporal e envelhecimento saudável. Na Clínica Girlane Ferreira, em Joinville, o nutricionista trabalha junto com os tratamentos faciais e corporais, ajustando proteína, micronutrientes e hábitos que interferem no colágeno, na inflamação e no peso.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'Colágeno precisa de matéria-prima: proteína, vitamina C, zinco, entre outros. Açúcar em excesso, álcool, sono ruim e dietas muito restritivas aceleram o envelhecimento da pele.',
      'Por isso a nutrição faz parte do plano de tratamento, e não é um serviço à parte. Quem faz bioestimulador e come pouca proteína, por exemplo, tende a responder pior.',
    ],
    indicacoes: ['Emagrecimento com preservação de massa magra', 'Pele opaca, acne ou envelhecimento precoce', 'Ganho de massa muscular', 'Menopausa e mudanças de composição corporal', 'Apoio a tratamentos estéticos faciais e corporais'],
    etapas: [
      { titulo: 'Consulta', texto: 'Anamnese, hábitos, exames e análise de composição corporal.' },
      { titulo: 'Plano alimentar', texto: 'Plano individual, possível de seguir na sua rotina.' },
      { titulo: 'Acompanhamento', texto: 'Ajustes do plano ao longo do tempo.' },
    ],
    dados: { duracao: 'Consulta de cerca de 60 minutos', sessoes: 'Consulta e acompanhamento', recuperacao: 'Não se aplica', resultado: 'Progressivo', durabilidade: 'Depende da manutenção dos hábitos' },
    contraindicacoes: [],
    cuidados: [],
    faqs: [
      { q: 'Alimentação interfere no envelhecimento da pele?', a: 'Sim. Proteína, vitamina C, zinco e gorduras boas participam da produção de colágeno, e o excesso de açúcar acelera a glicação, processo que deixa as fibras de colágeno mais rígidas.' },
      { q: 'Preciso tomar colágeno?', a: 'Depende da sua alimentação e do objetivo. O nutricionista avalia se faz sentido e qual tipo e dose.' },
    ],
    relacionados: ['bioestimuladores-de-colageno', 'massagem-modeladora', 'drenagem-linfatica'],
    artigos: ['envelhecimento-facial-camadas'],
  },
  {
    slug: 'nutricao-comportamental',
    ativo: true,
    categoria: 'nutricao',
    pilar: null,
    profissional: 'hericles',
    nome: 'Nutrição comportamental',
    curto: 'Uma relação mais leve com a comida.',   // frase curta da página Serviços
    h1: 'Nutrição comportamental em Joinville',
    seoTitle: 'Nutrição comportamental em Joinville',
    metaDescription: 'Nutrição comportamental em Joinville com o nutricionista Hericles Ferreira: relação com a comida, flexibilidade e estratégias que cabem na sua rotina, sem terrorismo nutricional.',
    resumo: 'Nutrição comportamental olha para além do cardápio: a sua relação com a comida, a sua rotina e os obstáculos do dia a dia. Na Clínica Girlane Ferreira, em Joinville, o nutricionista Hericles Ferreira trabalha com flexibilidade, sem proibições arbitrárias e sem terrorismo nutricional, ajustando a estratégia ao que funciona na sua vida.',
    procedimentoTipo: 'TherapeuticProcedure',
    oQueE: [
      'Antes de montar o planejamento, o nutricionista procura entender como você se alimenta, do que gosta, quais são os seus obstáculos e como funciona a sua rotina. A estratégia precisa caber na sua realidade.',
      'Sair do plano alimentar não é tratado como fracasso. Essas situações servem para identificar o que precisa mudar e construir estratégias mais viáveis, com acompanhamento e ajustes ao longo do caminho.',
    ],
    indicacoes: ['Relação difícil com a comida', 'Ciclos de dieta restritiva e recaída', 'Culpa depois de comer', 'Fome emocional e beliscos', 'Quem quer mudar hábitos de forma sustentável'],
    etapas: [
      { titulo: 'Consulta', texto: 'Histórico, rotina, hábitos, dificuldades e a sua relação com a comida.' },
      { titulo: 'Plano', texto: 'Orientações e plano alimentar flexíveis, sem proibições arbitrárias.' },
      { titulo: 'Acompanhamento', texto: 'Check-ins semanais para entender o que funcionou e ajustar.' },
    ],
    dados: { duracao: '', sessoes: 'Consulta (presencial na clínica ou on-line) e acompanhamento semanal', recuperacao: 'Não se aplica', resultado: 'Progressivo', durabilidade: 'Depende da manutenção dos hábitos' },
    contraindicacoes: [],
    cuidados: [],
    faqs: [
      { q: 'E se eu sair do plano alimentar?', a: 'Não é tratado como fracasso. Usamos essas situações para entender o que precisa mudar e criar estratégias mais viáveis para a sua rotina.' },
      { q: 'Vou ter uma lista de alimentos proibidos?', a: 'Não. O planejamento trabalha com flexibilidade, quantidades e frequência, sem proibições arbitrárias.' },
    ],
    relacionados: ['emagrecimento', 'nutricao-estetica', 'hipertrofia'],
    artigos: [],
  },
];

// Reestruturação facial: página idêntica à de Harmonização facial, com a nomenclatura
// "Reestruturação facial" (pedido da Dra. Girlane, 28/11/2026). Muda junto quando a de harmonização mudar.
const trocarNome = (v) => typeof v === 'string'
  ? v.replace(/Harmonização facial/g, 'Reestruturação facial').replace(/harmonização facial/g, 'reestruturação facial').replace(/Harmonização Facial/g, 'Reestruturação Facial')
  : Array.isArray(v) ? v.map(trocarNome) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, trocarNome(x)])) : v;
const harmonizacao = servicosBase.find((x) => x.slug === 'harmonizacao-facial');
const reestruturacao = {
  ...trocarNome(harmonizacao),
  slug: 'reestruturacao-facial',
  casosDe: ['reestruturacao-facial'],
  casosMax: 4,
  relacionados: ['harmonizacao-facial', 'bioestimuladores-de-colageno', 'toxina-botulinica'],
  artigos: harmonizacao.artigos,
};

const posicao = (slug) => { const i = ordemServicos.indexOf(slug); return i < 0 ? 999 : i; };
export const servicos = [...servicosBase, reestruturacao, ...servicosNovos].sort((a, b) => posicao(a.slug) - posicao(b.slug));

export const servicosAtivos = servicos.filter((s) => s.ativo);

// Serviços que continuam no ar (com página própria), mas não aparecem como cartão
// na página Serviços: ficam só na lista "Também fazemos", no fim da página.
// Para voltar um serviço para os cartões, apague o nome dele daqui.
export const soNaListaDeServicos = [
  'skinbooster',
  'tratamento-de-manchas',
  'remocao-de-sinais',
  'microagulhamento',
  'bioestimuladores-de-colageno',
  'despigmentacao-de-sobrancelhas',
  'botox-para-suor-excessivo',
  'ultrassom-microfocado',
];
