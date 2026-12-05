# Apresentações Kaiabí — manual de manutenção AI-first

Este repositório é público e vira **apresentacao.kaiabishop.com.br** (GitHub Pages, ramo main).
Toda mudança é feita por IA a partir de um comando do Lucas (voz ou texto). Nada aqui depende de um humano editar código.

## Princípios
1. **Fonte única das regras:** `regras-do-plano.md`. Mudou regra → muda lá primeiro, depois em todos os arquivos da lista abaixo.
2. **Tudo regenerável:** os PDFs, o convite 3D e a trilha têm gerador em `ferramentas/`. Nunca editar o resultado à mão quando existe gerador.
3. **Sem saúde prometida, sem depoimento inventado, sem garantia de ganho.**
4. **Verificar publicado.** (LK-1 encerrado em 04/12: não há mais diário.)

## Mapa
| Caminho | O que é | Como muda |
|---|---|---|
| `apresentacao/index.html` | Institucional 3D (sem narração, termina em convite). | Editar o texto; números conforme `regras-do-plano.md`. Fotos em `apresentacao/p/`. Vídeos de abertura gerados no Higgsfield (originais 4K no backup privado). |
| `convite/index.html` | Convite do distribuidor em Stories, narrado pela **Inês** (voz oficial, nunca trocar). **v2 (01/12): duas portas.** Porta 1 `fam` (consumir com desconto, Starter): cenas s2 → s3 → s9 (até 40%, leve 5 pague 3) → s6 (R$ 400 por R$ 280) → s4 depoimento (só se o distribuidor tem vídeo) → s8. Porta 2 `renda`: s2 → s10 (dois jeitos de ganhar) → s11 (não começa do zero) → s12 (escada de ganhos, exemplo Diretor Pró R$ 750 / 1.800 / 4.237 e Empreendedor R$ 3.600) → s13 (Empreendedor e Diretor Pró) → s4 → s8. Cenas por porta em `PF` e `PR`; textos falados no objeto `T` (n1, f1–f6, r1–r7, dep). `#g=fam` abre direto no consumidor (usado pela loja); `#g=neg` vira `renda`. Config do distribuidor em `#c=<base64url {n,l,w,f,v}>`. | Mudou texto de `T` → regenerar o `a/<chave>.mp3` com a Inês (Higgsfield `elevenlabs_v4_turbo`, preset 023ebf5e-1970-40d8-825c-a5ef6a1dd4ff, parâmetro `dialogue`), escrevendo números por extenso e palavras do jeito que se fala (péle, caza). Ouvir antes de publicar. |
| `convite/3d/index.html` | Convite 3D narrado (gerado). **v3 (05/12):** da institucional ficam só a capa (vídeo) e o encerramento (floresta); o meio são cenas próprias (`ferramentas/convite3d/n3d_secoes.html`), uma por fala da Inês, com o conteúdo do convite em Stories: porta `fam` = abertura (prateleira com produtos reais) → marca (carrossel 3D) → até 40% OFF / leve 5 pague 3 → R$ 400 por R$ 280 → depoimento → floresta; porta `renda` = abertura (celular com aviso de bônus, desenho) → dois jeitos → não começa do zero (celular com a loja) → escada R$ 750 / 1.800 / 4.237 → planos → depoimento → floresta. Sem legenda por cima; a página desliza suave até cada cena (`vaiPara`) e os elementos aparecem no ritmo da fala (`data-at`). Sem foto gerada por IA (Lucas, 05/12). Escolha da porta: só vale toque depois que as opções aparecem; vai para `registrar` e PostHog (`convite_escolha`). | Não editar à mão: mudar `ferramentas/convite3d/n3d_secoes.html`, `n3d.css` ou `n3d.js` e rodar `python3 ferramentas/convite3d/gerar.py`. |
| `plano/` | Plano de Negócios (página + PDFs computador e celular + imagens). | `python3 ferramentas/plano/build.py` e depois `python3 ferramentas/plano/render.py` (Playwright). Produtos e preços do plano ficam na lista `PRD` do `build.py`. |
| `portal/` | Só um redirecionamento: o Portal do Distribuidor mudou para **kaiabishop.com.br/portal** (repo da loja). | Não mexer aqui. |
| `ferramentas/audio/compose.py` | Gera a trilha original (`trilha.wav`), sem direitos de terceiros. | Rodar e converter para mp3. |
| `regras-do-plano.md` | Fonte única dos números do plano. | Primeiro lugar a mudar. |

## Receitas
- **Mudar regra do plano** (ex.: desconto, ativação, bônus): atualizar `regras-do-plano.md` → `grep -rn "<valor antigo>" apresentacao convite ferramentas/plano ../LandindPageKaiabiClienteFinal/portal` → trocar todos → regenerar convite 3D e PDFs → regenerar áudio das cenas cujo texto mudou → push → conferir as 4 páginas.
- **Virada de ano:** `grep -rn "2026"` (títulos "2026", rodapés) → trocar → regenerar PDFs → push.
- **Trocar foto de produto:** substituir `apresentacao/p/p-<id>.webp` com o mesmo nome; regenerar convite 3D e PDFs se o produto aparece neles.
- **Nova versão da institucional:** editar `apresentacao/index.html` e sempre rodar `ferramentas/convite3d/gerar.py` depois (o 3D é derivado dela).
- **Publicar:** push em main → GitHub Pages atualiza em 1–2 minutos.

## Nunca
- Guardar segredo aqui (repositório público). Fontes brutas pesadas (PowerPoint original, vídeos 4K, narração bruta) ficam no repositório privado `brain-backup`, pasta `kaiabi/fontes/`.
