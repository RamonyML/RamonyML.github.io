export type Project = {
  title: string;
  description: string;
  tags: string[];
  status: string;
  demoUrl?: string;
  repoUrl?: string;
  note?: string;
  stage: "producao" | "desenvolvimento" | "venda";
  tier?: "generico" | "premium";
  /** Preço do arquivo do template (autoinstalável). Ajuste aqui pra mudar no site inteiro. */
  price?: string;
  /** Preço do serviço sob medida: aplicar a identidade do cliente e publicar. */
  customPrice?: string;
};

export type FeaturedProjectStat = {
  label: string;
  value: string;
};

export type FeaturedProjectData = {
  title: string;
  description: string;
  quote: string;
  stats: FeaturedProjectStat[];
  tags: string[];
  status: string;
  demoUrl?: string;
  note?: string;
};

export const featuredProjects: FeaturedProjectData[] = [
  {
    title: "Eterno Dia",
    description:
      "SaaS que reúne, em tempo real, as fotos e vídeos que os convidados de um evento registram, num álbum colaborativo acessado por link ou QR Code, sem precisar instalar nada. Checkout com Stripe e Asaas, crop de imagem direto no navegador, download do álbum completo em ZIP e um painel de moderação para o organizador.",
    quote:
      "Foi o primeiro produto que tirei do zero sozinho, cobrando de verdade: modelei o banco, integrei os pagamentos, pensei em cada detalhe sabendo que ia rodar no dia mais importante da vida de alguém. É o projeto que mais me orgulho.",
    stats: [
      { label: "Planos", value: "3" },
      { label: "Pagamentos", value: "Stripe + Asaas" },
      { label: "Álbum", value: "Tempo real" },
    ],
    tags: ["React 19", "Vite", "Tailwind CSS 4", "Firebase", "Stripe", "Asaas"],
    status: "SaaS próprio · Em produção",
    demoUrl: "https://eternodia.com",
    note: "Produto proprietário, código-fonte não disponível publicamente.",
  },
  {
    title: "JUBATRIM",
    description:
      "Site oficial e loja online da Juventude Batista do Triângulo Mineiro: projetos missionários e congressos, cada um com tema visual próprio (o Turma de Minas virou HQ), agenda, galeria e página de links da bio. A loja tem galeria com zoom em alta resolução, checkout com PIX pela Asaas e webhook que confirma e estorna sozinho, retirada no evento ou Correios via SuperFrete, conta do cliente com Google ou e-mail e senha, avaliações só de quem comprou e acompanhamento de pedido por código. E-mails com domínio próprio via Resend, suporte direto pelo site e um painel para a equipe atualizar tudo, fotos inclusas, sem saber programar.",
    quote:
      "É um dos maiores projetos que já fiz: site institucional, loja com pagamento de verdade e um painel para uma equipe que não programa. Cuidei de cada detalhe, do webhook do PIX ao mascote que comemora quando alguém compra.",
    stats: [
      { label: "Pagamento", value: "PIX · Asaas" },
      { label: "E-mails", value: "Resend" },
      { label: "Painel", value: "Sem código" },
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Firebase",
      "Asaas (PIX)",
      "Resend",
      "Vercel Blob",
      "Vercel",
    ],
    status: "Site e loja · Em produção",
    demoUrl: "https://jubatrim.com.br",
    note: "Projeto de cliente, código-fonte não disponível publicamente.",
  },
  {
    title: "HT Glow Fit",
    description:
      "Loja completa, do zero, para uma marca real de moda fitness feminina, com domínio próprio. Carrinho com reserva de estoque server-side (transação no Firestore não deixa vender a mesma peça duas vezes), checkout com pagamento PIX pela Asaas e frete calculado por CEP na SuperFrete. Pedido pago avisa a loja por e-mail via Resend. A cliente tem conta com foto de perfil recortada no navegador, agenda de endereços, histórico de compras com status e avaliação das peças por estrelas para quem já recebeu. Painel administrativo em rota oculta, com dashboard de vendas, controle de estoque e gestão de pedidos.",
    quote:
      "Peguei um projeto de cliente de ponta a ponta: modelei o banco, cuidei do pagamento e do frete, pensei em cada detalhe da experiência de quem compra e de quem administra. Ver a loja dela no ar, vendendo de verdade, é o tipo de coisa que me move.",
    stats: [
      { label: "Pagamento", value: "PIX · Asaas" },
      { label: "Frete", value: "SuperFrete" },
      { label: "Estoque", value: "Tempo real" },
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Firebase",
      "Asaas (PIX)",
      "SuperFrete",
      "Resend",
      "Vercel",
    ],
    status: "Cliente real · Em produção",
    demoUrl: "https://htglowfit.com",
    note: "Projeto de cliente, código-fonte não disponível publicamente.",
  },
];

