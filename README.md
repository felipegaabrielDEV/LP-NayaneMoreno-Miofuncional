# LP-NayaneMoreno-Miofuncional

Site de Tratamento Miofuncional da Dra. Nayane Moreno (Cirurgiã-Dentista, CRO-SE 2301, Aracaju/SE).

> **Estado: em organização (03/12/2026).** Ainda não há código do site. Este repositório contém o `CLAUDE.md`, as skills e os subagentes do projeto e a lista de pendências. Projeto independente do site de Ortodontia (`felipegaabrielDEV/LP2-NayaneMoreno`).

## Sobre o projeto

Landing page para quem procura o Tratamento Miofuncional, com conversa qualificada no WhatsApp que vira agendamento de avaliação. Escopo, público e textos serão definidos no briefing, a partir das respostas da Dra. Nayane para este tema.

## Tecnologias

HTML, CSS e JavaScript puros, sem framework nem build, publicados pelo GitHub Pages. Padrão técnico em `.claude/skills/construir-site/padrao-tecnico.md`.

## Estrutura atual

```
├── CLAUDE.md                     # Regras e contexto do projeto
├── README.md                     # Este arquivo (pendências sempre atualizadas)
├── docs/
│   └── heranca-ortodontia.md     # O que vem do site de Ortodontia e o que não vem
└── .claude/
    ├── skills/                   # briefing · referencias · construir-site · previa
    └── agents/                   # pesquisador · revisor
```

## Como rodar localmente

Quando houver páginas: `python3 -m http.server 8000` e abrir `http://localhost:8000/`.

## Pendências de conteúdo

Decisões e organização (Felipe):
- [ ] Criar a pasta **Miofuncional** no Drive e duplicar os documentos da Ortodontia
- [ ] Definir o domínio do site
- [ ] Decidir se o site pode citar a Ortodontia (e o contrário)
- [ ] Decidir se a identidade visual segue igual ou ganha uma variação
- [ ] Confirmar se o WhatsApp é o mesmo do site de Ortodontia
- [ ] Criar os cinco links da Tintim deste projeto e o contêiner do GTM
- [ ] Definir como o perfil do Google e a bio do Instagram vão apontar para os dois sites

Da Dra. Nayane:
- [ ] Responder de novo as perguntas específicas do Miofuncional (Profissional, Persona, Mercado e Concorrentes)
- [ ] Confirmar o nome do tratamento que pode ser anunciado e o registro no CRO-SE (ver regra 2 do `CLAUDE.md`)
- [ ] Enviar diploma, certificados e o credenciamento Myobrace
- [ ] Autorizar, ou não, a menção à equipe (fono, fisioterapia respiratória, otorrino)
- [ ] Enviar fotos e imagens do atendimento, com autorização escrita (e do responsável, para menores)
- [ ] Enviar uma logo sem "Ortodontia" no nome

Da agência:
- [ ] Conferir a norma do CFO e do CRO-SE por escrito (nome do tratamento, fronteira com a Fonoaudiologia, imagens e depoimentos)
- [ ] Briefing e referências
- [ ] Política de privacidade própria deste site, com revisão jurídica

## Autor

Agência de marketing da Dra. Nayane Moreno.
