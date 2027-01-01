# LP-NayaneMoreno-Miofuncional

Site de Tratamento Miofuncional da Dra. Nayane Moreno (Cirurgiã-Dentista, CRO-SE 2301, Aracaju/SE).

> **Estado: prévia 1 (03/12/2026), publicada com `noindex` em https://felipegaabrieldev.github.io/LP-NayaneMoreno-Miofuncional/.** Construída sobre o site de Ortodontia (`felipegaabrielDEV/LP2-NayaneMoreno`, commit `b3ae086`), com a mesma identidade visual e os mesmos componentes, adaptados à Miofuncional. Textos em azul na página são da prévia e precisam da validação da Dra. Nayane; marcas amarelas são informação que falta.

## Sobre o projeto

Landing page para famílias que percebem sinais na criança (dorme de boca aberta, ronca, range os dentes, sono agitado, troca de dentes atrasada, postura) e procuram uma avaliação. Conversão: conversa qualificada no WhatsApp que vira agendamento de avaliação.

Projeto independente do site de Ortodontia: o código foi copiado, não é compartilhado. O que veio de lá e o que mudou está em [`docs/heranca-ortodontia.md`](docs/heranca-ortodontia.md).

## Tecnologias

HTML, CSS e JavaScript puros, sem framework nem build, publicados pelo GitHub Pages. Padrão técnico em `.claude/skills/construir-site/padrao-tecnico.md`.

## Estrutura

```
├── index.html                    # Página principal (seções abaixo)
├── 404.html                      # Página de endereço inexistente
├── politica-de-privacidade.html  # Rascunho, para revisão jurídica
├── _config.yml                   # Tira CLAUDE.md, README.md e docs/ do site publicado
├── styles.css                    # Visual da Ortodontia + "Blocos da Miofuncional" no fim do arquivo
├── script.js                     # Menu, FAQ, carrossel, links do WhatsApp e botão "ocultar pendências"
├── consent.js                    # Aviso de cookies (Estatística e Marketing; tudo negado por padrão)
├── eventos.js                    # Eventos para o dataLayer (sem dado pessoal nem de saúde)
├── rastreio.js                   # Origem da visita e link do WhatsApp (links da Tintim ainda vazios)
├── lead-form.js                  # Formulário curto antes do WhatsApp (idade, nome e WhatsApp)
├── assets/
│   ├── marca/                    # Favicon e ícone da logo (os mesmos da Ortodontia)
│   ├── profissional/             # Fotos da Dra. Nayane
│   └── consultorio/              # Fotos do consultório
├── docs/
│   └── heranca-ortodontia.md     # O que vem do site de Ortodontia e o que não vem
├── CLAUDE.md                     # Regras e contexto do projeto
└── .claude/                      # Skills e subagentes do projeto
```

**Seções da página, em ordem:** topo (pergunta para a família) · faixa de atalhos · Sinais para observar · Mitos comuns · Como é a avaliação · O tratamento em três etapas · Trabalho em conjunto (fono, fisioterapia respiratória, otorrino) · Sobre a Dra. · Consultório · Localização · Perguntas frequentes · Chamada final · Rodapé.

**O que mudou em relação à Ortodontia:** o fio e o bráquete viraram uma onda (respiração); o ícone do dente com fio (o mesmo da Ortodontia) fica ao lado do nome em texto, a pedido do Felipe; saíram convênios, antes e depois e depoimento; entraram sinais, mitos, etapas e equipe; o formulário pergunta a faixa de idade no lugar de "quem vai usar o aparelho" e convênio.

## Como rodar localmente

```bash
python3 -m http.server 8000
```

Abrir `http://localhost:8000/`. O botão **ocultar pendências** (canto de baixo, à esquerda) esconde as marcas amarelas e azuis para ver a página limpa.

## Pendências de conteúdo