export const projects: Project[] = [
  {
    title: "Handzo",
    description:
      "ERP fiscal-financeiro multi-tenant e white-label para PMEs brasileiras e escritórios de contabilidade, com clientes emitindo nota todos os dias. Emissão de NFS-e nos padrões Nacional (DPS) e ABRASF municipal, NF-e e CT-e, com cerca de doze camadas de validação antes de consumir numeração fiscal, porque número queimado abre buraco na série e não se conserta sozinho. Inclui Reforma Tributária (IBS/CBS, CST e cClassTrib), substituição de nota no padrão federal, conciliação bancária por Open Finance e cobrança recorrente. O diferencial é emitir nota fiscal pelo WhatsApp: o cliente descreve a nota no chat e recebe o PDF autorizado na mesma conversa.",
    tags: ["React 18", "TypeScript", "Vite", "Tailwind", "shadcn/ui", "Supabase", "Edge Functions", "TanStack Query", "Pluggy", "Asaas", "Vercel"],
    status: "ERP fiscal · DEVIA · Em produção",
    note: "Produto da Hands Business, sob contrato da DEVIA. Código proprietário.",
    stage: "producao",
  },
  {
    title: "FISCO API",
    description:
      "Motor próprio de emissão fiscal que fala direto com a Receita Federal, as SEFAZ e as prefeituras, sem intermediário: NFS-e Nacional, NF-e, CT-e e MDF-e. Desde out/2026 emite notas reais para dezenas de empresas. Todo XML é conferido no leiaute oficial (XSD) e em centenas de regras de rejeição antes do envio. O certificado A1 fica num assinador isolado, protegido por KMS. A numeração é feita pelo servidor, com trava e idempotência, e cada rejeição real vira um teste de regressão. Já vem pronta para a Reforma Tributária (IBS/CBS).",
    tags: ["Node.js", "TypeScript", "Fastify", "PostgreSQL", "AWS Lambda", "KMS", "Secrets Manager", "S3", "DynamoDB", "xml-crypto", "libxml2", "Vercel"],
    status: "API fiscal · DEVIA · Em produção",
    note: "Produto da DEVIA. Código proprietário.",
    stage: "producao",
  },
  {
    title: "Gerador de O.S.",
    description:
      "CRM operacional de minha autoria para provedores de internet, criado e mantido por mim desde dezembro de 2023, em infraestrutura própria. Vai muito além de gerar Ordens de Serviço: hub de demandas do suporte, chamados internos no estilo GLPI, escala de turnos, agenda de visitas técnicas, base de condomínios, registro de upgrades e comissões, comunicados e gestão de usuários. O acesso é controlado em três camadas (guards de rota, regras do Firestore e Cloud Functions) por setor, hierarquia e papéis. O núcleo é a integração com o ERP MK Solutions: uma Cloud Function orquestra o atendimento de ponta a ponta (abre o protocolo, insere os comentários em sequência e cria a O.S.) por 8 endpoints REST, com as credenciais isoladas no Secret Manager. São 37 formulários, 170 variantes de O.S. e cerca de 70 mil linhas de TypeScript, com testes em Vitest. Foi usado diariamente pelo suporte técnico de um provedor de fibra óptica, onde reduziu o atendimento de 10–15 minutos para menos de 2.",
    tags: ["React 19", "TypeScript", "Vite", "Material UI", "Firebase", "Cloud Functions", "Secret Manager", "REST API", "Vitest"],
    status: "CRM autoral · Desde dez. 2023 · v4.0.1",
    note: "Software autoral. Código-fonte e infraestrutura de minha titularidade, em repositório privado; sem prints para preservar dados e marcas de terceiros.",
    stage: "producao",
  },
  {
    title: "Elegancy NR Nails",
    description:
      "Site e agenda online para uma nail designer real em Uberlândia, que atende a domicílio e em espaço de atendimento, com domínio próprio. A cliente escolhe o cuidado (unhas, cabelo ou sobrancelha), o local e um horário livre, calculado com o tempo de deslocamento entre um atendimento e outro. A reserva passa por uma função no servidor, sem login, e uma restrição de exclusão no Postgres impede dois atendimentos no mesmo horário. Confirmação e lembretes por e-mail via Resend, notificações push no celular da profissional e um painel PWA pensado para o celular, com agenda do dia e do mês, retornos, bloqueios, valores com reajuste programado e a galeria do site editável, com publicação. Identidade nova da marca e um traço contínuo que se desenha com a rolagem e termina num coração.",
    tags: ["HTML", "CSS", "JavaScript", "Supabase", "PostgreSQL", "Edge Functions", "Resend", "Web Push", "Vercel"],
    status: "Cliente real · Em produção",
    demoUrl: "https://elegancynrnails.com.br",
    note: "Projeto de cliente, código-fonte não disponível publicamente.",
    stage: "producao",
  },
  {
    title: "OSLine",
    description:
      "Produto SaaS white-label para provedores regionais de internet, generalizando os conceitos operacionais do Gerador de O.S. (chamados, escala, chat interno) para atender múltiplos provedores-clientes. Arquitetura multi-tenant no Firestore, com isolamento de dados por tenant em ~24 coleções e permissões por setor e hierarquia.",
    tags: ["React 19", "TypeScript", "Firestore Multi-Tenant", "Firebase"],
    status: "Em desenvolvimento ativo",
    note: "Produto ainda não lançado publicamente.",
    stage: "desenvolvimento",
  },
  {
    title: "Studio Jê Cunha",
    description:
      "Landing page editorial para um studio real de estética e micropigmentação em Marituba, PA, campeão nacional de micropigmentação em 2025. Identidade construída a partir da marca da cliente: tipografia serifada editorial, paleta porcelana com salmão e dourado, scroll suave com Lenis, galeria de resultados com arraste, vídeos que só tocam em vista e preview de imagem que segue o cursor na lista de serviços.",
    tags: ["HTML", "CSS", "JavaScript", "Lenis"],
    status: "Cliente real · Em desenvolvimento",
    demoUrl: "https://jecunha.vercel.app",
    note: "Site no ar, em fase final de aprovação com a cliente.",
    stage: "desenvolvimento",
  },
  {
    title: "Lorrana Pinto",
    description:
      "Site com agendamento próprio para uma psicóloga real que atende online e presencialmente no Pará. A direção visual parte da logo dela, uma peça de quebra-cabeça com coração: paleta creme, amarelo e terracota, grão de impressão antiga, o retrato que chega em quatro peças e se encaixa, um quebra-cabeça que o visitante monta e revela um recado, e dúvidas em que cada pergunta é uma peça que encaixa ao abrir. Texto inteiro na voz dela. O motor de agenda, em TypeScript puro com testes, reserva horário sem cadastro e sem senha e respeita o Código de Ética do CFP e a LGPD desde o desenho.",
    tags: ["HTML", "CSS", "JavaScript", "Next.js 16", "TypeScript", "Firebase", "Vercel"],
    status: "Cliente real · Em desenvolvimento",
    note: "Prévia fora do ar, aguardando a decisão da cliente. Repositório privado.",
    stage: "desenvolvimento",
  },
  {
    title: "Samyra Priscila",
    description:
      "Página de apresentação e hub de links para uma criadora de conteúdo de beleza real, com 1,4 milhão de seguidores somados no Instagram, TikTok e YouTube. Identidade construída do zero a partir do próprio conteúdo dela: Bodoni Moda com tamanho óptico travado, paleta porcelana com cacau e caramelo, fotos e clipes curados e otimizados do perfil (incluindo o mídia kit), galeria arrastável com vídeos que só tocam em vista, preview de imagem que segue o cursor e texto todo em primeira pessoa, como se ela mesma falasse.",
    tags: ["HTML", "CSS", "JavaScript", "Lenis", "Vercel"],
    status: "Cliente real · Em desenvolvimento",
    demoUrl: "https://samyrapriscila.vercel.app",
    note: "Site no ar, em fase de aprovação com a cliente. Repositório privado; fotos pertencem à criadora.",
    stage: "desenvolvimento",
  },
  {
    title: "Sapiens Contabilidade",
    description:
      "Landing page para um escritório de contabilidade real em Joinville, SC, focado em micro e pequenas empresas, com destaque para oficinas mecânicas. Tipografia editorial com Cormorant Garamond e Jost, predominância branca com o marinho e o turquesa da marca, e uma abertura em que a logo surge e a cortina sobe revelando o site. Tem um seletor de logo para a cliente comparar a identidade oficial com duas propostas, trocando a marca na página inteira. A seção de oficinas fica em fundo escuro, com um carrossel em fade que passa pelos outros segmentos atendidos. Também tem WhatsApp com mensagem pronta por contexto, formulário de proposta com consentimento LGPD, prévia de link para o WhatsApp e SEO com dados estruturados.",
    tags: ["HTML", "CSS", "JavaScript", "Lucide", "Vercel"],
    status: "Cliente real · Em desenvolvimento",
    demoUrl: "https://sapiens-contabilidade.vercel.app",
    note: "Site no ar, em fase de aprovação com a cliente. Repositório privado.",
    stage: "desenvolvimento",
  },
  {
    title: "Ludi",
    description:
      "Site de exposição do arquivo pessoal de uma cosplayer real, com dez personagens e 34 fotos curadas do perfil dela. A interface é uma ficha de personagem impressa, com réguas de marcação, molduras de canto e numeração à mostra, e a seção de elenco reinterpreta a tela de seleção de campeão do League of Legends. O tema claro e o escuro usam a mesma dupla de cores com os papéis trocados, e a troca abre em círculo a partir do próprio botão. Sem framework nem etapa de build: 770 KB na carga inicial e LCP de 252 ms no celular.",
    tags: ["HTML", "CSS", "JavaScript", "View Transitions", "Vercel"],
    status: "Em produção",
    demoUrl: "https://sailorlu.vercel.app",
    note: "Repositório privado. As fotos pertencem à cosplayer.",
    stage: "producao",
  },
  {
    title: "Belaroids",
    description:
      "Landing page para a Belaroids, marca de fotografia instantânea com câmera Instax. Estética de álbum de memórias artesanal: textura de papel, doodles kawaii desenhados à mão, polaroids com rotação aleatória, scroll reveal e parallax de mouse nos elementos decorativos.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Em produção",
    demoUrl: "https://belaroids.vercel.app/",
    repoUrl: "https://github.com/RamonyML/belaroids",
    stage: "producao",
  },
  {
    title: "Belle Studio",
    description:
      "Landing page para salão de beleza, com hero animado, catálogo de serviços, galeria, planos e depoimentos. Construída como modelo de site institucional para negócios locais.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/landing-premium/index.html",
    stage: "venda",
    tier: "generico",
    price: "R$ 897",
    customPrice: "R$ 2.000",
  },
  {
    title: "Studio Nova",
    description:
      "Sistema de landing page multi-nicho, construído para venda como produto: 4 paletas de cor prontas (Índigo, Esmeralda, Rosé, Grafite), FAQ acessível sem JS e formulário integrado com WhatsApp, um único código-base cobrindo vários segmentos de negócio.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/studio-nova/index.html",
    stage: "venda",
    tier: "generico",
    price: "R$ 897",
    customPrice: "R$ 2.000",
  },
  {
    title: "Exata Contábil",
    description:
      "Landing page para escritórios de contabilidade, construída do zero com identidade própria: predominância branca com detalhes em azul, ícones Lucide e fundos fotográficos com efeito parallax intercalados entre as seções.",
    tags: ["HTML", "Tailwind CSS", "JavaScript", "Lucide Icons"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/contabilidade/index.html",
    stage: "venda",
    tier: "generico",
    price: "R$ 897",
    customPrice: "R$ 2.000",
  },
  {
    title: "Obscura",
    description:
      "Landing page premium para fotógrafos, com identidade editorial (preto + dourado champagne). Cursor customizado, scroll horizontal pinado na galeria de trabalhos, lightbox em tela cheia e fundos com parallax.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/fotografia/index.html",
    stage: "venda",
    tier: "premium",
    price: "R$ 1.800",
    customPrice: "R$ 3.500",
  },
  {
    title: "Jogaê",
    description:
      "Landing page para comunidade gamer de matchmaking, com identidade neon (verde + roxo sobre preto). Cursor em formato de mira, glitch RGB no título, piso holográfico animado, contadores e countdown de torneio, easter egg com código Konami e efeitos sonoros 8-bit opcionais.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/jogae/index.html",
    stage: "venda",
    tier: "premium",
    price: "R$ 1.800",
    customPrice: "R$ 3.500",
  },
  {
    title: "Apetite",
    description:
      "Landing page para restaurantes e delivery, com identidade editorial em carvão quente e terracota. Slider de pratos com arraste e indicadores, cardápio em abas no estilo de menu impresso, galeria de ambiente e pedido direto pelo WhatsApp.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/apetite/index.html",
    stage: "venda",
    tier: "premium",
    price: "R$ 1.800",
    customPrice: "R$ 3.500",
  },
  {
    title: "Vigor",
    description:
      "Landing page para academias e personal trainers, com identidade em preto fosco e vermelho intenso. Contador de resultados animado, cardápio de planos com destaque, galeria de estrutura e agendamento de aula experimental pelo WhatsApp.",
    tags: ["HTML", "Tailwind CSS", "JavaScript"],
    status: "Produto à venda · pronto",
    demoUrl: "/demos/vigor/index.html",
    stage: "venda",
    tier: "premium",
    price: "R$ 1.800",
    customPrice: "R$ 3.500",
  },
  {
    title: "Escala Memorial",
    description:
      "App do grupo de louvor e da equipe de mídia de uma igreja batista: o líder cadastra os cultos e monta a escala, e cada membro marca em quais dias pode servir e vê onde foi escalado, tudo pensado primeiro para o celular. Permissões por papel direto no Postgres (RLS), convites e contas em Edge Functions, lembretes diários agendados com pg_cron e enviados uma vez só por e-mail, playlist do culto com arrastar e soltar e card da escala desenhado em canvas e compartilhado direto no WhatsApp.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui", "TanStack Query", "Supabase", "pg_cron", "Resend"],
    status: "Em produção",
    demoUrl: "https://memorial-escala.vercel.app",
    note: "Repositório privado.",
    stage: "producao",
  },
];
