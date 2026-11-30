/* Portal do Distribuidor v2 — conteúdo do jogo (missões, roteiros, lições e quizzes).
   Regras e números: ../regras-do-plano.md (fonte única). Preços e produtos: kaiabishop.com.br/data.js.
   Proibido aqui: promessa de cura/tratamento, garantia de ganho, depoimento inventado, urgência falsa. */
window.KJ = {
  niveis: [
    { xp: 0, n: 'Semente', e: '🌱', s: 'Todo grande caminho começa pequeno.' },
    { xp: 120, n: 'Broto', e: '🌿', s: 'Você já está aparecendo.' },
    { xp: 350, n: 'Muda', e: '🪴', s: 'Rotina criada. Agora é constância.' },
    { xp: 800, n: 'Árvore', e: '🌳', s: 'Quem te segue já sabe o que você faz.' },
    { xp: 1600, n: 'Bosque', e: '🌲', s: 'Você ensina pelo exemplo.' },
    { xp: 3200, n: 'Floresta', e: '🏞️', s: 'Um ecossistema que cresce com você.' }
  ],

  /* missões: o tipo decide o botão de 1 clique. {nome} = seu primeiro nome, {produto} = produto do dia */
  missoes: {
    post:     { xp: 20, e: '📲', t: 'Poste o {produto} no seu status', s: 'A arte sai com o seu WhatsApp e a legenda pronta.' },
    reel:     { xp: 25, e: '🎬', t: 'Poste um reel pronto', s: 'Vídeo narrado da biblioteca. É só compartilhar.' },
    convite:  { xp: 30, e: '💌', t: 'Mande o seu convite para 1 pessoa', s: 'Mensagem pronta + apresentação narrada de 3 minutos.' },
    cliente:  { xp: 20, e: '🛍️', t: 'Mande a sua loja para 1 cliente', s: 'O cliente escolhe e cai direto no seu WhatsApp.' },
    recompra: { xp: 30, e: '🔁', t: 'Ofereça o cliente cadastrado', s: 'Para quem já compra de você: até 40% off todo mês.' },
    retorno:  { xp: 20, e: '💬', t: 'Pergunte o que acharam', s: 'Quem recebeu ontem merece um retorno hoje.' },
    licao:    { xp: 15, e: '🎓', t: 'Faça a lição do dia', s: '2 minutos e um quiz rápido.' }
  },
  /* o dia sempre tem: 1 conteúdo + 1 relacionamento + 1 aprendizado */
  rodizio: { conteudo: ['post', 'post', 'reel'], relacao: ['convite', 'cliente', 'recompra', 'convite', 'retorno', 'cliente', 'recompra'] },

  /* roteiros prontos. {nome} = seu primeiro nome, {link} = link certo, {produto} etc. */
  roteiros: {
    convite: [
      { tom: 'Amigo', txt: 'Oi! Tudo bem? Separei uma apresentação de 3 minutos que tem muito a ver com você. Assiste com som 🎧 e me conta o que achou:\n{link}' },
      { tom: 'Direto', txt: 'Oi! Estou com a Kaiabí, produtos naturais, e tem um caminho para quem quer uma renda extra no próprio tempo. São 3 minutos, com som:\n{link}' },
      { tom: 'Curioso', txt: 'Posso te mostrar uma coisa? É rapidinho, 3 minutos. Assiste com som e depois me diz se faz sentido pra você:\n{link}' }
    ],
    cliente: [
      { tom: 'Amigo', txt: 'Oi! Montei a minha lojinha de produtos naturais Kaiabí 🌿 Dá uma olhada, cada produto tem uma explicação narrada. Qualquer dúvida, é só me chamar aqui:\n{link}' },
      { tom: 'Direto', txt: 'Oi! Estes são os produtos naturais que eu uso e indico. Você escolhe e já cai no meu WhatsApp para pedir:\n{link}' },
      { tom: 'Curioso', txt: 'Você sabia que dá para cuidar da rotina com produtos naturais sem complicação? Separei os meus favoritos aqui:\n{link}' }
    ],
    recompra: [
      { tom: 'Amigo', txt: 'Oi! Como você já usa os produtos todo mês, tem um jeito de pagar bem menos: virar cliente cadastrado Kaiabí. No primeiro pedido você leva R$ 400 em produtos pagando R$ 280, e depois as recompras saem com até 40% de desconto. Não precisa vender nada. Explico em 2 minutos aqui:\n{link}' },
      { tom: 'Direto', txt: 'Oi! Você compra todo mês, então vale a pena: como cliente cadastrado você paga até 40% menos nas recompras (o primeiro pedido é R$ 400 em produtos por R$ 280). Sem obrigação de vender. Quer que eu te explique?\n{link}' },
      { tom: 'Curioso', txt: 'Oi! Fiz uma conta pra você: o que você compra comigo todo mês poderia sair até 40% mais barato. Quer saber como? Assiste esses 2 minutos:\n{link}' }
    ],
    retorno: [
      { tom: 'Amigo', txt: 'Oi! Conseguiu assistir aquela apresentação que te mandei? Queria muito saber o que você achou 😊' },
      { tom: 'Direto', txt: 'Oi! Ficou alguma dúvida sobre a apresentação da Kaiabí? Posso te responder agora.' },
      { tom: 'Curioso', txt: 'Oi! De 0 a 10, quanto aquela apresentação tem a ver com o seu momento? Me conta 😉' }
    ]
  },

  /* trilha de aprendizado (estilo caminho): cada lição tem cartões curtos e um quiz */
  unidades: [
    { id: 'u1', n: 'Comece por aqui', c: '#673367', licoes: ['c1', 'c2', 'c3'] },
    { id: 'u2', n: 'O plano sem mistério', c: '#017761', licoes: ['pl1', 'pl2', 'pl3'] },
    { id: 'u3', n: 'Produtos que você indica', c: '#8a6d1f', licoes: ['pr1', 'pr2'] },
    { id: 'u4', n: 'Cliente que volta', c: '#673367', licoes: ['rc1', 'rc2'] },
    { id: 'u5', n: 'Divulgação grátis', c: '#017761', licoes: ['o1', 'o2', 'o3', 'o4'] },
    { id: 'u6', n: 'Anúncios', c: '#8a6d1f', licoes: ['p1', 'p2', 'p3', 'p4'] }
  ],
  licoes: {
    pl1: { titulo: 'Os 3 planos de entrada', min: 3, txt: [
      'Starter: você recebe R$ 400 em produtos e paga R$ 280. Depois, compra com até 40% de desconto nas recompras. Não tem ganhos de rede: é o plano de quem quer consumir pagando menos.',
      'Empreendedor: R$ 800 em produtos por R$ 560. Compra com até 50% de desconto e ganha sobre a equipe até a 3ª geração (10%, 6% e 6%).',
      'Diretor: R$ 1.800 em produtos por R$ 1.260. Até 50% de desconto e ganhos até a 5ª geração (20%, 10%, 6,5%, 5,4% e 3,5%).'],
      quiz: [
        { q: 'No Starter, quanto a pessoa paga pelos R$ 400 em produtos?', o: ['R$ 400', 'R$ 280', 'R$ 560'], a: 1, x: 'A adesão tem 30% de desconto, aplicado no cadastro.' },
        { q: 'Um cliente quer só consumir com desconto, sem vender. Qual plano faz sentido?', o: ['Starter', 'Diretor', 'Nenhum'], a: 0, x: 'O Starter é o plano do consumidor: até 40% nas recompras, sem obrigação de vender.' },
        { q: 'Até qual geração o Diretor ganha sobre a equipe?', o: ['3ª', '5ª', '10ª'], a: 1, x: '20 / 10 / 6,5 / 5,4 / 3,5% da 1ª à 5ª geração.' }] },
    pl2: { titulo: 'Ativação e desconto', min: 2, txt: [
      'A ativação mensal é de R$ 100: os primeiros R$ 100 em compras do mês são em preço cheio.',
      'Acima disso, você compra com até 50% de desconto (no Starter, até 40%). É isso que gera a sua margem de revenda.',
      'Conta honesta: se você compra R$ 600 na tabela no mês, paga R$ 100 + R$ 250 = R$ 350. Revendendo tudo pelo preço de tabela, a margem bruta é R$ 250. Resultado depende de você vender.'],
      quiz: [
        { q: 'Os primeiros R$ 100 em compras do mês são…', o: ['Grátis', 'Em preço cheio', 'Com 50% off'], a: 1, x: 'É a ativação mensal.' },
        { q: 'Comprando R$ 600 na tabela (com até 50% acima da ativação), quanto você paga?', o: ['R$ 300', 'R$ 350', 'R$ 600'], a: 1, x: 'R$ 100 cheio + metade dos outros R$ 500.' }] },
    pl3: { titulo: 'Bônus e o que nunca prometer', min: 2, txt: [
      'Bônus início rápido: cada R$ 3 em compras vira 1 ponto, e 1 ponto vale R$ 1 no escritório virtual.',
      'A graduação é por diferença e é o único bônus infinito.',
      'Nunca diga quanto alguém vai ganhar. Mostre como o plano funciona e deixe claro: o resultado depende da dedicação de cada um.'],
      quiz: [
        { q: 'R$ 300 em compras viram quantos pontos no início rápido?', o: ['30', '100', '300'], a: 1, x: 'Cada R$ 3 = 1 ponto.' },
        { q: 'Alguém pergunta: "quanto eu vou ganhar?". O que você responde?', o: ['Uns R$ 5 mil por mês', 'Mostro como o plano funciona; depende da dedicação', 'Garanto que volta o investimento'], a: 1, x: 'Garantia de ganho é proibida. Verdade constrói reputação.' }] },
    pr1: { titulo: 'Os campeões de recompra', min: 3, txt: [
      'Mag Seven: sete formas de magnésio em cada cápsula (dimagnésio malato, sulfato, taurato, bisglicinato, citrato malato, creatina quelato e óxido). 60 cápsulas de 500 mg.',
      'Ômega Super: 1.000 mg de DHA e 400 mg de EPA por porção, com selo MEG-3.',
      'Calmais: zinco, magnésio, cromo, ácido fólico, vitaminas B6 e B12. 120 cápsulas.'],
      quiz: [
        { q: 'Quantas formas de magnésio tem o Mag Seven?', o: ['3', '6', '7'], a: 2, x: 'Sete formas num pote só.' },
        { q: 'Quanto DHA tem o Ômega Super por porção?', o: ['400 mg', '1.000 mg', '100 mg'], a: 1, x: '1.000 mg de DHA + 400 mg de EPA.' }] },
    pr2: { titulo: 'Como falar de produto natural', min: 2, txt: [
      'Fale de rotina e de composição: "tem magnésio e vitaminas do complexo B", "é o que eu tomo à noite".',
      'Nunca diga que um produto cura, trata ou previne doença. Quem cuida de doença é o profissional de saúde.',
      'Conte a sua experiência real. Se ainda não usou, diga que está começando: verdade vende mais que exagero.'],
      quiz: [
        { q: 'Qual frase pode usar?', o: ['O Calmais trata ansiedade', 'O Calmais tem magnésio e vitaminas B6 e B12', 'O Calmais cura insônia'], a: 1, x: 'Composição e rotina, sempre. Promessa de tratamento é proibida (ANVISA).' }] },
    rc1: { titulo: 'O segredo do multinível: quem volta', min: 3, txt: [
      'O cliente que compra todo mês é o coração do negócio. Vender uma vez é bom; ser a pessoa de confiança dele todo mês é melhor.',
      'Para quem já compra de você, ofereça o cliente cadastrado (plano Starter): R$ 400 em produtos por R$ 280 e depois até 40% nas recompras.',
      'Explique sem jargão: "virar cliente cadastrado" é mais claro que "fazer o Starter". A sua loja já faz esse convite sozinha, no fim de cada página.'],
      quiz: [
        { q: 'Como explicar o Starter para um cliente?', o: ['"Entra no meu Starter"', '"Vira cliente cadastrado e paga até 40% menos nas recompras"', '"É uma pirâmide boa"'], a: 1, x: 'Fale a língua do cliente.' }] },
    rc2: { titulo: 'Calendário de recompra', min: 2, txt: [
      'Anote quando cada cliente comprou. Um pote de 60 cápsulas dura cerca de um mês para quem toma 2 por dia.',
      'Uns 5 dias antes de acabar, mande uma mensagem: "Seu Mag Seven deve estar no fim, separo o próximo?".',
      'Cliente lembrado é cliente que volta. E quem volta todo mês é quem mais aproveita o cliente cadastrado.'],
      quiz: [
        { q: 'Quando lembrar o cliente da recompra?', o: ['Quando ele reclamar', 'Uns dias antes de acabar', 'Nunca, ele lembra sozinho'], a: 1, x: 'Antecipar é servir bem.' }] }
  },
  /* quiz extra para as lições antigas (dados.js) */
  quizAulas: {
    c1: [{ q: 'Quantos nomes entram na sua primeira lista?', o: ['5', '20', '100'], a: 1, x: 'Escreva 20 nomes sem julgar ninguém.' }],
    c2: [{ q: 'O que fazer 24 horas depois de mandar o convite?', o: ['Nada', 'Perguntar o que a pessoa achou', 'Mandar de novo'], a: 1, x: 'Quem pergunta, cadastra mais.' }],
    c3: [{ q: 'Pode usar depoimento de outra pessoa como se fosse seu?', o: ['Pode', 'Nunca'], a: 1, x: 'Depoimento inventado é proibido.' }],
    o1: [{ q: 'Quantos status por dia funcionam bem?', o: ['1 por semana', '3 a 5', '30'], a: 1, x: 'Produto, rotina e convite.' }],
    o2: [{ q: 'O que vai na bio do Instagram?', o: ['Nada', 'O que você faz + o seu link'], a: 1, x: 'Uma linha e um link.' }],
    o3: [{ q: 'Em grupos, o que fazer primeiro?', o: ['Mandar propaganda', 'Ajudar e participar'], a: 1, x: 'Spam queima o seu nome.' }],
    o4: [{ q: 'O que decide se a pessoa continua vendo o vídeo?', o: ['A primeira frase', 'A música do fim'], a: 0, x: 'O começo forte segura a atenção.' }],
    p1: [{ q: 'Quando começar a anunciar?', o: ['No primeiro dia', 'Quando o orgânico já gera conversa'], a: 1, x: 'Anúncio acelera o que já funciona.' }],
    p2: [{ q: 'Qual ferramenta usar no Meta?', o: ['Botão Impulsionar', 'Gerenciador de Anúncios'], a: 1, x: 'Mais controle de público e objetivo.' }],
    p3: [{ q: 'Para onde mandar o clique do Google?', o: ['Página inicial', 'Página do produto'], a: 1, x: 'Quem procura o produto quer ver o produto.' }],
    p4: [{ q: 'Com que frequência trocar o criativo no TikTok?', o: ['Nunca', 'A cada 1 ou 2 semanas'], a: 1, x: 'O público cansa rápido.' }]
  },

  conquistas: [
    { id: 'conv1', e: '💌', n: 'Primeiro convite', s: 'Mandou o 1º convite' },
    { id: 'midia1', e: '📲', n: 'No ar', s: 'Postou a 1ª mídia' },
    { id: 'st3', e: '🔥', n: '3 dias seguidos', s: 'Sequência de 3 dias' },
    { id: 'st7', e: '⚡', n: 'Semana perfeita', s: 'Sequência de 7 dias' },
    { id: 'st30', e: '👑', n: 'Imparável', s: 'Sequência de 30 dias' },
    { id: 'conv10', e: '🚀', n: '10 convites', s: 'Mandou 10 convites' },
    { id: 'rec5', e: '🔁', n: 'Fidelizador', s: 'Ofereceu o cliente cadastrado 5 vezes' },
    { id: 'plano', e: '🧭', n: 'Sabe o plano', s: 'Gabaritou a unidade do plano' },
    { id: 'anvisa', e: '🛡️', n: 'Guardião da verdade', s: 'Gabaritou "Como falar de produto"' },
    { id: 'bau', e: '🎁', n: 'Primeiro baú', s: 'Fechou as 3 missões de um dia' },
    { id: 'meta', e: '🎯', n: 'Meta batida', s: 'Bateu a meta da semana' },
    { id: 'n3', e: '🌿', n: 'Muda', s: 'Chegou ao nível Muda' }
  ],
  /* baú: recompensa variável ao fechar o dia (dica real, nunca promessa) */
  bau: [
    'Dica: status com a sua voz tem mais visualização que foto. Grave 15 segundos contando o seu dia.',
    'Dica: responda todo mundo que reagir ao seu status. Cada reação é uma conversa aberta.',
    'Dica: quem pergunta "o que achou?" 24 h depois do convite cadastra mais.',
    'Dica: o cliente que compra todo mês é o coração do negócio. Ofereça o cliente cadastrado.',
    'Dica: mande o link do produto, não só o da loja. Menos cliques, mais pedidos.',
    'Dica: poste no mesmo horário todo dia. Constância vence intensidade.',
    'Dica: a sua loja já oferece o cliente cadastrado no fim de cada página. Mande o link!'
  ]
};