Da Dra. Nayane:
- [ ] Confirmar o nome do tratamento que pode ser anunciado ("Tratamento Miofuncional" é título de trabalho)
- [ ] Dúvidas 1 e 2 (textos da Dra., 01/01/2027): a idade ficou "desde os 5 anos". Na 2, o texto dela dizia "corrige disfunções" e foi publicado como "atua em disfunções", para não prometer resultado: ela confirmar, e conferir a norma (ronco e bruxismo)
- [ ] Validar o título do topo, a lista de sinais e os textos (vieram das respostas dela no questionário de Ortodontia)
- [ ] Validar as respostas dos três mitos
- [ ] Validar os testes da avaliação e dizer o nome do aplicativo de exercícios (e se pode ser citado)
- [ ] Duração da primeira consulta e se ela inclui exames
- [ ] Validar as três etapas, o aparelho removível e a citação do credenciamento Myobrace
- [ ] Confirmar se a frase "Eu avalio e somente indico tratamento em casos que realmente o paciente necessite" vale para este site
- [ ] Enviar os certificados dos cursos (2019 e 2023) e o credenciamento Myobrace; confirmar o "2019" ao lado da foto
- [ ] Registro no CRO-SE: a palavra "especialista" só entra depois de conferido
- [ ] Apresentação nas palavras dela: por que se dedica à Miofuncional e como é o atendimento às crianças
- [ ] Como descrever cada parceria (fono, fisioterapia respiratória, otorrino) e se os nomes dos profissionais podem aparecer
- [ ] Duração média do tratamento, em palavras dela e sem prometer prazo
- [x] Convênios: a Dra. informou em 22/12/2026 que o atendimento miofuncional é só particular. O cartão "Particular ou convênio" do topo saiu, o FAQ responde que é particular e as logos foram apagadas
- [ ] Autorização das operadoras para o uso das marcas no topo (SulAmérica, Amil, Petrobras e Porto Seguro)
- [ ] Fotos do espaço de brincar (escalada, basquete, futebol e lousa), sem crianças ou com autorização escrita
- [ ] Imagens do tratamento, só com autorização escrita do responsável
- [ ] Validar as fotos ilustrativas dos sinais e das três etapas do tratamento (geradas por IA no ChatGPT e no Gemini, uma criança diferente em cada foto)
- [ ] Logo própria da Miofuncional, se quiserem: hoje usa o ícone e o favicon da Ortodontia (dente com fio de aparelho), a pedido do Felipe, ao lado do nome em texto
- [ ] Confirmar o CNPJ na política de privacidade (é o mesmo da Ortodontia)
- [ ] Confirmar endereço e horário para este site (hoje: os mesmos do site de Ortodontia)
- [ ] Confirmar a autorização do fabricante para usar a marca Myobrace no site
- [ ] Perguntas do formulário a partir do roteiro da Miofuncional (hoje: faixa de idade, nome e WhatsApp)

Do Felipe:
- [ ] Aprovar esta versão antes de qualquer publicação
- [ ] Confirmar se este site usa o mesmo WhatsApp do consultório (hoje: (79) 99945-2813)
- [ ] Definir o domínio (og:url, og:image, CNAME). O cartão de compartilhamento 1200 × 630 px já existe (`assets/compartilhar/compartilhar-20261211.jpg`) e usa o endereço do GitHub Pages
- [ ] Criar o contêiner do Google Tag Manager (ou decidir usar o da Ortodontia)
- [ ] Criar os cinco links da Tintim deste projeto (Bio, Perfil do Google, Meta Ads, Google Ads e origem não identificada). Nunca usar os da Ortodontia
- [ ] Decidir se o site pode citar a Ortodontia (e o contrário). Já existe um vínculo: o botão "Voltar ao site" da 404 leva à página de links da Ortodontia, a pedido do Felipe em 14/12/2026
- [ ] Decidir se a mensagem do WhatsApp leva as respostas do formulário pelo link da Tintim, como na Ortodontia (`ENVIAR_RESPOSTAS` em `rastreio.js`)
- [ ] Nomes de campanha e de anúncio **sem sintoma** (ex.: nada de "ronco-infantil"): `utm_campaign` e `utm_content` vão para o `dataLayer` no envio do formulário
- [ ] Ao montar o GTM, não criar públicos de remarketing: o site nega a personalização de anúncios (site de saúde de crianças)
- [ ] Definir como o perfil do Google e a bio do Instagram vão apontar para os dois sites

