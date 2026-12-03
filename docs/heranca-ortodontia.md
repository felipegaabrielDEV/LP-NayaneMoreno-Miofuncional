# O que este projeto herda do site de Ortodontia

Origem: `felipegaabrielDEV/LP2-NayaneMoreno`, branch `main`, commit **`b3ae086`** (03/12/2026). Para ler os arquivos, anexe esse repositório à sessão (`add_repo`) e abra o commit citado, não a ponta da `main`, que pode ter mudado.

Princípio: **copia-se a engenharia; refaz-se o conteúdo.** Se uma correção for feita em um dos dois sites, registre aqui e avalie levá-la ao outro à mão (não há código compartilhado).

## Arquivos de código

| Arquivo de origem | Copiar? | O que trocar ou conferir |
|---|---|---|
| `consent.js` | Sim, quase igual | Texto do aviso fica no HTML. Conferir as categorias (estatística, marketing, conteúdo externo) e se este site usa o widget de avaliações. |
| `eventos.js` | Sim | Nenhum dado pessoal no `dataLayer` (regra 4 do `CLAUDE.md`). Revisar os nomes dos eventos com o Felipe. |
| `rastreio.js` | Sim, depois de adaptar | Trocar os **cinco links da Tintim** pelos deste projeto (do Felipe). Rever as regras de origem e o `ENVIAR_RESPOSTAS`. Manter a regra de que `utm_term` não vai ao `dataLayer`. |
| `lead-form.js` | Sim, depois de adaptar | Campos, perguntas e a mensagem do WhatsApp são do Miofuncional (a de lá fala em aparelho e convênio). Manter a ordem "nome e telefone no fim da mensagem" e a limpeza do nome. |
| `script.js` | Só as partes genéricas | Menu, FAQ, carrossel e botões. Não copiar os textos nem os links. |
| `404.html` | Sim | Trocar marca e textos. |
| `politica-de-privacidade.html` | **Não copiar às cegas.** Usar como roteiro | Escrever para este site e este fluxo de dados; passar por revisão jurídica. Ver a lista de pontos para o jurídico nos comentários do arquivo de origem. |
| `ferramentas/testar-tintim.js` | Sim, depois de adaptar | Testa os cinco canais, a mensagem, caracteres especiais e privacidade. Ajustar links, textos e botões. É o que prova que a origem não se perde. |
| `index.html`, `styles.css` | **Não** | Conteúdo e visual são deste projeto. Aproveitar só a estrutura de `<head>` descrita em `padrao-tecnico.md`. |
| `links/index.html` | **Não aqui** | A página de links da bio fica no site de Ortodontia. Quando este site existir, ganha um cartão lá. |
| `CNAME`, `sitemap.xml`, `robots.txt` | Refazer | Domínio e URLs deste projeto. |

## Lições do rastreio com a Tintim (valem para este site)

Comprovadas no site de Ortodontia em 03/12/2026, com o serviço real:

- O link `tintim.link/whatsapp/<conta>/<link>` responde 302 para o WhatsApp e **respeita o parâmetro `?text=`** (acentos, quebras de linha, `& # % +` ok).
- A Tintim insere um código de rastreio invisível por volta do **meio** do texto. Por isso nome e telefone ficam no fim da mensagem.
- UTMs e identificadores de clique ficam com a Tintim e não seguem ao WhatsApp.
- No painel dela, bio, perfil do Google e origem não identificada caem juntos em "Outras origens" e só se distinguem pelo **nome do link**; Meta Ads e Google Ads a Tintim separa pelo clique. Por isso são cinco links com nomes claros.
- O pixel da Tintim não foi instalado: grava cookies sem consultar o aviso de cookies e só enxerga links que já existiam ao carregar. O envio por JavaScript do formulário não passa por ele.
- Botão nativo de WhatsApp do perfil do Google e botão de contato do Instagram não são rastreáveis por link.

## Conteúdo que NÃO se reaproveita

- Textos, títulos e perguntas frequentes da Ortodontia (aparelho metálico, porcelana, convênios, idade mínima).
- Antes e depois, depoimento em vídeo e fotos de pacientes ou de situações clínicas.
- Convênios e logos de operadoras.
- Links da Tintim, tags e contêiner do GTM, ID do Google Ads, pixel e token da Meta.
- A política de privacidade como texto pronto.

## Conteúdo que PODE ser reaproveitado, com conferência

- Nome, CRO-SE 2301, 15 anos de profissão, graduação (2011).
- Fotos profissionais da Dra., fotos do consultório, manual de identidade visual.
- Endereço, horário, WhatsApp: **só se confirmados para este projeto.**
- Logo: **só uma versão sem "Ortodontia" no nome.**

## Decisões já tomadas no projeto de Ortodontia que afetam este

- Linguagem: "protocolo", não "método"; sem superlativo, promessa, preço ou prazo.
- Opção A de privacidade: nome, telefone e respostas seguem na mensagem do WhatsApp pelo link da Tintim, e a política diz isso. Rever se este site fará o mesmo.
- Prévia sempre com `noindex`; nada vai ao ar como definitivo sem a prévia aprovada.
