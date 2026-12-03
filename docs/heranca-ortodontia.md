# O que este projeto herda do site de Ortodontia

Origem: `felipegaabrielDEV/LP2-NayaneMoreno`, branch `main`, commit **`b3ae086`** (03/12/2026). Para ler os arquivos, anexe esse repositório à sessão (`add_repo`) e abra o commit citado, não a ponta da `main`, que pode ter mudado.

Princípio: **copia-se a engenharia e a identidade visual; refaz-se o conteúdo.** Se uma correção for feita em um dos dois sites, registre aqui e avalie levá-la ao outro à mão (não há código compartilhado).

> **Decisão do Felipe (03/12/2026):** o site da Miofuncional usa o de Ortodontia como base, com a mesma identidade visual, paleta, tipografia, componentes e linguagem visual, adaptando a estrutura e as seções à Miofuncional. Por isso `index.html` e `styles.css` foram copiados e adaptados (antes, a orientação era não copiá-los).

## Arquivos de código

Situação em 03/12/2026, ramo `estrutura-visual`:

| Arquivo de origem | Situação | O que foi trocado ou ainda falta |
|---|---|---|
| `index.html` | Copiado e reescrito | Mesma estrutura de `<head>`, menu, rodapé, formulário e aviso de cookies. Seções novas: sinais, mitos, etapas e equipe. Saíram aparelhos, evolução, convênios, avaliações do Google, antes e depois e depoimento. |
| `styles.css` | Copiado e adaptado | Mesmos tokens (cores, Montserrat, raios, sombras). O fio com bráquete virou onda (`.hero-onda`, `#onda-local`). Blocos novos no fim do arquivo ("Blocos da Miofuncional"). |
| `consent.js` | Copiado | Só Estatística e Marketing (sem a categoria de conteúdo externo, porque não há Elfsight). |
| `eventos.js` | Copiado | Seções observadas trocadas. Nenhum dado pessoal ou de saúde no `dataLayer` (regra 4 do `CLAUDE.md`). |
| `rastreio.js` | Copiado, links vazios | Os **cinco links da Tintim** estão vazios até o Felipe criar os deste projeto: enquanto isso, o botão abre o `wa.me` do consultório com a mesma mensagem. Mantida a regra de que `utm_term` não vai ao `dataLayer`. |
| `lead-form.js` | Copiado e adaptado | Pergunta a faixa de idade, o nome e o WhatsApp (sem convênio). Mantida a ordem "nome e telefone no fim da mensagem" e a limpeza do nome. |
| `script.js` | Copiado e adaptado | Menu, FAQ, carrossel e botões. Mensagens do WhatsApp por seção reescritas; sem as abas de evolução e sem o Elfsight. |
| `404.html` | Copiado e adaptado | Nome em texto no lugar da logo; link para os sinais. |
| `politica-de-privacidade.html` | Reescrita a partir da de lá | Formulário, cookies e compartilhamento deste site; sem Elfsight; Tintim só entra quando os links existirem. Precisa de revisão jurídica. |
| `ferramentas/testar-tintim.js` | Ainda não copiado | Copiar e ajustar quando os links da Tintim existirem. É o que prova que a origem não se perde. |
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
- Endereço, horário, WhatsApp: **só se confirmados para este projeto.** (Na página estão os mesmos, com a confirmação do WhatsApp marcada como pendente.)
- Logo: **só uma versão sem "Ortodontia" no nome.** Até ela chegar, o site usa o nome em texto (`.nome-marca`) e um favicon provisório.
- Fotos de pacientes ou de crianças do site de Ortodontia: **não entram** sem confirmar que servem para este site e que há autorização.

## Decisões já tomadas no projeto de Ortodontia que afetam este

- Linguagem: "protocolo", não "método"; sem superlativo, promessa, preço ou prazo.
- Opção A de privacidade: nome, telefone e respostas seguem na mensagem do WhatsApp pelo link da Tintim, e a política diz isso. Rever se este site fará o mesmo.
- Prévia sempre com `noindex`; nada vai ao ar como definitivo sem a prévia aprovada.