Da agência:
- [ ] Conferir a norma do CFO e do CRO-SE sobre imagens de crianças geradas por IA em publicidade e se o aviso "Imagens ilustrativas" precisa voltar (retirado do bloco dos sinais a pedido do Felipe em 11/12/2026; o estilo `.nota-ilustrativa` continua no CSS)
- [ ] **Decisão do Felipe (20/12/2026):** as avaliações do Google aparecem para todos, sem depender do aviso de cookies. O Elfsight e o Google recebem dados técnicos da visita (IP, navegador) mesmo de quem recusou os cookies. A política de privacidade já avisa disso. Conferir com a norma e, se preciso, com o jurídico antes do lançamento; para voltar a pedir permissão, ver o histórico do git (commit "Publica o bloco de avaliações do Google")
- [ ] Confirmar com a Dra. Nayane se as avaliações do Google do consultório podem aparecer neste site (o bloco entrou a pedido do Felipe, com o mesmo widget da Ortodontia; as avaliações podem citar outros tratamentos). Se ela não liberar, apagar a seção `#avaliacoes`, a categoria "Avaliações do Google" do aviso de cookies e o bloco no fim do `script.js`
- [ ] Textos aplicados a pedido da Dra. em 22/12/2026, a conferir com a norma: "é possível diagnosticar a causa do ronco" (diagnóstico de ronco é ato médico, e o card que mandava ao otorrino saiu a pedido dela) e "para evitar cirurgias ou tratamentos mais complexos" (pode ser lido como promessa de resultado)
- [ ] Exercícios na prática (3 vídeos e 1 foto, em `assets/exercicios/`): publicado a pedido do Felipe em 29/12/2026, com autorizações escritas confirmadas por ele. Consultar o CRO-SE sobre a Resolução CFO-196/2019 (art. 1º, § 1º, e art. 3º) antes do lançamento, e a Dra. validar as legendas. Para retirar: apagar o bloco `.exercicios` do index.html e a pasta
- [ ] Confirmar o texto "exercícios desenvolvidos pela fonoaudióloga" e "acompanhamento diário" (texto da Dra., 28/12/2026)
- [ ] Trabalho em conjunto (textos e nomes enviados pela Dra. em 28/12/2026): confirmar a palavra que faltou na frase da fonoaudiologia ("alterações nas funções da [?] e da deglutição"); confirmar que os três profissionais autorizam nome e Instagram no site; conferir a norma sobre "para evitar inflamações e infecções" (pode ser lido como promessa)
- [ ] Resposta do ronco nas Dúvidas frequentes (texto da Dra., 28/12/2026): "realiza o diagnóstico, identifica a origem do ronco e indica o tratamento", conferir a norma, porque diagnóstico de ronco costuma ser ato médico. O aviso de que o consultório não faz esse diagnóstico saiu do site a pedido dela
- [ ] Conferir a norma do CFO e do CRO-SE por escrito (nome do tratamento, fronteira com a Fonoaudiologia e com a Fisioterapia, imagens e depoimentos)
- [ ] Quando o domínio entrar: trocar a `<base>` da `404.html` para `/`, criar `CNAME`, `robots.txt` e `sitemap.xml` e pôr o `canonical`
- [ ] Atualizar o estado no `CLAUDE.md` e, no `padrao-tecnico.md`, os eventos usados (`click_whatsapp`, sem telefone com hash, como na Ortodontia)
- [ ] Revisão jurídica da política de privacidade (dados de crianças e adolescentes, Tintim se entrar)
- [ ] Adaptar `ferramentas/testar-tintim.js` quando os links da Tintim existirem

## Autor

Agência de marketing da Dra. Nayane Moreno.
