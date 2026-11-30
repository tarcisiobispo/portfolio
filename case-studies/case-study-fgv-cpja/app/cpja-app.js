/* ==========================================================================
   CPJA - CENTRO DE PESQUISA JURÍDICA APLICADA | FGV DIREITO GV
   Motor Interativo Completo das 12 Telas + Flip Logo + Flip Menu
   Autoria de UX Research & Engenharia de Interação: Tarcisio Bispo de Araujo
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. AUTHENTIC ARCHIVAL DATA (FGV DIREITO SP 2012-2013)
       ---------------------------------------------------------------------- */

    var TICKER_ITEMS = [
        { html: '<strong>EDUCAÇÃO EXECUTIVA:</strong> INSCRIÇÕES ABERTAS — PESQUISA EMPÍRICA CPJA &amp; RELATÓRIO ICJ BRASIL DISPONÍVEL', target: 'pesquisas' },
        { html: '<strong>ICJ BRASIL (4º TRIMESTRE):</strong> CONFIRA OS ÍNDICES DE CONFIANÇA DO CIDADÃO NO PODER JUDICIÁRIO', target: 'publicacoes' },
        { html: '<strong>CICLO DE DEBATES RIO +20:</strong> ASSISTA AOS VÍDEOS SOBRE GOVERNANÇA AMBIENTAL E SUSTENTABILIDADE', target: 'videos' },
        { html: '<strong>HOMICÍDIOS METROPOLITANOS:</strong> PESQUISA EMPÍRICA ANALISA GUARULHOS (SP), BELÉM (PA) E MACEIÓ (AL)', target: 'pesquisas' }
    ];

    var HERO_SLIDES = [
        {
            title: 'ICJ Brasil: Índice de Confiança na Justiça',
            desc: 'Levantamento estatístico trimestral que retrata sistematicamente a percepção e a confiança da população brasileira no Poder Judiciário.',
            counter: '1/4',
            targetView: 'pesquisas',
            svgGraphic: ''
        },
        {
            title: 'O Homicídio em Três Regiões Metropolitanas',
            desc: 'Estudo empírico sobre vitimologia, motivações e perfil socioeconômico das ocorrências criminais em Guarulhos, Belém e Maceió.',
            counter: '2/4',
            targetView: 'pesquisas',
            svgGraphic: ''
        },
        {
            title: 'Ciclo de Debates RIO +20 e Meio Ambiente',
            desc: 'Conferências em vídeo e dossiês sobre governança ambiental, biodiversidade e instrumentos jurídicos para o desenvolvimento sustentável.',
            counter: '3/4',
            targetView: 'videos',
            svgGraphic: ''
        },
        {
            title: 'Debates: PEC 215 e Terras Tradicionais',
            desc: 'Análise jurídica crítica sobre competências constitucionais, demarcação de terras indígenas, quilombolas e unidades de conservação.',
            counter: '4/4',
            targetView: 'debates',
            svgGraphic: ''
        }
    ];

    var PARTNERS_DATA = {
        parcerias: [
            { badge: 'CEBEPEJ', sub: 'Centro Brasileiro de Estudos e Pesquisas Judiciais', color: '#005A9C' },
            { badge: 'IBCCRIM', sub: 'Instituto Brasileiro de Ciências Criminais', color: '#8B1E24' },
            { badge: 'IPEA', sub: 'Instituto de Pesquisa Econômica Aplicada', color: '#1B6B3A' },
            { badge: 'GIFE', sub: 'Grupo de Institutos, Fundações e Empresas', color: '#D9531E' },
            { badge: 'SBDP', sub: 'Sociedade Brasileira de Direito Público', color: '#2B4C7E' },
            { badge: 'CONPEDI', sub: 'Conselho Nacional de Pesquisa e Pós-Graduação', color: '#006666' },
            { badge: 'NEV / USP', sub: 'Núcleo de Estudos da Violência', color: '#7A2048' },
            { badge: 'CEBRAP', sub: 'Centro Brasileiro de Análise e Planejamento', color: '#B84A00' }
        ],
        apoio: [
            { badge: 'CNJ', sub: 'Conselho Nacional de Justiça', color: '#004B87' },
            { badge: 'MIN. JUSTIÇA', sub: 'Secretaria de Reforma do Judiciário', color: '#1E6B38' },
            { badge: 'FAPESP', sub: 'Fundação de Amparo à Pesquisa do Estado de SP', color: '#9E1B1B' },
            { badge: 'CNPq', sub: 'Conselho Nacional de Desenvolvimento Científico', color: '#005596' }
        ],
        financiadores: [
            { badge: 'FORD FOUND.', sub: 'Ford Foundation • Direitos Humanos e Justiça', color: '#003366' },
            { badge: 'OPEN SOCIETY', sub: 'Open Society Foundations • Estado de Direito', color: '#B3282D' },
            { badge: 'FUNDO DIREITO GV', sub: 'Fundo de Pesquisa Aplicada FGV', color: '#EC6608' },
            { badge: 'BID', sub: 'Banco Interamericano de Desenvolvimento', color: '#00629B' }
        ]
    };

    var RESEARCH_LINES = [
        {
            id: 'violencia',
            title: 'O Estado de Direito, violência e segurança pública',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'O homicídio em três regiões metropolitanas',
                    coordinator: 'Heloisa Estellita',
                    team: 'Carolina Cutrupi e Fernanda Emy Matsuda',
                    objectives: 'A pesquisa analisa empiricamente os homicídios ocorridos nas cidades de Guarulhos (São Paulo), Belém (Pará) e Maceió (Alagoas). Esta análise visa a atender quatro objetivos interligados: (i) estudar a vitimologia para identificar quais são as vítimas preferenciais; (ii) classificar os homicídios em cada uma delas por tipo e motivação (tráfico, vingança, violência doméstica, abuso do álcool etc.); (iii) tipificar os autores dos homicídios por sexo, idade, profissão e registro criminal; e (iv) identificar os padrões socioeconômicos gerais das três cidades e sua ligação com os homicídios.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: true
                },
                {
                    title: 'Resposta do Estado às queixas criminais',
                    coordinator: 'Guaracy Mingardi',
                    team: 'Equipe do Núcleo de Segurança Pública CPJA',
                    objectives: 'Estudos acerca da eficácia das apurações criminais e inquéritos policiais de forma a iniciar a elaboração de um Índice de Eficácia da Justiça Criminal que possa ser utilizado comparativamente independentemente da unidade da federação.',
                    hasEvents: false,
                    hasPapers: true,
                    hasOpinions: false
                }
            ],
            publications: [
                { title: 'Relatório Empírico: Homicídios em Guarulhos, Belém e Maceió (2010–2012)', author: 'Heloisa Estellita, Carolina Cutrupi, Fernanda Emy Matsuda', pages: '114 págs.' },
                { title: 'Indicadores de Eficácia na Investigação de Delitos Violentos no Brasil', author: 'Guaracy Mingardi', pages: '68 págs.' }
            ]
        },
        {
            id: 'administracao',
            title: 'Estado de Direito e administração da justiça',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'ICJ Brasil — Índice de Confiança na Justiça',
                    coordinator: 'Luciana Gross Cunha',
                    team: 'Joelson Sampaio, Fabiana Luci de Oliveira, Luciana Ramos, Rodrigo de Losso e Yuri Klink',
                    objectives: 'Retratar sistematicamente, a cada trimestre, a confiança da população no Poder Judiciário brasileiro por meio de levantamento estatístico em sete unidades da federação, medindo percepção de honestidade, celeridade, independência e custos de acesso.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: true
                },
                {
                    title: 'Índice de respeito à lei',
                    coordinator: 'Luciana Gross Cunha',
                    team: 'Fabiana Luci de Oliveira e Luciana Ramos',
                    objectives: 'Retratar se a população brasileira costuma respeitar as leis e avaliar empiricamente os graus, formas e a motivação moral ou instrumental do cumprimento ou do descumprimento das normas jurídicas no cotidiano.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: false
                }
            ],
            publications: [
                { title: 'Relatório ICJ Brasil — Ano 4 — 1º ao 4º Trimestre Consolidado', author: 'Luciana Gross Cunha (Coord.)', pages: '52 págs.' },
                { title: 'Cultura Jurídica e Motivação para o Cumprimento da Lei no Brasil Urbano', author: 'Luciana Gross Cunha, Fabiana Luci de Oliveira, Luciana Ramos', pages: '44 págs.' }
            ]
        },
        {
            id: 'ambiente',
            title: 'Estado de Direito e meio ambiente',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'Relações entre meio ambiente, desenvolvimento e instrumentos jurídicos',
                    coordinator: 'Nelson Novaes Pedroso Jr.',
                    team: 'Flavia Scabin e Pesquisadores Colaboradores da Linha Ambiental',
                    objectives: 'Estudo das relações entre meio ambiente e desenvolvimento e dos instrumentos jurídicos adequados para promover a melhoria da qualidade de vida com a mínima degradação ambiental. Os estudos realizados pelo Centro nesta área contribuem para o estabelecimento e implementação de arcabouços legais e institucionais que previnam e reduzam as ações danosas ao meio ambiente, bem como promovam a conservação e o uso criterioso da biodiversidade e dos recursos naturais.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: true
                }
            ],
            publications: [
                { title: 'Caderno RIO +20: Governança Ambiental, Licenciamento e Grandes Empreendimentos', author: 'Nelson Novaes Pedroso Jr., Flavia Scabin', pages: '86 págs.' },
                { title: 'Instrumentos Econômicos de Conservação da Biodiversidade e Código Florestal', author: 'Nelson Novaes Pedroso Jr.', pages: '61 págs.' }
            ]
        },
        {
            id: 'propriedade',
            title: 'Estado de Direito e acesso à propriedade',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'Acesso à propriedade imóvel rural e urbana',
                    coordinator: 'José Reinaldo de Lima Lopes',
                    team: 'Laura Coutinho, Thiago Acca e Lígia Pinto Sica',
                    objectives: 'Estudo jurídico-institucional do acesso à propriedade imóvel (rural e urbana) e seu impacto no meio ambiente, na economia e em condições sociais em geral, avaliando arranjos de regularização fundiária e segurança jurídica.',
                    hasEvents: false,
                    hasPapers: true,
                    hasOpinions: true
                }
            ],
            publications: [
                { title: 'Regimes Jurídicos da Propriedade Imóvel e Regularização Fundiária Urbana', author: 'José Reinaldo de Lima Lopes, Lígia Pinto Sica, Thiago Acca', pages: '94 págs.' }
            ]
        },
        {
            id: 'acesso-justica',
            title: 'Estado de Direito e acesso à Justiça',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'Tutela jurisdicional coletiva na judicialização da saúde (Cooperação CEBEPEJ)',
                    coordinator: 'Ada Pellegrini Grinover, Kazuo Watanabe, Maria Tereza Sadek e Lígia Pinto Sica',
                    team: 'Thiago Acca, Natalia Langenegger e Vivian Maria Pereira Ferreira',
                    objectives: 'Análise empírica da judicialização do direito à saúde e das ações cabíveis para implementação deste como instrumento para o estudo do uso de ações coletivas e para análise da utilização dos instrumentos processuais para prestação jurisdicional coletiva em prol da defesa de direitos individuais e difusos.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: true
                }
            ],
            publications: [
                { title: 'Judicialização da Saúde no Brasil: Tutela Individual vs. Tutela Coletiva (CEBEPEJ / CPJA)', author: 'Ada P. Grinover, Kazuo Watanabe, Maria Tereza Sadek, Lígia Pinto Sica', pages: '128 págs.' }
            ]
        },
        {
            id: 'sociedade-civil',
            title: 'Estado de Direito e sociedade civil',
            years: ['2012', '2013'],
            projects: [
                {
                    title: 'Marco regulatório das organizações da sociedade civil e direitos humanos',
                    coordinator: 'Eduardo Pannunzio e Denise Dora',
                    team: 'Grupo de Pesquisa Estado, Terceiro Setor e Parcerias',
                    objectives: 'Estudo da governança de associações da sociedade civil, do marco regulatório das organizações de direitos humanos no Brasil e dos instrumentos jurídicos facilitadores da mobilização da opinião pública e parcerias com o Estado.',
                    hasEvents: true,
                    hasPapers: true,
                    hasOpinions: true
                }
            ],
            publications: [
                { title: 'Perspectivas para o Marco Legal do Terceiro Setor e Organizações de Direitos Humanos', author: 'Eduardo Pannunzio', pages: '76 págs.' }
            ]
        }
    ];

    var CONSELHO_PAGES = {
        1: [
            { name: 'Profa. Ada Pellegrini Grinover', univ: 'Faculdade de Direito da Universidade de São Paulo (USP)' },
            { name: 'Prof. Kazuo Watanabe', univ: 'Centro Brasileiro de Estudos e Pesquisas Judiciais (CEBEPEJ)' },
            { name: 'Profa. Maria Tereza Aina Sadek', univ: 'Departamento de Ciência Política da USP' },
            { name: 'Prof. Oscar Vilhena Vieira', univ: 'FGV Direito SP — Diretor da Escola de Direito de São Paulo' },
            { name: 'Prof. Carlos Ari Sundfeld', univ: 'FGV Direito SP — Sociedade Brasileira de Direito Público' },
            { name: 'Prof. José Eduardo Campos de Oliveira Faria', univ: 'Faculdade de Direito da USP e FGV Direito SP' }
        ],
        2: [
            { name: 'Prof. David M. Trubek', univ: 'University of Wisconsin Law School (Estados Unidos)' },
            { name: 'Prof. Boaventura de Sousa Santos', univ: 'Universidade de Coimbra — Centro de Estudos Sociais' },
            { name: 'Prof. Sérgio Adorno', univ: 'Núcleo de Estudos da Violência da USP (NEV/USP)' },
            { name: 'Prof. Rubens Naves', univ: 'Fundação Abrinq e Transparência Brasil' },
            { name: 'Profa. Denise Dora', univ: 'Artigo 19 Sul-América e The Ford Foundation' }
        ],
        3: [
            { name: 'Prof. Marcos Nobre', univ: 'UNICAMP e Centro Brasileiro de Análise e Planejamento (CEBRAP)' },
            { name: 'Prof. Ary Oswaldo Mattos Filho', univ: 'Fundador e Ex-Diretor da FGV Direito SP' },
            { name: 'Prof. Joaquim Falcão', univ: 'FGV Direito Rio — Escola de Direito do Rio de Janeiro' },
            { name: 'Prof. Guaracy Mingardi', univ: 'Fórum Brasileiro de Segurança Pública' }
        ],
        4: [
            { name: 'Prof. Rodrigo de Losso da Silveira Bueno', univ: 'Faculdade de Economia, Administração e Contabilidade (FEA/USP)' },
            { name: 'Profa. Fabiana Luci de Oliveira', univ: 'Universidade Federal de São Carlos (UFSCar)' },
            { name: 'Prof. Mario Gomes Schapiro', univ: 'FGV Direito SP — Coordenador do Mestrado Acadêmico' }
        ]
    };

    var PERM_RESEARCHERS = [
        { initials: 'EP', name: 'Eduardo Pannunzio', bio: 'Doutor em Direito do Estado pela USP e Mestre (LL.M.) pela University of Essex. Desenvolve pesquisas sobre marco regulatório das organizações da sociedade civil e direitos humanos.' },
        { initials: 'LC', name: 'Luciana Gross Cunha', bio: 'Doutora em Ciência Política pela USP. Coordenadora do ICJ Brasil (Índice de Confiança na Justiça) e do Índice de Respeito à Lei na FGV Direito SP.' },
        { initials: 'NP', name: 'Nelson Novaes Pedroso Jr.', bio: 'Doutor em Ecologia Humana pela USP. Coordena a linha de pesquisa de Estado de Direito, Meio Ambiente, Biodiversidade e Desenvolvimento.' },
        { initials: 'TA', name: 'Thiago Acca', bio: 'Mestre em Direito e Desenvolvimento pela FGV Direito SP. Atua nas pesquisas sobre Acesso à Propriedade Imóvel e Tutela Jurisdicional Coletiva.' },
        { initials: 'HE', name: 'Heloisa Estellita', bio: 'Doutora em Direito Penal pela USP. Coordena a pesquisa empírica sobre Homicídios em Três Regiões Metropolitanas e Clínica de Direito Penal.' }
    ];

    var COLAB_RESEARCHERS = [
        'Ada Pellegrini Grinover', 'Carolina Cutrupi', 'Denise Dora',
        'Fabiana Luci de Oliveira', 'Fernanda Emy Matsuda', 'Flavia Scabin',
        'Guaracy Mingardi', 'Joelson Sampaio', 'Kazuo Watanabe',
        'Laura Coutinho', 'Luciana Ramos', 'Maria Tereza Sadek',
        'Natalia Langenegger', 'Rodrigo de Losso', 'Vivian Maria Pereira Ferreira'
    ];

    var ESTAG_RESEARCHERS = [
        'Ana Carolina Gazoni', 'Bruno Takahashi', 'Camila Villard Duran',
        'Daniel Wei Liang Wang', 'Guilherme Forma Klafke', 'Juliana Cesario Alvim',
        'Marina Feferbaum', 'Pedro Salomon Bezerra', 'Yuri Klink'
    ];

    var DEBATES_DATA = [
        {
            id: 'pec-215',
            year: '2012',
            month: 'JUL',
            date: '04/07/2012',
            title: 'Comissão aprova PEC 215 que tira da União autonomia sobre terras indígenas, quilombolas e unidades de conservação',
            author: 'Nelson Novaes Pedroso Jr. & Flavia Scabin',
            preview: 'Análise crítica sobre os impactos jurídicos e socioambientais da Proposta de Emenda à Constituição nº 215/2000, que transfere do Poder Executivo para o Congresso Nacional a competência exclusiva para demarcação de terras indígenas e criação de unidades de conservação.',
            paragraphs: [
                'A aprovação da admissibilidade da Proposta de Emenda à Constituição (PEC) 215 pela Comissão de Constituição e Justiça reacendeu o debate constitucional sobre a separação de poderes e a efetividade da proteção socioambiental no ordenamento jurídico brasileiro.',
                'Sob a ótica da pesquisa empírica desenvolvida no Centro de Pesquisa Jurídica Aplicada (CPJA), a exigência de chancela parlamentar para atos declaratórios de reconhecimento territorial altera substancialmente o desenho institucional previsto pelo constituinte originário de 1988.',
                'Estudos conduzidos na linha de Estado de Direito e Meio Ambiente demonstram que as unidades de conservação e terras tradicionais desempenham papel mensurável na contenção do desmatamento ilegal e na preservação da biodiversidade amazônica e do Cerrado.',
                'Ao submeter procedimentos técnico-antropológicos e ambientais à dinâmica conjuntural de maiorias legislativas, cria-se um cenário de insegurança jurídica tanto para comunidades tradicionais quanto para o planejamento de políticas públicas de infraestrutura.'
            ]
        },
        {
            id: 'icj-confianca',
            year: '2012',
            month: 'AGO',
            date: '15/08/2012',
            title: 'Por que o cidadão brasileiro recorre ao Judiciário mesmo desconfiando da morosidade processual?',
            author: 'Luciana Gross Cunha & Fabiana Luci de Oliveira',
            preview: 'Os dados acumulados pelo ICJ Brasil revelam um paradoxo fascinante na cultura jurídica nacional: embora a avaliação sobre rapidez e custos seja crítica, o Poder Judiciário segue visto como espaço legítimo de reivindicação de direitos.',
            paragraphs: [
                'Ao longo de quatro anos de coleta ininterrupta do Índice de Confiança na Justiça (ICJ Brasil), observamos uma estabilidade estrutural na percepção da sociedade sobre o funcionamento dos tribunais.',
                'A morosidade e a dificuldade de compreensão dos ritos processuais figuram no topo das queixas dos entrevistados. Contudo, na subdimensão de busca efetiva pela instituição em conflitos de consumo, trabalho e família, a propensão a acionar a Justiça permanece elevada.',
                'Essa dualidade evidencia que o cidadão distingue a lentidão operacional da legitimidade simbólica do juiz como árbitro imparcial diante de abusos econômicos ou estatais.'
            ]
        },
        {
            id: 'judicializacao-saude',
            year: '2012',
            month: 'SET',
            date: '22/09/2012',
            title: 'Judicialização da saúde: os limites das liminares individuais e a urgência da tutela coletiva',
            author: 'Lígia Pinto Sica, Kazuo Watanabe & Natalia Langenegger',
            preview: 'A multiplicação de demandas individuais por medicamentos de alto custo desafia a alocação equitativa do orçamento do SUS. Como o processo coletivo pode oferecer respostas mais racionais e isonômicas?',
            paragraphs: [
                'A pesquisa empírica realizada pelo CPJA em cooperação com o CEBEPEJ analisou acórdãos e decisões monocráticas em matéria de fornecimento público de medicamentos e tratamentos de saúde.',
                'Os resultados apontam que o predomínio absoluto da tutela individual gera distorções distributivas severas, privilegiando grupos com maior acesso à informação e representação advocatícia privada.',
                'O fortalecimento das ações civis públicas e de câmaras técnicas interinstitucionais surge como alternativa indispensável para compatibilizar o direito fundamental à saúde com a sustentabilidade das políticas públicas sanitárias.'
            ]
        },
        {
            id: 'homicidios-metropoles',
            year: '2013',
            month: 'MAR',
            date: '12/03/2013',
            title: 'O que os inquéritos de homicídio em Guarulhos, Belém e Maceió revelam sobre a investigação criminal no país',
            author: 'Heloisa Estellita & Carolina Cutrupi',
            preview: 'O exame empírico das ocorrências policiais e processos penais desmistifica lugares-comuns sobre a autoria e a motivação dos crimes letais intencionais nas regiões metropolitanas.',
            paragraphs: [
                'A ausência de dados padronizados entre Polícias Civis, Ministério Público e Poder Judiciário constitui um dos maiores entraves para a formulação de políticas públicas de segurança baseadas em evidências no Brasil.',
                'Na pesquisa de campo realizada pelo CPJA em três regiões metropolitanas distintas, constatou-se que conflitos interpessoais de proximidade e violência doméstica respondem por parcela expressiva dos casos com autoria identificada, enquanto homicídios ligados a dinâmicas territoriais permanecem com baixíssimas taxas de esclarecimento.'
            ]
        },
        {
            id: 'marco-osc',
            year: '2013',
            month: 'JUN',
            date: '19/06/2013',
            title: 'Segurança jurídica nas parcerias entre o Estado e as Organizações da Sociedade Civil',
            author: 'Eduardo Pannunzio',
            preview: 'A reforma do regime de convênios e a criação de instrumentos próprios de fomento e colaboração são passos decisivos para superar a criminalização burocrática do terceiro setor.',
            paragraphs: [
                'Durante décadas, a relação jurídica entre a Administração Pública e as entidades sem fins lucrativos foi regida de forma improvisada por normas desenhadas para transferências entre entes federativos.',
                'A construção de um marco regulatório específico para as Organizações da Sociedade Civil exige transparência na seleção pública e foco no controle de resultados sociais concretos.'
            ]
        }
    ];

    var VIDEO_PARTS = [
        { part: 'Parte I', title: 'Ciclo de Debates RIO +20', subtitle: 'Governança Ambiental e Biodiversidade', speaker: 'Dr. Nelson Novaes Pedroso Jr.', duration: '10:00' },
        { part: 'Parte II', title: 'Ciclo de Debates RIO +20', subtitle: 'Instrumentos Econômicos e Florestais', speaker: 'Profa. Flavia Scabin', duration: '12:45' },
        { part: 'Parte III', title: 'Ciclo de Debates RIO +20', subtitle: 'Licenciamento e Grandes Obras', speaker: 'Dr. José Reinaldo de Lima Lopes', duration: '09:30' },
        { part: 'Parte IV', title: 'Ciclo de Debates RIO +20', subtitle: 'Debate com Pesquisadores CPJA', speaker: 'Mesa Redonda CPJA / FGV', duration: '14:20' }
    ];

    var OUTROS_VIDEOS = [
        { year: '2012', title: 'Apresentação ICJ Brasil', sub: 'Profa. Luciana Gross Cunha', duration: '08:15' },
        { year: '2012', title: 'Homicídios Metropolitanos', sub: 'Profa. Heloisa Estellita', duration: '11:40' },
        { year: '2012', title: 'Tutela Coletiva na Saúde', sub: 'Profa. Lígia Pinto Sica', duration: '09:50' },
        { year: '2012', title: 'Acesso à Propriedade', sub: 'Prof. José Reinaldo L. Lopes', duration: '13:10' },
        { year: '2012', title: 'Índice de Respeito à Lei', sub: 'Pesquisa Empírica CPJA', duration: '07:25' },
        { year: '2013', title: 'Marco Legal das ONGs', sub: 'Dr. Eduardo Pannunzio', duration: '10:30' },
        { year: '2013', title: 'Inquérito Policial no Brasil', sub: 'Prof. Guaracy Mingardi', duration: '12:05' },
        { year: '2013', title: 'Direito e Desenvolvimento', sub: 'Seminário Internacional FGV', duration: '15:00' },
        { year: '2013', title: 'Reforma do CPC e Coletivas', sub: 'Prof. Kazuo Watanabe', duration: '14:10' },
        { year: '2013', title: 'Balcão de Direitos e Acesso', sub: 'Mesa Redonda CPJA', duration: '09:05' }
    ];

    var MIDIA_CLIPPINGS = [
        { title: 'CONFIANÇA DO BRASILEIRO NO JUDICIÁRIO CAI NO 3º TRIMESTRE, APONTA ICJ BRASIL DA FGV', date: '23/11/2012', veiculo: 'FOLHA DE S.PAULO', author: 'Luciana Gross Cunha' },
        { title: 'ESTUDO DO CPJA/FGV MAPEIA PADRÕES DE HOMICÍDIOS EM GUARULHOS, BELÉM E MACEIÓ', date: '18/11/2012', veiculo: 'O ESTADO DE S. PAULO', author: 'Heloisa Estellita' },
        { title: 'JUDICIALIZAÇÃO DA SAÚDE EXIGE TRANSIÇÃO PARA AÇÕES COLETIVAS, DIZEM ESPECIALISTAS', date: '10/11/2012', veiculo: 'VALOR ECONÔMICO', author: 'Lígia Pinto Sica' },
        { title: 'ÍNDICE DE RESPEITO À LEI MOSTRA COMO O CIDADÃO PERCEBE AS NORMAS NO COTIDIANO', date: '02/11/2012', veiculo: 'PORTAL G1 / GLOBO', author: 'Luciana Gross Cunha' },
        { title: 'PESQUISADORES DA FGV DEBATEM GOVERNANÇA AMBIENTAL E LICENCIAMENTO PÓS RIO+20', date: '25/10/2012', veiculo: 'REVISTA CONSULTOR JURÍDICO', author: 'Nelson Novaes Pedroso Jr.' },
        { title: 'TERCEIRO SETOR PRECISA DE NOVO MARCO REGULATÓRIO PARA PARCERIAS COM O ESTADO', date: '14/10/2012', veiculo: 'CORREIO BRAZILIENSE', author: 'Eduardo Pannunzio' },
        { title: 'REGULARIZAÇÃO FUNDIÁRIA URBANA E SEGURANÇA JURÍDICA EM DEBATE NA DIREITO GV', date: '29/09/2012', veiculo: 'JORNAL DO COMMERCIO', author: 'José Reinaldo de Lima Lopes' },
        { title: 'EFICÁCIA DE INQUÉRITOS POLICIAIS É TEMA DE NOVA LINHA DE PESQUISA APLICADA', date: '12/09/2012', veiculo: 'AGÊNCIA BRASIL', author: 'Guaracy Mingardi' }
    ];

    /* ----------------------------------------------------------------------
       2. STATE VARIABLES
       ---------------------------------------------------------------------- */
    var currentView = 'home';
    var isLogoFlipped = false; // false = CPJA, true = DIREITO GV
    var isMenuFlipped = false; // false = Menu CPJA, true = Menu DIREITO GV

    var tickerIndex = 0;
    var tickerPaused = false;
    var tickerTimer = null;

    var heroSlideIndex = 0;
    var heroPaused = false;
    var heroTimer = null;

    var currentPartnerCategory = 'parcerias';
    var currentResearchYear = '2012';
    var currentPubYear = '2012';
    var currentConselhoPage = 1;

    var currentDebateYear = '2012';
    var currentDebateMonth = 'ALL';
    var currentDebateSearchMode = 'debate';

    var currentMidiaSearchMode = 'noticia';

    /* ----------------------------------------------------------------------
       3. CORE NAVIGATION & FLIP COMPONENT FUNCTIONS
       ---------------------------------------------------------------------- */

    window.navigateView = function (viewId) {
        currentView = viewId;
        var screens = document.querySelectorAll('.cpja-screen');
        screens.forEach(function (sec) {
            sec.classList.remove('active');
        });

        var target = document.getElementById('screen-' + viewId);
        if (target) {
            target.classList.add('active');
        }

        // Update active state in CPJA sidebar menu
        var navLinks = document.querySelectorAll('.cpja-menu-list a');
        navLinks.forEach(function (a) {
            if (a.getAttribute('data-nav') === viewId) {
                a.classList.add('active');
            } else {
                a.classList.remove('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /* COMPONENT 1: FLIP LOGO */
    window.toggleFlipLogo = function () {
        isLogoFlipped = !isLogoFlipped;
        var card = document.getElementById('flipLogoCard');
        var label = document.getElementById('statusLogoState');
        if (card) {
            card.classList.toggle('is-flipped', isLogoFlipped);
        }
        if (label) {
            label.textContent = isLogoFlipped ? 'DIREITO GV' : 'CPJA';
        }
        showToast(isLogoFlipped
            ? 'Flip Logo girado para: DIREITO GV (Clique na logo para abrir o Portal Institucional)'
            : 'Flip Logo girado para: CPJA (Clique na logo para voltar à Home do Centro)');
    };

    window.onLogoFaceClick = function (face) {
        if (face === 'cpja') {
            navigateView('home');
            showToast('Página inicial do Centro de Pesquisa Jurídica Aplicada (CPJA)');
        } else {
            openInstitutionalSection('Portal Principal FGV DIREITO SP');
        }
    };

    /* COMPONENT 2: FLIP MENU */
    window.toggleFlipMenu = function () {
        isMenuFlipped = !isMenuFlipped;
        var card = document.getElementById('flipMenuCard');
        var label = document.getElementById('statusMenuState');
        if (card) {
            card.classList.toggle('is-flipped', isMenuFlipped);
        }
        if (label) {
            label.textContent = isMenuFlipped ? 'Menu DIREITO GV' : 'Menu CPJA';
        }
        showToast(isMenuFlipped
            ? 'Flip Menu ativado: Exibindo navegação institucional da DIREITO GV'
            : 'Flip Menu ativado: Retornando para a navegação do CPJA');
    };

    window.triggerBothFlips = function () {
        window.toggleFlipLogo();
        window.toggleFlipMenu();
    };

    window.openInstitutionalSection = function (sectionName) {
        var modal = document.getElementById('docPreviewModal');
        var tag = document.getElementById('docPreviewTag');
        var title = document.getElementById('docPreviewTitle');
        var body = document.getElementById('docPreviewBody');
        if (!modal) return;

        tag.textContent = 'INTEGRAÇÃO PORTAL MACRO • FGV DIREITO SP';
        title.textContent = sectionName;
        body.innerHTML =
            '<p>Você acionou um item do <strong>Portal Institucional DIREITO GV</strong> através do componente <strong>Flip Logo / Flip Menu</strong>.</p>' +
            '<p>Conforme documentado no Caderno de Especificações Técnicas (pág. 1), o site do CPJA mantém o Header e o Footer da DIREITO GV, permitindo que o pesquisador ou cidadão alterne instantaneamente entre o menu científico do CPJA e o menu macro da Escola de Direito de São Paulo sem perder a referência visual.</p>' +
            '<p><a href="../../case-study-fgv/" style="color:#EC6608;font-weight:bold;">&rarr; Ir para o Estudo de Caso do Portal Principal FGV Direito SP</a></p>';
        modal.classList.add('open');
    };

    /* ----------------------------------------------------------------------
       4. HEADER TICKER & GLOBAL SEARCH
       ---------------------------------------------------------------------- */
    function renderTicker() {
        var el = document.getElementById('headerTickerText');
        if (el && TICKER_ITEMS[tickerIndex]) {
            el.innerHTML = TICKER_ITEMS[tickerIndex].html;
        }
    }

    window.stepTicker = function (delta) {
        tickerIndex = (tickerIndex + delta + TICKER_ITEMS.length) % TICKER_ITEMS.length;
        renderTicker();
    };

    window.toggleTickerPause = function () {
        tickerPaused = !tickerPaused;
        var btn = document.getElementById('tickerPauseBtn');
        if (btn) {
            btn.innerHTML = tickerPaused ? '&#9654;' : '&#10074;&#10074;';
        }
        showToast(tickerPaused ? 'Letreiro de notícias pausado' : 'Letreiro de notícias retomado');
    };

    window.handleTickerClick = function () {
        var item = TICKER_ITEMS[tickerIndex];
        if (item && item.target) {
            navigateView(item.target);
        }
    };

    window.handleGlobalSearch = function (e) {
        if (e) e.preventDefault();
        var input = document.getElementById('globalSearchInput');
        var q = input ? input.value.trim().toLowerCase() : '';
        if (!q) {
            showToast('Digite uma palavra-chave para pesquisar no acervo integrado CPJA + DIREITO GV.');
            return;
        }
        if (q.indexOf('icj') !== -1 || q.indexOf('homic') !== -1 || q.indexOf('pesquisa') !== -1 || q.indexOf('ambiente') !== -1) {
            navigateView('pesquisas');
            showToast('Exibindo resultados em Linhas de Pesquisa para: "' + input.value + '"');
        } else if (q.indexOf('pec') !== -1 || q.indexOf('debate') !== -1) {
            navigateView('debates');
            var debInput = document.getElementById('debateSearchInput');
            if (debInput) {
                debInput.value = input.value;
                filterDebatesList();
            }
            showToast('Exibindo Debates encontrados para: "' + input.value + '"');
        } else if (q.indexOf('video') !== -1 || q.indexOf('rio') !== -1) {
            navigateView('videos');
            showToast('Exibindo Galeria de Vídeos para: "' + input.value + '"');
        } else {
            navigateView('publicacoes');
            showToast('Busca integrada DIREITO GV / CPJA: exibindo Publicações para "' + input.value + '"');
        }
    };

    /* ----------------------------------------------------------------------
       5. TELA 1: HOME HERO SLIDER & PARTNERS CAROUSEL
       ---------------------------------------------------------------------- */
    function renderHeroSlide() {
        var slide = HERO_SLIDES[heroSlideIndex];
        if (!slide) return;
        var titleEl = document.getElementById('heroSlideTitle');
        var descEl = document.getElementById('heroSlideDesc');
        var countEl = document.getElementById('heroSlideCounter');
        var graphEl = document.getElementById('heroSlideGraphic');

        if (titleEl) titleEl.textContent = slide.title;
        if (descEl) descEl.textContent = slide.desc;
        if (countEl) countEl.textContent = slide.counter;
        if (graphEl) graphEl.innerHTML = slide.svgGraphic;

        var dots = document.querySelectorAll('#heroDotsContainer .slider-dot');
        dots.forEach(function (d, idx) {
            d.classList.toggle('active', idx === heroSlideIndex);
        });
    }

    window.goToHeroSlide = function (idx) {
        heroSlideIndex = idx;
        renderHeroSlide();
    };

    window.stepHeroSlide = function (delta) {
        heroSlideIndex = (heroSlideIndex + delta + HERO_SLIDES.length) % HERO_SLIDES.length;
        renderHeroSlide();
    };

    window.toggleHeroPause = function () {
        heroPaused = !heroPaused;
        var btn = document.getElementById('heroPauseBtn');
        if (btn) {
            btn.textContent = heroPaused ? 'Play' : 'Pausa';
        }
        showToast(heroPaused ? 'Banner rotativo pausado' : 'Banner rotativo em reprodução automática');
    };

    window.handleHeroSaibaMais = function () {
        var slide = HERO_SLIDES[heroSlideIndex];
        if (slide && slide.targetView) {
            navigateView(slide.targetView);
        }
    };

    function renderPartnersGrid() {
        var grid = document.getElementById('partnersGrid');
        if (!grid) return;
        var items = PARTNERS_DATA[currentPartnerCategory] || [];
        var visible = items.slice(0, 4);
        grid.innerHTML = visible.map(function (item) {
            return (
                '<div class="partner-logo-card" onclick="showToast(\'Instituição parceira: ' + item.sub + '\')">' +
                    '<div class="partner-logo-badge" style="color:' + item.color + '">' + item.badge + '</div>' +
                    '<div class="partner-logo-sub">' + item.sub + '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.switchPartnerTab = function (cat, btnEl) {
        currentPartnerCategory = cat;
        var tabs = document.querySelectorAll('.partner-tab');
        tabs.forEach(function (t) {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        if (btnEl) {
            btnEl.classList.add('active');
            btnEl.setAttribute('aria-selected', 'true');
        }
        renderPartnersGrid();
    };

    window.scrollPartners = function (dir) {
        var list = PARTNERS_DATA[currentPartnerCategory];
        if (!list || list.length <= 1) return;
        if (dir > 0) {
            list.push(list.shift());
        } else {
            list.unshift(list.pop());
        }
        renderPartnersGrid();
    };

    /* ----------------------------------------------------------------------
       6. TELA 2: LINHAS DE PESQUISA ACCORDION
       ---------------------------------------------------------------------- */
    function renderResearchAccordion() {
        var container = document.getElementById('researchAccordionList');
        if (!container) return;

        container.innerHTML = RESEARCH_LINES.map(function (line, idx) {
            var isOpen = idx === 0 ? ' open' : '';
            var projectsHtml = line.projects.map(function (proj) {
                var linksHtml = '';
                if (proj.hasEvents) {
                    linksHtml += '<button type="button" onclick="navigateView(\'videos\')">Assista aos Eventos</button>';
                }
                if (proj.hasPapers) {
                    linksHtml += '<button type="button" onclick="navigateView(\'publicacoes\')">Papers</button>';
                }
                if (proj.hasOpinions) {
                    linksHtml += '<button type="button" onclick="navigateView(\'debates\')">Opiniões</button>';
                }

                return (
                    '<div class="research-subproject">' +
                        '<div class="research-subproject-bar">' +
                            '<span class="subproject-title">' + proj.title + '</span>' +
                            '<div class="subproject-links">' + linksHtml + '</div>' +
                        '</div>' +
                        '<div class="research-subproject-body">' +
                            '<button type="button" class="btn-saiba-mais-orange" onclick="openProjectDetailModal(\'' + proj.title.replace(/'/g, "\\'") + '\', \'' + proj.coordinator.replace(/'/g, "\\'") + '\', \'' + proj.objectives.replace(/'/g, "\\'") + '\')">Saiba mais</button>' +
                            '<p><strong>Pesquisador responsável:</strong> ' + proj.coordinator + '</p>' +
                            '<p><strong>Equipe de pesquisadores:</strong> ' + proj.team + '</p>' +
                            '<p style="margin-top:8px;"><strong>Objetivos (' + currentResearchYear + '):</strong> ' + proj.objectives + '</p>' +
                        '</div>' +
                    '</div>'
                );
            }).join('');

            return (
                '<div class="cpja-accordion-item' + isOpen + '">' +
                    '<button type="button" class="cpja-accordion-bar" onclick="toggleAccordionItem(this)">' +
                        '<span>' + line.title + '</span>' +
                        '<span>&#9662;</span>' +
                    '</button>' +
                    '<div class="cpja-accordion-content">' +
                        projectsHtml +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.toggleAccordionItem = function (barBtn) {
        var item = barBtn.parentElement;
        if (!item) return;
        item.classList.toggle('open');
    };

    window.selectResearchYear = function (yr, btnEl) {
        currentResearchYear = yr;
        var parent = btnEl.parentElement;
        parent.querySelectorAll('.year-tab').forEach(function (b) { b.classList.remove('active'); });
        btnEl.classList.add('active');
        renderResearchAccordion();
        showToast('Exibindo Linhas de Pesquisa e projetos de ' + yr);
    };

    window.openProjectDetailModal = function (title, coord, objectives) {
        var modal = document.getElementById('docPreviewModal');
        document.getElementById('docPreviewTag').textContent = 'DOSSIÊ DE PESQUISA APLICADA • CPJA FGV';
        document.getElementById('docPreviewTitle').textContent = title;
        document.getElementById('docPreviewBody').innerHTML =
            '<p><strong>Coordenação Científica:</strong> ' + coord + '</p>' +
            '<p><strong>Objetivos e Metodologia Empírica:</strong> ' + objectives + '</p>' +
            '<p>Este projeto integra a matriz relacional do CPJA, conectando pesquisadores permanentes, relatórios em PDF na aba de Publicações e registros audiovisuais na Galeria de Vídeos.</p>';
        modal.classList.add('open');
    };

    /* ----------------------------------------------------------------------
       7. TELA 3: PUBLICAÇÕES ACCORDION (WITH ABSTRACT / WEB / PDF / SHARE)
       ---------------------------------------------------------------------- */
    function renderPublicationsAccordion() {
        var container = document.getElementById('publicationsAccordionList');
        if (!container) return;

        container.innerHTML = RESEARCH_LINES.map(function (line, idx) {
            var isOpen = idx === 0 ? ' open' : '';
            var pubsHtml = line.publications.map(function (pub, pIdx) {
                var activeRow = (idx === 0 && pIdx === 0) ? ' active' : '';
                var safeTitle = pub.title.replace(/'/g, "\\'");
                return (
                    '<div class="pub-item-row' + activeRow + '" onclick="activatePubRow(this)">' +
                        '<div class="pub-item-title">' +
                            '<span class="pub-bullet"></span>' +
                            '<span>' + pub.title + ' (' + currentPubYear + ')</span>' +
                        '</div>' +
                        '<div class="pub-hover-actions">' +
                            '<button type="button" class="pub-act-btn pub-act-btn--primary" onclick="openPubAction(\'Abstract\', \'' + safeTitle + '\', \'' + pub.author.replace(/'/g, "\\'") + '\'); event.stopPropagation();">Abstract</button>' +
                            '<button type="button" class="pub-act-btn" onclick="openPubAction(\'Visualizar na Web\', \'' + safeTitle + '\', \'' + pub.author.replace(/'/g, "\\'") + '\'); event.stopPropagation();">Visualizar na Web</button>' +
                            '<button type="button" class="pub-act-btn" onclick="openPubAction(\'Baixar PDF\', \'' + safeTitle + '\', \'' + pub.author.replace(/'/g, "\\'") + '\'); event.stopPropagation();">Baixar PDF</button>' +
                            '<button type="button" class="pub-act-btn" onclick="openPubAction(\'Compartilhar\', \'' + safeTitle + '\', \'' + pub.author.replace(/'/g, "\\'") + '\'); event.stopPropagation();">Compartilhar Publicação</button>' +
                        '</div>' +
                    '</div>'
                );
            }).join('');

            return (
                '<div class="cpja-accordion-item' + isOpen + '">' +
                    '<button type="button" class="cpja-accordion-bar" onclick="toggleAccordionItem(this)">' +
                        '<span>' + line.title + '</span>' +
                        '<span>&#9662;</span>' +
                    '</button>' +
                    '<div class="cpja-accordion-content">' +
                        pubsHtml +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.activatePubRow = function (rowEl) {
        document.querySelectorAll('.pub-item-row').forEach(function (r) { r.classList.remove('active'); });
        rowEl.classList.add('active');
    };

    window.selectPubYear = function (yr, btnEl) {
        currentPubYear = yr;
        btnEl.parentElement.querySelectorAll('.year-tab').forEach(function (b) { b.classList.remove('active'); });
        btnEl.classList.add('active');
        renderPublicationsAccordion();
        showToast('Publicações filtradas pelo ano ' + yr);
    };

    window.openPubAction = function (actionType, pubTitle, pubAuthor) {
        if (actionType === 'Compartilhar') {
            showToast('Opções de compartilhamento (Facebook, Twitter, Google+, Orkut, Blogger) copiadas para: ' + pubTitle);
            return;
        }
        var modal = document.getElementById('docPreviewModal');
        document.getElementById('docPreviewTag').textContent = actionType.toUpperCase() + ' • PUBLICAÇÃO CPJA';
        document.getElementById('docPreviewTitle').textContent = pubTitle;
        document.getElementById('docPreviewBody').innerHTML =
            '<p><strong>Autoria / Coordenação:</strong> ' + pubAuthor + '</p>' +
            '<p><strong>Resumo Executivo (Abstract):</strong> Este documento apresenta os dados quantitativos e qualitativos consolidados pelo Centro de Pesquisa Jurídica Aplicada da FGV Direito SP, incluindo tabelas estatísticas, notas metodológicas de amostragem e recomendações de aperfeiçoamento institucional.</p>' +
            '<p><strong>Status do Arquivo:</strong> PDF indexado com acesso direto em 1 clique (Zero fricção conforme definido no agrupamento taxonômico / Card Sorting).</p>';
        modal.classList.add('open');
    };

    /* ----------------------------------------------------------------------
       8. TELA 4: EQUIPE (CONSELHO PAGINATION & A-Z FILTERS)
       ---------------------------------------------------------------------- */
    function renderConselho() {
        var listEl = document.getElementById('conselhoList');
        if (!listEl) return;
        var items = CONSELHO_PAGES[currentConselhoPage] || CONSELHO_PAGES[1];
        listEl.innerHTML = items.map(function (c) {
            return (
                '<li>' +
                    '<div class="conselho-prof">' + c.name + '</div>' +
                    '<div class="conselho-univ">' + c.univ + '</div>' +
                '</li>'
            );
        }).join('');

        var pageBtns = document.querySelectorAll('#conselhoPagination button');
        pageBtns.forEach(function (b, idx) {
            b.classList.toggle('active', (idx + 1) === currentConselhoPage);
        });
    }

    window.setConselhoPage = function (page) {
        currentConselhoPage = page;
        renderConselho();
    };

    window.stepConselhoPage = function (delta) {
        currentConselhoPage += delta;
        if (currentConselhoPage < 1) currentConselhoPage = 4;
        if (currentConselhoPage > 4) currentConselhoPage = 1;
        renderConselho();
    };

    function buildAlphabetBar(containerId, handlerName) {
        var container = document.getElementById(containerId);
        if (!container) return;
        var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        var html = '<button type="button" class="alpha-btn active" onclick="' + handlerName + '(\'ALL\', this)">TODOS</button>';
        letters.forEach(function (l) {
            html += '<button type="button" class="alpha-btn" onclick="' + handlerName + '(\'' + l + '\', this)">' + l + '</button>';
        });
        container.innerHTML = html;
    }

    function renderPermResearchers(letter) {
        var grid = document.getElementById('permResearchersGrid');
        var countLbl = document.getElementById('permCountLabel');
        if (!grid) return;

        var filtered = PERM_RESEARCHERS.filter(function (r) {
            return !letter || letter === 'ALL' || r.name.toUpperCase().indexOf(letter) === 0;
        });

        if (countLbl) {
            countLbl.textContent = filtered.length ? ('1 - ' + filtered.length + ' de ' + PERM_RESEARCHERS.length) : '0 resultados';
        }

        if (!filtered.length) {
            grid.innerHTML = '<p style="color:#666;font-style:italic;">Nenhum pesquisador permanente com a inicial "' + letter + '". Clique em TODOS.</p>';
            return;
        }

        grid.innerHTML = filtered.map(function (r) {
            return (
                '<div class="coord-card" onclick="openResearcherProfile(\'' + r.name.replace(/'/g, "\\'") + '\')">' +
                    '<div class="coord-photo"><span>' + r.initials + '</span></div>' +
                    '<div class="coord-info">' +
                        '<div class="coord-name">' + r.name + '</div>' +
                        '<p class="coord-bio">' + r.bio + '</p>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.filterPermByLetter = function (letter, btnEl) {
        if (btnEl) {
            btnEl.parentElement.querySelectorAll('.alpha-btn').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        renderPermResearchers(letter);
    };

    window.resetPermFilter = function () {
        renderPermResearchers('ALL');
    };

    function renderSimpleNamesGrid(gridId, countId, list, letter) {
        var grid = document.getElementById(gridId);
        var countEl = document.getElementById(countId);
        if (!grid) return;

        var filtered = list.filter(function (name) {
            return !letter || letter === 'ALL' || name.toUpperCase().indexOf(letter) === 0;
        });

        if (countEl) {
            countEl.textContent = filtered.length ? ('1 - ' + filtered.length + ' de ' + list.length) : '0 de ' + list.length;
        }

        if (!filtered.length) {
            grid.innerHTML = '<p style="color:#666;font-style:italic;">Nenhum integrante com a inicial "' + letter + '".</p>';
            return;
        }

        grid.innerHTML = filtered.map(function (name) {
            return '<a href="javascript:void(0)" class="researcher-link-item" onclick="openResearcherProfile(\'' + name.replace(/'/g, "\\'") + '\')">' + name + '</a>';
        }).join('');
    }

    window.filterColabByLetter = function (letter, btnEl) {
        if (btnEl) {
            btnEl.parentElement.querySelectorAll('.alpha-btn').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        renderSimpleNamesGrid('colabResearchersGrid', 'colabCountLabel', COLAB_RESEARCHERS, letter);
    };

    window.resetColabFilter = function () {
        renderSimpleNamesGrid('colabResearchersGrid', 'colabCountLabel', COLAB_RESEARCHERS, 'ALL');
    };

    window.filterEstagByLetter = function (letter, btnEl) {
        if (btnEl) {
            btnEl.parentElement.querySelectorAll('.alpha-btn').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        renderSimpleNamesGrid('estagResearchersGrid', 'estagCountLabel', ESTAG_RESEARCHERS, letter);
    };

    window.resetEstagFilter = function () {
        renderSimpleNamesGrid('estagResearchersGrid', 'estagCountLabel', ESTAG_RESEARCHERS, 'ALL');
    };

    window.openResearcherProfile = function (name) {
        var modal = document.getElementById('docPreviewModal');
        document.getElementById('docPreviewTag').textContent = 'PERFIL ACADÊMICO & VÍNCULO RELACIONAL CPJA';
        document.getElementById('docPreviewTitle').textContent = name;
        document.getElementById('docPreviewBody').innerHTML =
            '<p><strong>Instituição:</strong> Centro de Pesquisa Jurídica Aplicada (CPJA) • Escola de Direito de São Paulo da FGV.</p>' +
            '<p><strong>Eixo Relacional (Descoberta do Card Sorting):</strong> Na arquitetura concebida para o CPJA, cada pesquisador funciona como um nó relacional de 1ª classe, permitindo ao leitor consultar todas as Linhas de Pesquisa, Relatórios em PDF e Debates vinculados ao cientista jurídico.</p>' +
            '<p><button type="button" class="btn-orange-cta" onclick="closeDocModal(); navigateView(\'pesquisas\');">Ver Pesquisas Relacionadas</button></p>';
        modal.classList.add('open');
    };

    /* ----------------------------------------------------------------------
       9. TELA 5 & 6: DEBATES & PÁGINA DO DEBATE
       ---------------------------------------------------------------------- */
    function renderDebatesAccordion() {
        var container = document.getElementById('debatesAccordionList');
        if (!container) return;

        var qInput = document.getElementById('debateSearchInput');
        var query = qInput ? qInput.value.trim().toLowerCase() : '';

        var filtered = DEBATES_DATA.filter(function (d) {
            if (query) {
                // Specification Page 10: Search runs independently of year/month filter
                if (currentDebateSearchMode === 'autor') {
                    return d.author.toLowerCase().indexOf(query) !== -1;
                }
                return d.title.toLowerCase().indexOf(query) !== -1 || d.preview.toLowerCase().indexOf(query) !== -1;
            }
            var matchYear = d.year === currentDebateYear;
            var matchMonth = (currentDebateMonth === 'ALL') || (d.month === currentDebateMonth);
            return matchYear && matchMonth;
        });

        if (!filtered.length) {
            container.innerHTML = '<p style="padding:12px;color:#666;">Nenhum debate encontrado para o filtro selecionado. Experimente clicar em TODOS os meses ou limpar a busca.</p>';
            return;
        }

        container.innerHTML = filtered.map(function (d, idx) {
            var isOpen = idx === 0 ? ' open' : '';
            return (
                '<div class="cpja-accordion-item' + isOpen + '">' +
                    '<button type="button" class="cpja-accordion-bar" onclick="toggleAccordionItem(this)">' +
                        '<span>' + d.title + '</span>' +
                        '<span>&#9662;</span>' +
                    '</button>' +
                    '<div class="cpja-accordion-content">' +
                        '<div class="debate-preview-box">' +
                            '<p>' + d.preview + '</p>' +
                            '<div class="debate-preview-meta">' +
                                '<span>' + d.author + '</span>' +
                                '<span>publicado em ' + d.date + '</span>' +
                            '</div>' +
                            '<div style="text-align:right;margin-top:6px;">' +
                                '<button type="button" class="btn-orange-cta" style="margin-bottom:0;" onclick="openSingleDebate(\'' + d.id + '\')">Saiba mais</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.selectDebateYear = function (yr, btnEl) {
        currentDebateYear = yr;
        currentDebateMonth = 'ALL';
        btnEl.parentElement.querySelectorAll('.year-tab').forEach(function (b) { b.classList.remove('active'); });
        btnEl.classList.add('active');
        document.querySelectorAll('#debateMonthTabs .month-tab').forEach(function (m, i) {
            m.classList.toggle('active', i === 0);
        });
        renderDebatesAccordion();
    };

    window.selectDebateMonth = function (m, btnEl) {
        currentDebateMonth = m;
        document.querySelectorAll('#debateMonthTabs .month-tab').forEach(function (b) { b.classList.remove('active'); });
        if (btnEl) btnEl.classList.add('active');
        renderDebatesAccordion();
    };

    window.setDebateSearchMode = function (mode) {
        currentDebateSearchMode = mode;
        document.getElementById('debateSearchModeDebate').classList.toggle('active', mode === 'debate');
        document.getElementById('debateSearchModeAutor').classList.toggle('active', mode === 'autor');
        filterDebatesList();
    };

    window.filterDebatesList = function (e) {
        if (e && e.preventDefault) e.preventDefault();
        renderDebatesAccordion();
    };

    window.openSingleDebate = function (debateId) {
        var found = DEBATES_DATA.find(function (d) { return d.id === debateId; }) || DEBATES_DATA[0];
        document.getElementById('singleDebateTitle').textContent = found.title;
        document.getElementById('singleDebateAuthor').textContent = found.author;
        document.getElementById('singleDebateDate').textContent = 'publicado em ' + found.date;
        document.getElementById('singleDebateBody').innerHTML = found.paragraphs.map(function (p) {
            return '<p>' + p + '</p>';
        }).join('');
        navigateView('debate-single');
    };

    window.toggleCommentForm = function () {
        var form = document.getElementById('debateCommentForm');
        if (form) {
            form.classList.toggle('active-form');
        }
    };

    window.submitDebateComment = function (e) {
        e.preventDefault();
        var nome = document.getElementById('commentNome').value;
        var inst = document.getElementById('commentInst').value || 'Leitor CPJA';
        var msg = document.getElementById('commentMsg').value;
        var list = document.getElementById('postedCommentsList');
        if (list) {
            var card = document.createElement('div');
            card.className = 'posted-comment-card';
            card.innerHTML = '<strong>' + nome + ' (' + inst + ')</strong> — <em>Enviado para moderação do CPJA:</em><p style="margin-top:4px;">' + msg + '</p>';
            list.prepend(card);
        }
        e.target.reset();
        showToast('Comentário enviado com sucesso! Aguardando moderação da coordenação do CPJA.');
    };

    /* ----------------------------------------------------------------------
       10. TELA 7 & 8: GALERIA DE VÍDEOS & MODAL VÍDEO EXPANDIDO
       ---------------------------------------------------------------------- */
    function renderVerticalVideoParts(activeIdx) {
        var list = document.getElementById('vertPartsList');
        if (!list) return;
        list.innerHTML = VIDEO_PARTS.map(function (vp, idx) {
            var act = idx === activeIdx ? ' active' : '';
            return (
                '<div class="vert-part-card' + act + '" onclick="selectVideoPart(' + idx + ')">' +
                    '<div class="vert-part-thumb">&#9654; ' + vp.part + '</div>' +
                    '<div class="vert-part-info">' +
                        '<div class="vert-part-title">' + vp.title + '</div>' +
                        '<div>' + vp.part + '</div>' +
                        '<div style="color:#666;">por ' + vp.speaker + '</div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.selectVideoPart = function (idx) {
        var vp = VIDEO_PARTS[idx] || VIDEO_PARTS[0];
        document.getElementById('activeVideoTitle').textContent = vp.title + ' (' + vp.part + ')';
        document.getElementById('activeVideoSubtitle').textContent = vp.subtitle + ' — ' + vp.speaker;
        document.getElementById('canvasVideoTitle').textContent = vp.title + ' — ' + vp.part;
        document.getElementById('canvasVideoSpeaker').textContent = 'Palestrante: ' + vp.speaker + ' (CPJA / FGV)';
        document.getElementById('playerTimeDisplay').textContent = '0:00 / ' + vp.duration;
        document.getElementById('embedCodeInput').value = '<iframe width="640" height="360" src="https://direitogv.fgv.br/cpja/embed/rio20-parte' + (idx + 1) + '" frameborder="0" allowfullscreen></iframe>';
        renderVerticalVideoParts(idx);
        switchPlayerMode('playing');
    };

    window.switchPlayerMode = function (mode) {
        document.getElementById('playerTabParts').classList.toggle('active', mode === 'parts');
        document.getElementById('playerTabEmbed').classList.toggle('active', mode === 'embed');
        document.getElementById('playerTabPlaying').classList.toggle('active', mode === 'playing');

        document.getElementById('playerViewParts').classList.toggle('active', mode === 'parts');
        document.getElementById('playerViewEmbed').classList.toggle('active', mode === 'embed');
        document.getElementById('playerViewPlaying').classList.toggle('active', mode === 'playing');
    };

    window.togglePlayPauseVideo = function () {
        var indicator = document.getElementById('canvasPlayIcon');
        if (!indicator) return;
        if (indicator.textContent.indexOf('Em reprodução') !== -1) {
            indicator.innerHTML = '&#9654; Pausado (Clique para retomar)';
        } else {
            indicator.innerHTML = '&#10074;&#10074; Em reprodução';
        }
    };

    window.copyEmbedCode = function () {
        var inp = document.getElementById('embedCodeInput');
        if (inp) {
            inp.select();
        }
        showToast('Código Embed copiado para a área de transferência!');
    };

    window.scrollRelatedParts = function (dir) {
        if (dir > 0) {
            VIDEO_PARTS.push(VIDEO_PARTS.shift());
        } else {
            VIDEO_PARTS.unshift(VIDEO_PARTS.pop());
        }
        renderVerticalVideoParts(0);
    };

    function renderOutrosVideos(yearFilter) {
        var grid = document.getElementById('outrosThumbsGrid');
        if (!grid) return;
        var filtered = OUTROS_VIDEOS.filter(function (v) {
            return !yearFilter || v.year === yearFilter;
        });
        var visible = filtered.slice(0, 5);
        grid.innerHTML = visible.map(function (v, idx) {
            var highlightStyle = idx === 0 ? 'color:#EC6608;' : '';
            return (
                '<div class="outro-video-card" onclick="playOutroVideo(\'' + v.title.replace(/'/g, "\\'") + '\', \'' + v.sub.replace(/'/g, "\\'") + '\', \'' + v.duration + '\')">' +
                    '<div class="outro-thumb-box">&#9654; ' + v.duration + '</div>' +
                    '<strong style="' + highlightStyle + '">' + v.title + '</strong><br>' +
                    '<span style="color:#555;">' + v.sub + '</span>' +
                '</div>'
            );
        }).join('');
    }

    window.playOutroVideo = function (title, sub, duration) {
        document.getElementById('activeVideoTitle').textContent = title;
        document.getElementById('activeVideoSubtitle').textContent = sub;
        document.getElementById('canvasVideoTitle').textContent = title;
        document.getElementById('canvasVideoSpeaker').textContent = sub + ' • Acervo CPJA';
        document.getElementById('playerTimeDisplay').textContent = '0:00 / ' + duration;
        switchPlayerMode('playing');
        showToast('Carregando vídeo: ' + title);
    };

    window.selectOutrosVideosYear = function (yr, btnEl) {
        btnEl.parentElement.querySelectorAll('.outros-yr-btn').forEach(function (b) { b.classList.remove('active'); });
        btnEl.classList.add('active');
        renderOutrosVideos(yr);
    };

    window.setOutrosVideosPage = function (pg, btnEl) {
        if (btnEl) {
            btnEl.parentElement.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        stepOutrosVideos(1);
    };

    window.stepOutrosVideos = function (dir) {
        if (dir > 0) {
            OUTROS_VIDEOS.push(OUTROS_VIDEOS.shift());
        } else {
            OUTROS_VIDEOS.unshift(OUTROS_VIDEOS.pop());
        }
        renderOutrosVideos();
    };

    window.openExpandedVideoModal = function () {
        var title = document.getElementById('activeVideoTitle').textContent;
        var sub = document.getElementById('activeVideoSubtitle').textContent;
        document.getElementById('expandedVideoHeading').textContent = title;
        document.getElementById('expandedVideoSub').textContent = sub;
        document.getElementById('expandedVideoModal').classList.add('open');
    };

    window.closeExpandedVideoModal = function () {
        document.getElementById('expandedVideoModal').classList.remove('open');
    };

    window.toggleBrowserFullscreen = function () {
        showToast('Alternando visualização em Tela Cheia conforme especificado na pág. 14.');
    };

    /* ----------------------------------------------------------------------
       11. TELA 9: CPJA NA MÍDIA
       ---------------------------------------------------------------------- */
    function renderMidiaCards() {
        var grid = document.getElementById('namidiaCardsGrid');
        if (!grid) return;

        var input = document.getElementById('midiaSearchInput');
        var q = input ? input.value.trim().toLowerCase() : '';

        var filtered = MIDIA_CLIPPINGS.filter(function (item) {
            if (!q) return true;
            if (currentMidiaSearchMode === 'veiculo') {
                return item.veiculo.toLowerCase().indexOf(q) !== -1;
            }
            if (currentMidiaSearchMode === 'autor') {
                return item.author.toLowerCase().indexOf(q) !== -1;
            }
            return item.title.toLowerCase().indexOf(q) !== -1 || item.veiculo.toLowerCase().indexOf(q) !== -1;
        });

        if (!filtered.length) {
            grid.innerHTML = '<p style="color:#666;padding:12px;">Nenhuma notícia encontrada para "' + q + '".</p>';
            return;
        }

        grid.innerHTML = filtered.map(function (c) {
            var safeTitle = c.title.replace(/'/g, "\\'");
            return (
                '<div class="midia-clip-card" onclick="openMidiaClippingModal(\'' + safeTitle + '\', \'' + c.date + '\', \'' + c.veiculo + '\', \'' + c.author + '\')">' +
                    '<div class="midia-clip-title">' + c.title + '</div>' +
                    '<div class="midia-clip-date">' + c.date + '</div>' +
                    '<div class="midia-clip-veiculo">' + c.veiculo + '</div>' +
                '</div>'
            );
        }).join('');
    }

    window.setMidiaSearchMode = function (mode, btnEl) {
        currentMidiaSearchMode = mode;
        if (btnEl) {
            btnEl.parentElement.querySelectorAll('.seg-mode-btn').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        renderMidiaCards();
    };

    window.filterMidiaList = function (e) {
        if (e && e.preventDefault) e.preventDefault();
        renderMidiaCards();
    };

    window.setMidiaPage = function (pageNum, btnEl) {
        if (btnEl) {
            document.querySelectorAll('#namidiaPagination .page-num').forEach(function (b) { b.classList.remove('active'); });
            btnEl.classList.add('active');
        }
        MIDIA_CLIPPINGS.push(MIDIA_CLIPPINGS.shift());
        renderMidiaCards();
        showToast('Página ' + pageNum + ' de recortes de imprensa do CPJA na Mídia');
    };

    window.openMidiaClippingModal = function (title, date, veiculo, author) {
        var modal = document.getElementById('docPreviewModal');
        document.getElementById('docPreviewTag').textContent = 'CLIPPING DE IMPRENSA • ' + veiculo + ' (' + date + ')';
        document.getElementById('docPreviewTitle').textContent = title;
        document.getElementById('docPreviewBody').innerHTML =
            '<p><strong>Veículo:</strong> ' + veiculo + ' | <strong>Data:</strong> ' + date + '</p>' +
            '<p><strong>Pesquisador(a) entrevistado(a):</strong> ' + author + ' (CPJA / FGV Direito SP)</p>' +
            '<p>Repercussão na imprensa nacional das pesquisas empíricas conduzidas pelo Centro de Pesquisa Jurídica Aplicada da FGV Direito SP, cumprindo a missão institucional de municiar o debate público com dados científicos rigorosos.</p>';
        modal.classList.add('open');
    };

    /* ----------------------------------------------------------------------
       12. TELA 11: FALE CONOSCO & UTILITÁRIOS GERAIS
       ---------------------------------------------------------------------- */
    window.submitContactForm = function (e) {
        e.preventDefault();
        var nome = document.getElementById('faleNome').value;
        e.target.reset();
        showToast('Mensagem de ' + nome + ' enviada com sucesso para direitogv@fgv.br!');
    };

    window.handleFgvSitesSelect = function (selectEl) {
        var val = selectEl.value;
        if (!val) return;
        if (val === 'cpja') {
            navigateView('home');
        } else if (val === 'direitogv') {
            if (!isMenuFlipped) toggleFlipMenu();
            if (!isLogoFlipped) toggleFlipLogo();
        } else {
            openInstitutionalSection('Redirecionamento Ecossistema FGV: ' + selectEl.options[selectEl.selectedIndex].text);
        }
        selectEl.value = '';
    };

    window.toggleShareMenu = function (menuId) {
        var menu = document.getElementById(menuId);
        if (menu) menu.classList.toggle('open');
    };

    window.shareItem = function (network) {
        document.querySelectorAll('.share-dropdown-menu').forEach(function (m) { m.classList.remove('open'); });
        showToast('Link compartilhado no ' + network + '!');
    };

    window.incrementLikeCount = function (btnEl) {
        var span = btnEl.querySelector('.like-counter');
        if (span) {
            span.textContent = '19 likes';
        }
        showToast('Você curtiu este conteúdo do CPJA!');
    };

    window.closeDocModal = function () {
        document.getElementById('docPreviewModal').classList.remove('open');
    };

    window.openSpecModal = function () {
        document.getElementById('specModal').classList.add('open');
    };

    window.closeSpecModal = function () {
        document.getElementById('specModal').classList.remove('open');
    };

    var toastTimeout = null;
    window.showToast = function (msg) {
        var toast = document.getElementById('cpjaToast');
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function () {
            toast.classList.remove('show');
        }, 3600);
    };

    /* ----------------------------------------------------------------------
       13. INITIALIZATION ON DOM READY
       ---------------------------------------------------------------------- */
    function initApp() {
        renderTicker();
        renderHeroSlide();
        renderPartnersGrid();
        renderResearchAccordion();
        renderPublicationsAccordion();
        renderConselho();

        buildAlphabetBar('permAlphaBar', 'filterPermByLetter');
        buildAlphabetBar('colabAlphaBar', 'filterColabByLetter');
        buildAlphabetBar('estagAlphaBar', 'filterEstagByLetter');

        renderPermResearchers('ALL');
        renderSimpleNamesGrid('colabResearchersGrid', 'colabCountLabel', COLAB_RESEARCHERS, 'ALL');
        renderSimpleNamesGrid('estagResearchersGrid', 'estagCountLabel', ESTAG_RESEARCHERS, 'ALL');

        renderDebatesAccordion();
        renderVerticalVideoParts(0);
        renderOutrosVideos('2012');
        renderMidiaCards();

        // Automatic Hero Banner & Ticker Timers
        heroTimer = setInterval(function () {
            if (!heroPaused && currentView === 'home') {
                stepHeroSlide(1);
            }
        }, 5500);

        tickerTimer = setInterval(function () {
            if (!tickerPaused) {
                stepTicker(1);
            }
        }, 6500);

        // Close modals on Escape key
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                closeExpandedVideoModal();
                closeDocModal();
                closeSpecModal();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
})();
