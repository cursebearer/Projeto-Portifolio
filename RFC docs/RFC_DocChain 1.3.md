# RFC: DocChain — Plataforma de Registro Documental com Prova de Integridade em Blockchain

**Engenharia de Software — Católica SC**

---

# Identificação

- **Título do Projeto:** DocChain — Plataforma de Registro Documental com Prova de Integridade em Blockchain
- **Linha de Projeto (Direction):** Web Apps
- **Autor:** *Rafael Pavesi dos Passos*
- **Data da Proposta:** 12/04/2026
- **Versão:** 1.3 (alinhamento da RFC ao sistema entregue — ver Histórico de Versões abaixo)
- **Aplicação em produção:** <https://docchain.tech>
- **Repositório:** <https://github.com/cursebearer/Projeto-Portifolio> · **Wiki:** <https://github.com/cursebearer/Projeto-Portifolio/wiki>

**Histórico de Versões**

| Versão | Data | Alterações |
|---|---|---|
| 1.0 | 12/04/2026 | Proposta inicial |
| 1.1 | 05/2026 | Posicionamento como produto SaaS em testnet; entidades `AuditLog` e `VerificationAttempt` |
| 1.2 | 05/2026 | Revisão pós-feedback do orientador: auth via cookie httpOnly, RFs de exclusão e validação de hash, diagrama de Estrutura de Navegação (versão aprovada) |
| 1.3 | 11/2026 (revisada em 12/2026) | Alinhamento ao sistema entregue: compartilhamento por e-mail com comprovante PDF e versionamento de documentos (escopo incorporado a partir do feedback da validação extensionista), chaves de API para integração, sessão deslizante, endpoints LGPD implementados, requisitos de qualidade e DevOps do PAC VIII (CI/CD, SonarCloud, monitoramento, hospedagem pública), stack e marcos atualizados |

---

# 1. Visão do Produto e Impacto (O Problema)

> Este projeto resolve um problema real ou e apenas um exercício técnico?

O DocChain resolve um problema real e crescente: a necessidade de garantir autenticidade, integridade e rastreabilidade de documentos digitais em um mundo onde fraudes documentais, adulteração de arquivos e falta de mecanismos de auditoria são riscos concretos para empresas, instituições acadêmicas e órgãos públicos.

---

## 1.1 Contexto e Problema

A gestão de documentos digitais é um dos pilares de qualquer organização moderna. Contratos, certificados, laudos, diplomas, notas fiscais e relatórios circulam diariamente em formato digital, porém sem garantias reais de que não foram adulterados após sua emissão.

**Quem sofre com esse problema:**
- Empresas que precisam comprovar a autenticidade de contratos e documentos regulatórios
- Instituições acadêmicas que emitem diplomas e certificados suscetíveis a falsificação
- Departamentos jurídicos que dependem da integridade de provas documentais
- Profissionais autônomos que enviam propostas, relatórios e laudos a clientes

**Contexto em que o problema ocorre:**
- Troca de documentos entre partes que não se conhecem ou não confiam mutuamente
- Auditorias internas ou externas que precisam verificar se um documento é original
- Disputas contratuais onde a autenticidade de um documento é questionada

**Como o problema é resolvido hoje:**
- Assinatura digital com certificado ICP-Brasil (custosa e burocrática)
- Cartórios de registro de documentos (presencial, lento, caro)
- Envio por email com "fé de recebimento" (sem garantia técnica de integridade)
- Hash manual compartilhado por canais separados (processo frágil e não padronizado)

**Limitações das soluções atuais:**
- Custo elevado de certificados digitais e serviços cartoriais
- Dependência de intermediários centralizados (cartórios, certificadoras)
- Ausência de verificação pública e transparente — apenas quem possui o certificado pode validar
- Nenhuma das soluções tradicionais combina criptografia + armazenamento seguro + registro imutável em um único fluxo

---

## 1.2 Origem da Demanda e Evidências

**Posicionamento do Produto:**
- O DocChain é um produto **SaaS open-source** de registro documental com blockchain, construído com a mesma arquitetura, qualidade e padrões de uma plataforma comercial real (autenticação, criptografia em repouso, API REST documentada, frontend responsivo, integração on-chain, infra containerizada)
- A opção por permanecer na **rede de teste Sepolia** é estratégica, não acadêmica: mantém o produto **gratuito**, **auditável** publicamente pela comunidade e coerente com a filosofia open-source — qualquer pessoa pode clonar o repositório, rodar localmente e contribuir
- O projeto é também entregue como **Projeto Portfólio (TCC)** da Católica SC, demonstrando competência técnica em desenvolvimento full-stack, segurança da informação e tecnologia blockchain
- A escolha do tema foi motivada pela crescente adoção de blockchain para verificação de credenciais por governos e universidades, e pelo cenário alarmante de fraudes documentais no Brasil e no mundo

**Evidência de Interesse — Adoção Institucional de Blockchain para Documentos:**

A demanda por verificação de documentos via blockchain já é reconhecida por governos e instituições:

- **Ministério da Educação (Brasil)** — lancou o programa de Diploma Digital com blockchain para toda a rede de ensino público federal, com previsão de beneficiar mais de 1,3 milhão de estudantes matriculados em cursos de graduação (fonte: Cointelegraph Brasil)
- **UFPB (Universidade Federal da Paraíba)** — pioneira no Brasil em utilizar blockchain para registro de diplomas, criando uma rede de integridade com multiplas camadas de validação para processos de emissão e anulação de diplomas (fonte: Livecoins)
- **Universidade de Nicosia (Chipre)** — em 2014, tornou-se a primeira instituição no mundo a registrar certificados de conclusão de curso em blockchain (fonte: Bloomberg Linea)
- **MIT (EUA)** — implementou o programa Digital Diplomas, permitindo que graduados recebam diplomas verificáveis em blockchain
- **Mercado global** — o mercado de verificação de documentos cresceu de USD 4,24 bilhões em 2024 para USD 5,05 bilhões em 2025 (CAGR de 19,3%), com projeção de atingir USD 9,94 bilhões até 2029 (fonte: Research and Markets)
- **Regulamentações** como a LGPD e o Marco Civil da Internet exigem cada vez mais rastreabilidade e integridade de dados, criando demanda por ferramentas que comprovem a não adulteração de documentos

**Cenário de Fraude Documental — Por que isso importa:**

A fraude documental é um problema estrutural e bilionário que reforça a urgência de mecanismos de verificação de integridade:

*No Brasil:*
- A sonegação fiscal atinge cerca de **R$ 600 bilhões por ano** (fonte: Sindifisco Nacional)
- A Receita Federal desarticulou um esquema de fraude fiscal de **R$ 26 bilhões** envolvendo o grupo Refit em São Paulo (fonte: Agência Brasil)
- No Ceará, a Sefaz identificou 68 empresas de fachada que emitiram **R$ 1,4 bilhão em notas fiscais falsas** (fonte: GC Mais)
- No Paraná, foram identificadas **844 "empresas noteiras"** desde 2017, que emitiram notas de operações fictícias totalizando **R$ 4,8 bilhões** (fonte: Diário dos Campos)
- A Polícia Civil investigou um esquema que movimentou mais de **R$ 7,6 bilhões em notas fiscais frias** utilizando empresas fictícias (fonte: Metrópoles)

Esses números evidenciam a necessidade urgente de ferramentas que garantam a integridade e autenticidade de documentos de forma transparente e verificável — exatamente o problema que o DocChain se propõe a resolver.

**Pesquisa com Usuários e Dados de Mercado:**

Conversas informais com profissionais de TI, jurídico e contabilidade de pequenas e médias empresas, combinadas com dados públicos de pesquisas, revelaram um cenário preocupante:

- **Maturidade digital baixa** — Segundo pesquisa da FGV, 66% das micro e pequenas empresas brasileiras estão nos níveis 1 e 2 de maturidade digital (18% no nível "analógico" e 48% no nível "emergente"). Isso significa que a maioria sequer possui processos digitais estruturados para gestão de documentos
- **Integração de sistemas precaria** — Apenas 41% das empresas brasileiras possuem integração entre gestão documental e outros sistemas. Empresas integradas reportam 47% mais eficiência operacional, evidenciando o custo de não adotar ferramentas adequadas
- **Compliance desconhecido** — Dados do Sebrae indicam que apenas 29% das PMEs sabem que programas de integridade podem atenuar penas em processos de corrupção, mostrando baixo conhecimento sobre a importância da rastreabilidade documental
- **Barreiras financeiras e de conhecimento** — 25% das PMEs apontam a falta de conhecimento sobre como conduzir a transformação digital como principal obstáculo. Empresas menores enfrentam dificuldade para adquirir e integrar novas tecnologias por limitação de recursos financeiros e humanos
- **Dependência de certificação cara** — A única ferramenta amplamente reconhecida para verificação de integridade documental no Brasil é o certificado ICP-Brasil, que exige custos anuais de R$ 150-500 por certificado — inviável para a maioria das PMEs

*Principais dores identificadas nas conversas:*
- Ausência de mecanismo automatizado de verificação de integridade de documentos
- Custo proibitivo de certificação digital para empresas de pequeno porte
- Falta de histórico ou trilha de auditoria sobre documentos enviados e recebidos
- Dependência total de terceiros centralizados (cartórios, certificadoras) para comprovar autenticidade
- Receio de disputas contratuais sem poder provar que um documento não foi adulterado após o envio

---

## 1.3 Análise de Soluções Existentes (Benchmark)

| Solução | Link | Público-Alvo | Funcionalidades Principais | Limitações |
|---|---|---|---|---|
| **Blockcerts** | blockcerts.org | Universidades e emissores de credenciais | Emissão e verificação de certificados em blockchain (Bitcoin/Ethereum) | Focado exclusivamente em credenciais acadêmicas; não suporta documentos genéricos; sem criptografia de conteúdo |
| **OriginalMy** | originalmy.com | Empresas e pessoas físicas (Brasil) | Registro de autenticidade de documentos em blockchain; assinatura digital | Serviço pago com planos mensais; código fechado; dependência total do provedor |
| **OpenTimestamps** | opentimestamps.org | Desenvolvedores e entusiastas | Carimbo de tempo em blockchain Bitcoin (prova de existência) | Apenas timestamp — não armazena, não criptografa, não oferece interface amigável |
| **Certisign** | certisign.com.br | Empresas com obrigatoriedade de certificado ICP-Brasil | Assinatura digital com validade jurídica, certificados A1/A3 | Custo elevado (R$ 150-500/ano por certificado); burocrático; sem verificação pública descentralizada |
| **DocuSign** | docusign.com | Empresas globais | Assinatura eletrônica, workflow de documentos, auditoria | Centralizado; caro para PMEs; não usa blockchain; confiança depositada no provedor |

**Comparação:**

| Criterio | Blockcerts | OriginalMy | OpenTimestamps | Certisign | DocuSign | **DocChain** |
|---|---|---|---|---|---|---|
| Registro em blockchain | Sim | Sim | Sim | Não | Não | **Sim** |
| Criptografia do arquivo | Não | Parcial | Não | Não | Não | **Sim (AES-256-GCM)** |
| Verificação pública | Sim | Parcial | Sim | Não | Não | **Sim** |
| Código aberto | Sim | Não | Sim | Não | Não | **Sim** |
| Documentos genéricos | Não | Sim | Sim | Sim | Sim | **Sim** |
| Interface web amigável | Limitada | Sim | Não | Sim | Sim | **Sim** |
| Custo | Gratuito | Pago | Gratuito | Pago | Pago | **Gratuito (testnet)** |

**Diferencial do Projeto:**

O DocChain se diferencia por combinar em uma única plataforma open-source:
1. **Criptografia end-to-end** (AES-256-GCM) — o arquivo e armazenado criptografado, não apenas registrado
2. **Registro on-chain transparente** — qualquer pessoa pode verificar a existência de um documento na blockchain sem depender do provedor
3. **Verificação pública sem autenticação** — terceiros podem verificar a autenticidade de um documento sem precisar de conta na plataforma
4. **Stack moderna e auditável** — código aberto, arquitetura modular, e tecnologias amplamente utilizadas no mercado

Nenhuma das soluções existentes combina criptografia de conteúdo + armazenamento seguro + registro imutável + verificação pública em uma plataforma open-source com interface amigável.

---

## 1.4 Público-Alvo

**Usuários primários:**
- **Profissionais autônomos** (advogados, contadores, consultores) que precisam registrar a autenticidade de documentos enviados a clientes, garantindo prova de integridade em caso de disputa
- **Pequenas e médias empresas** que não possuem orçamento para soluções corporativas de assinatura digital (Certisign, DocuSign), mas precisam de um mecanismo confiável de verificação

**Usuários secundários:**
- **Estudantes e pesquisadores** interessados em entender na prática como blockchain pode ser aplicada a problemas reais de segurança da informação
- **Desenvolvedores** que buscam uma referência open-source de integração NestJS + Solidity + Next.js

**Perfil do usuário:**
- Conhecimento técnico básico a intermediário (sabe usar navegador web, fazer upload de arquivos)
- Não necessita conhecer blockchain — a complexidade técnica e abstraída pela interface
- Acesso via navegador

**Contexto de uso:**
- Escritório ou home office, durante o fluxo de trabalho com documentos
- Upload pontual de documentos importantes (contratos, laudos, certificados)
- Verificação ocasional quando a autenticidade de um documento é questionada

---

## 1.5 Objetivos do Projeto

**Objetivo Geral:**

Desenvolver uma plataforma web funcional que permita o registro, armazenamento seguro e verificação de autenticidade de documentos digitais, utilizando criptografia e blockchain como mecanismos de prova de integridade — demonstrando competência técnica em desenvolvimento full-stack e tecnologias emergentes.

**Objetivos Específicos:**

1. **Implementar um Smart Contract** em Solidity para registro imutável de hashes de documentos na rede Sepolia (testnet Ethereum), garantindo rastreabilidade e auditabilidade on-chain. A permanência na Sepolia é uma **opção estratégica do produto** — mantém o uso gratuito, alinhado com a natureza open-source da plataforma. Migração para mainnet (Ethereum, Polygon ou Arbitrum) fica disponível como evolução opcional caso usos específicos exijam permanência comercial dos registros, mas não é o objetivo desta versão
2. **Construir uma API REST** com NestJS que orquestre o fluxo completo: upload, hash SHA-256, criptografia AES-256-GCM, armazenamento seguro e registro em blockchain
3. **Desenvolver uma interface web** com Next.js que abstraia a complexidade técnica, oferecendo upload intuitivo, dashboard documental e verificação de integridade com feedback visual
4. **Implementar verificação pública** que permita terceiros (sem autenticação) validarem a autenticidade de um documento comparando seu hash com o registro on-chain
5. **Documentar a arquitetura e decisões técnicas** de forma clara e completa, atendendo aos requisitos acadêmicos e servindo como peca de portfolio profissional

---

## 1.6 Métricas de Sucesso (KPIs)

| Métrica | Meta | Como Medir |
|---|---|---|
| **Fluxo completo funcional** | Upload → hash → criptografia → blockchain → dashboard em um único fluxo | Teste end-to-end via interface web |
| **Tempo de registro on-chain** | Confirmação em menos de 30 segundos na Sepolia (testnet escolhida estrategicamente para manter o produto gratuito e open-source) | Medição do tempo entre envio da transação e confirmação do bloco |
| **Verificação de integridade** | 100% de acuracia — arquivo idêntico retorna "autentico", arquivo alterado retorna "falha" | Testes com arquivos originais e modificados (alteração de 1 byte) |
| **Cobertura de testes do Smart Contract** | 100% das funções do contrato cobertas por testes automatizados | Relatório do Hardhat test coverage |
| **API documentada** | Todos os endpoints documentados via Swagger (OpenAPI) | Acesso a /api/docs com documentação completa |
| **Criptografia correta** | Arquivo descriptografado idêntico ao original (zero perda de dados) | Comparação byte-a-byte entre original e descriptografado |
| **Uptime do protótipo** | Ambiente Docker funcional com um único comando (`docker compose up`) | Teste de inicialização dos serviços sem erros |
| **Disponibilidade em produção** *(v1.3)* | Aplicação pública com HTTPS em <https://docchain.tech>, atualizada a cada merge na `main` | Verificação de saúde do CD (`/api/health`) e alerta "API fora do ar" no Grafana |

---

# 2. Engenharia de Requisitos

Esta seção define o que o sistema fara, evitando descrições vagas e ambiguidades. Os requisitos foram derivados da análise do problema (Capítulo 1) e do público-alvo identificado.

---

## 2.1 Personas

**Persona 1 — Mariana, a Advogada Autônoma**

- **Idade:** 34 anos
- **Profissão:** Advogada autônoma especializada em direito empresarial
- **Contexto:** Atende cerca de 20 clientes pessoa física e jurídica; envia diariamente contratos, pareceres e procurações por email
- **Objetivos:**
  - Garantir que contratos enviados não sejam alterados pelo cliente antes da assinatura
  - Ter prova jurídica de integridade caso o cliente conteste o conteúdo de um documento
  - Reduzir custos com certificação digital ICP-Brasil
- **Principais dificuldades:**
  - Custo elevado de certificados digitais (R$ 300-500/ano)
  - Falta de mecanismo simples para terceiros validarem a autenticidade
  - Receio de disputas judiciais sem prova material da versão original
- **Cenário de uso DocChain:** Antes de enviar o contrato ao cliente, Mariana faz upload na plataforma. O hash fica registrado na blockchain. Caso surja disputa, ela comprova publicamente a integridade do documento original.

**Persona 2 — Ricardo, o Contador de PME**

- **Idade:** 45 anos
- **Profissão:** Contador, dono de escritório com 8 colaboradores que atende ~150 PMEs
- **Contexto:** Lida diariamente com notas fiscais, balanços, declarações fiscais e documentos que precisam de rastreabilidade
- **Objetivos:**
  - Registrar de forma imutável a versão final de documentos contábeis enviados a clientes
  - Auditar facilmente quais documentos foram enviados em determinada data
  - Oferecer um diferencial aos clientes (verificação pública de autenticidade)
- **Principais dificuldades:**
  - Volume alto de documentos torna inviável certificar tudo via ICP-Brasil
  - Clientes ocasionalmente alegam ter recebido versão diferente do documento
  - Falta de trilha de auditoria automatizada
- **Cenário de uso DocChain:** Ricardo integra o DocChain ao fluxo do escritório. Cada documento enviado é registrado on-chain. Em fiscalizações ou auditorias, basta apresentar o hash e o link da transação.

**Persona 3 — Bianca, a Estudante de TI**

- **Idade:** 22 anos
- **Profissão:** Estudante de Engenharia de Software em fase final do curso
- **Contexto:** Estuda aplicações práticas de blockchain e busca referências de projetos open-source para basear seu próprio TCC
- **Objetivos:**
  - Entender na prática como integrar Smart Contracts a um backend tradicional
  - Estudar arquitetura modular com NestJS, Prisma e Next.js
  - Usar o código como base para seu próprio projeto de portfolio
- **Principais dificuldades:**
  - Escassez de projetos open-source que combinem Web3 com stack moderna de mercado
  - Tutoriais cobrem apenas partes isoladas (só contrato, só backend)
  - Dificuldade em encontrar exemplos didáticos mas também realistas
- **Cenário de uso DocChain:** Bianca clona o repositório, sobe o ambiente com `docker compose up`, lê a documentação técnica e estuda como o sistema orquestra hash + criptografia + on-chain.

---

## 2.2 Casos de Uso Principais

O sistema possui três atores principais e os seguintes casos de uso:

**Atores:**
- **Usuário Autenticado** — pessoa registrada na plataforma com acesso ao dashboard
- **Visitante (Verificador Público)** — qualquer pessoa que queira validar a autenticidade de um documento sem ter conta
- **Sistema Blockchain (Sepolia)** — ator externo que recebe e registra hashes de forma imutável

**Casos de Uso:**

| ID | Caso de Uso | Ator Principal | Descrição Resumida |
|---|---|---|---|
| UC01 | Criar Conta | Visitante | Cadastra-se com email, senha e nome para acessar a plataforma |
| UC02 | Realizar Login | Usuário | Autentica-se com email e senha, recebe JWT |
| UC03 | Fazer Upload de Documento | Usuário Autenticado | Envia arquivo que será hasheado, criptografado e registrado on-chain |
| UC04 | Visualizar Dashboard | Usuário Autenticado | Consulta lista paginada de documentos com status e metadados |
| UC05 | Visualizar Detalhe do Documento | Usuário Autenticado | Consulta metadados completos, hash, txHash e link Etherscan |
| UC06 | Verificar Integridade (Privada) | Usuário Autenticado | Reenvia o arquivo para comparar hash com o registro original |
| UC07 | Baixar Documento Descriptografado | Usuário Autenticado | Recupera o arquivo original a partir do storage criptografado |
| UC08 | Verificar Documento Publicamente | Visitante | Sem autenticação, consulta a blockchain via hash ou arquivo |
| UC09 | Registrar Hash on-chain | Sistema -> Blockchain | Envia transação para o Smart Contract na Sepolia |
| UC10 | Confirmar Registro on-chain | Blockchain -> Sistema | Sistema aguarda confirmação de bloco e atualiza status |
| UC11 | Excluir Documento | Usuário Autenticado | Remove documento do dashboard (soft-delete + remoção do arquivo cifrado); registro on-chain permanece imutável |
| UC12 | Compartilhar Documento por E-mail | Usuário Autenticado | Envia a um destinatário externo o arquivo original e um comprovante PDF com hash, dados on-chain e QR code para a verificação pública |
| UC13 | Registrar Nova Versão | Usuário Autenticado | Registra uma nova versão de um documento existente (ex.: versão assinada), com registro on-chain próprio e vínculo à versão anterior |
| UC14 | Consultar Histórico de Versões | Usuário Autenticado | Visualiza a cronologia de versões de um documento (v1 → v2 → v3) |
| UC15 | Gerenciar Conta e Dados Pessoais | Usuário Autenticado | Altera o nome, exporta os próprios dados (JSON) ou exclui a conta (direitos do titular — LGPD) |
| UC16 | Gerenciar Chaves de API | Usuário Autenticado | Gera (exibida uma única vez), lista e revoga até 5 chaves de API para integrações |
| UC17 | Integrar via API | Sistema Integrado | Software do usuário (ERP, script, site) envia e consulta documentos com o header `X-API-Key`, sem navegador |

> **Nota (v1.3):** UC12 e UC13/UC14 foram incorporados ao escopo a partir do feedback da validação extensionista (NP1 do PAC VIII), com aprovação do orientador. UC15 materializa os direitos do titular previstos na seção 6.4. UC16/UC17 (chaves de API) foram implementados **além do escopo planejado** (vide seção 2.6), em 11/2026, para permitir integração com sistemas do usuário. O diagrama UML abaixo foi atualizado na v1.3 e representa os casos UC01–UC17.

![Diagrama de Casos de Uso (UML) — atores, boundary DocChain e casos de uso UC01–UC17 (v1.3)](<artefatos_visuais/1 - Diagrama de Casos de Uso (UML).png>)

---

## 2.3 Requisitos Funcionais (RF)

**Módulo de Autenticação:**

- **RF01** — O sistema deve permitir que o Visitante crie uma conta informando email, senha e nome.
- **RF02** — O sistema deve permitir que o Usuário realize login com email e senha; em caso de sucesso, o backend deve emitir um JWT e devolvê-lo ao navegador exclusivamente em um cookie `Set-Cookie: access_token=<jwt>; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=900`, **não retornando o token no corpo da resposta**.
- **RF03** — O sistema deve invalidar tokens JWT após 15 minutos de inatividade (TTL alinhado ao `Max-Age` do cookie). Para sessões ativas, o sistema deve aplicar **sessão deslizante**: uma requisição autenticada cujo token já passou da metade da validade recebe um novo token, de modo que o usuário em atividade não é desconectado.
- **RF04** — O sistema deve permitir que o Usuário realize logout via `POST /auth/logout`, descartando o cookie no navegador através de `Set-Cookie: access_token=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`.

**Módulo de Upload e Registro:**

- **RF05** — O sistema deve permitir que o Usuário Autenticado faça upload de arquivos de qualquer tipo (PDF, DOCX, imagens, etc.) com tamanho máximo de 50 MB.
- **RF06** — O sistema deve calcular o hash SHA-256 do arquivo **original** (antes da criptografia) automaticamente após o upload.
- **RF07** — O sistema deve criptografar o conteúdo do arquivo utilizando AES-256-GCM antes de armazena-lo em disco.
- **RF08** — O sistema deve registrar o hash SHA-256 do documento no Smart Contract da rede Sepolia, junto com a referência de storage.
- **RF09** — O sistema deve persistir os metadados do documento (id, nome, tipo, tamanho, hash, txHash, status, datas, IV, authTag) no banco PostgreSQL.
- **RF10** — O sistema deve impedir o registro duplicado de hashes já existentes no contrato, retornando erro específico.

**Módulo de Dashboard e Consulta:**

- **RF11** — O sistema deve apresentar ao Usuário Autenticado uma lista paginada (10 itens por página) dos seus documentos.
- **RF12** — O sistema deve exibir cards de estatísticas com total de documentos, confirmados on-chain, em andamento e com falha.
- **RF13** — O sistema deve permitir filtrar a lista por status (PENDING, PROCESSING, CONFIRMED, FAILED).
- **RF14** — O sistema deve permitir o Usuário Autenticado consultar o detalhe completo de cada documento.
- **RF15** — O sistema deve exibir link clicável para a transação no Etherscan Sepolia.

**Módulo de Verificação:**

- **RF16** — O sistema deve permitir que o Usuário Autenticado verifique a integridade de um documento, reenviando-o para comparação de hash.
- **RF17** — O sistema deve permitir que o Visitante (sem autenticação) verifique publicamente a autenticidade de um documento via `GET /verify/public/:hash`, informando o hash SHA-256 diretamente (ou, na interface web, enviando o arquivo — cujo hash é calculado no navegador antes da consulta).
- **RF18** — O sistema deve retornar resultado claro (Autêntico / Falha) com dados blockchain (data do registro e endereço que registrou).
- **RF19** — O sistema deve validar o formato do hash recebido em qualquer endpoint de verificação (público e privado) **antes** de consultar a blockchain: exigir exatamente 64 caracteres hexadecimais, com prefixo `0x` opcional (regex `^(0x)?[a-fA-F0-9]{64}$`); em caso de formato inválido, responder `400 Bad Request` com mensagem explicativa e **não** efetuar a chamada on-chain (defesa contra abuso de RPC e custo desnecessário).

**Módulo de Download:**

- **RF20** — O sistema deve permitir que o Usuário Autenticado faça download do arquivo descriptografado original.
- **RF21** — O sistema deve negar acesso a documentos que não pertencem ao usuário autenticado (retornar 403 ou 404).

**Módulo de Gestão de Documentos:**

- **RF22** — O sistema deve permitir que o Usuário Autenticado exclua um documento que lhe pertence via `DELETE /documents/:id`, aplicando **soft-delete**: marcar `Document.deletedAt = now()`, remover fisicamente o arquivo cifrado de `${UPLOAD_DIR}/{hash}.enc` e registrar a ação em `AuditLog` (action `DELETE`, com `resourceId = document.id` e `metadata = { hash, fileName }`).
- **RF23** — O sistema deve preservar o registro on-chain após exclusão local — a transação na Sepolia é imutável por natureza. A verificação pública (`/verify/public/:hash`) continua retornando `exists: true` para o hash, refletindo o estado real da blockchain; o backend não tenta "apagar" o registro on-chain.
- **RF24** — O sistema deve ocultar documentos com `deletedAt IS NOT NULL` de todas as listagens privadas (`GET /documents`, dashboard e detalhe) — exclusão é efetiva do ponto de vista do usuário, mantendo apenas a trilha de auditoria no banco.

**Utilitários:**

- **RF25** — O sistema deve expor um endpoint GET /health para verificação de saúde (banco + conexão blockchain).
- **RF26** — O sistema deve documentar todos os endpoints públicos via Swagger (OpenAPI) em `/api/docs`.

**Módulo de Compartilhamento (novo na v1.3):**

- **RF27** — O sistema deve permitir que o Usuário Autenticado compartilhe um documento **confirmado** que lhe pertence via `POST /documents/:id/share`, informando o e-mail do destinatário e uma mensagem opcional (até 500 caracteres).
- **RF28** — O e-mail de compartilhamento deve conter dois anexos: o arquivo original (descriptografado no momento do envio) e um **comprovante em PDF** com o hash SHA-256, o hash da transação, o número do bloco, a data do registro, um **QR code** para a página de verificação pública e as instruções para verificação independente (`sha256sum` / `certutil -hashfile`).
- **RF29** — O sistema deve registrar cada compartilhamento na entidade `DocumentShare` e na trilha de auditoria (`AuditLog`, ação `SHARE`).
- **RF30** — O sistema deve limitar os compartilhamentos a 5 por hora por usuário (configurável via `SHARE_RATE_LIMIT_PER_HOUR`), respondendo `429 Too Many Requests` ao exceder.

**Módulo de Versionamento (novo na v1.3):**

- **RF31** — O sistema deve permitir que o Usuário Autenticado registre uma nova versão de um documento existente via `POST /documents/:id/versions`; a nova versão passa pelo mesmo fluxo de registro (hash, criptografia, storage, registro on-chain próprio) e guarda a referência à versão anterior (`previousDocumentId`).
- **RF32** — O sistema deve retornar a cronologia completa de versões de um documento (raiz e versões descendentes) via `GET /documents/:id/versions`.
- **RF33** — A listagem do dashboard deve exibir, por padrão, apenas a versão raiz de cada documento, com o número de versões existentes.

**Módulo de Conta e Privacidade (novo na v1.3):**

- **RF34** — O sistema deve retornar os dados do usuário autenticado via `GET /auth/me` e permitir alterar o nome via `PATCH /auth/me`.
- **RF35** — O sistema deve permitir que o usuário exporte seus dados pessoais e os metadados dos seus documentos em JSON via `GET /auth/me/export`.
- **RF36** — O sistema deve permitir que o usuário exclua a própria conta via `DELETE /auth/me`, mediante confirmação de senha, removendo os arquivos cifrados, os documentos e os compartilhamentos e anonimizando a trilha de auditoria e as verificações (vide seção 6.4).

**Módulo de Observabilidade (novo na v1.3):**

- **RF37** — O sistema deve expor métricas no formato Prometheus em `GET /metrics` (latência e total de requisições por rota e status, documentos por status), protegíveis por token (`METRICS_TOKEN`) e inacessíveis pela rota pública de produção.

**Módulo de Integração via API (novo na v1.3 — implementado além do escopo planejado, vide seção 2.6):**

- **RF38** — O sistema deve permitir que o Usuário Autenticado gere chaves de API via `POST /api-keys`, informando um nome (até 60 caracteres). A chave completa (formato `dc_live_` + 32 caracteres aleatórios) deve ser exibida **uma única vez**, na resposta de criação.
- **RF39** — O sistema deve armazenar apenas o **hash SHA-256** da chave e um prefixo visível (`dc_live_` + 4 caracteres) para identificação; a chave completa não pode ser recuperada depois de criada.
- **RF40** — O sistema deve listar as chaves ativas do usuário (`GET /api-keys`, com nome, prefixo, data de criação e último uso) e permitir revogá-las (`DELETE /api-keys/:id`). A gestão de chaves exige login na plataforma; uma chave de API não cria nem revoga chaves.
- **RF41** — O sistema deve aceitar o header `X-API-Key` **somente** em `POST /documents`, `GET /documents` e `GET /documents/:id`, autenticando a requisição como o dono da chave; nas demais rotas, uma requisição com chave deve receber `403 Forbidden`.
- **RF42** — O sistema deve registrar na trilha de auditoria a criação e a revogação de chaves (`API_KEY_CREATE`, `API_KEY_REVOKE`) e marcar as ações feitas por chave (`metadata.via = "api_key"`, `metadata.apiKeyId`).
- **RF43** — O sistema deve oferecer na interface uma página de integração (`/integracao`) com a gestão das chaves e a documentação de uso (endpoints, exemplos, erros e boas práticas).

---

## 2.4 Requisitos Não Funcionais (RNF)

**Desempenho:**

- **RNF01** — O tempo de resposta da API para operações de leitura deve ser inferior a 300 ms (excluindo operações blockchain).
- **RNF02** — A confirmação do registro on-chain deve ocorrer em menos de 30 segundos na rede Sepolia.
- **RNF03** — O sistema deve suportar pelo menos 20 uploads simultaneos sem degradação perceptível.

**Segurança:**

- **RNF04** — Senhas devem ser armazenadas com bcrypt (cost factor >= 10).
- **RNF05** — Tokens JWT devem ser assinados com chave de no mínimo 32 caracteres armazenada em variável de ambiente.
- **RNF06** — Arquivos devem ser criptografados em repouso com AES-256-GCM utilizando IV aleatório para cada operação.
- **RNF07** — A chave de criptografia (ENCRYPTION_KEY) nunca deve ser hardcoded — sempre via variável de ambiente.
- **RNF08** — A chave privada da carteira blockchain (PRIVATE_KEY) deve ser armazenada apenas em variável de ambiente, nunca em código ou banco.
- **RNF09** — Acessos a documentos devem ser restritos ao usuário proprietário (isolamento por userId).

**Disponibilidade:**

- **RNF10** — O ambiente de desenvolvimento deve subir completamente com um único comando (`docker compose up`).
- **RNF11** — Falhas na conexão com a blockchain devem ser tratadas com mensagens claras, sem comprometer o estado dos demais documentos.
- **RNF12** — O sistema deve realizar rollback do registro local em caso de falha definitiva na transação blockchain.

**Escalabilidade:**

- **RNF13** — A camada de storage deve ser abstraída via interface (`IStorageService`) para permitir troca futura de Local por IPFS sem refactor.
- **RNF14** — A arquitetura deve permitir escalar horizontalmente o backend (stateless, JWT em vez de sessão em memória).

**Usabilidade:**

- **RNF15** — A interface deve ser responsiva (mobile-first), funcionando em telas a partir de 360 px.
- **RNF16** — A complexidade técnica de blockchain deve ser abstraída — o usuário nunca precisa entender carteiras, gas ou ABIs.
- **RNF17** — Feedback visual claro em todas as operações (spinners, toasts, badges de status).

**Manutenibilidade:**

- **RNF18** — O código deve seguir padrões ESLint + Prettier com TypeScript em modo strict.
- **RNF19** — O Smart Contract deve possuir 100% de cobertura de testes automatizados.
- **RNF20** — A API deve ter documentação Swagger automatizada e atualizada a cada deploy.

**Qualidade e DevOps (novo na v1.3 — requisitos da linha Web do PAC VIII):**

- **RNF21** — A cobertura de testes automatizados deve ser de no mínimo **75% no backend** e **25% no frontend**; o limite de 75% é imposto pelo `coverageThreshold` do Jest e faz o pipeline falhar se não for atingido.
- **RNF22** — Todo push e pull request deve passar por pipeline de **Integração Contínua** (GitHub Actions): lint, testes com cobertura (API, Web e contrato), testes E2E com blockchain local (Hardhat), build das imagens Docker, `npm audit` e análise estática no **SonarCloud** com Quality Gate. A branch `main` é protegida e só aceita merge com todos os checks aprovados.
- **RNF23** — A **Entrega Contínua** deve publicar as imagens Docker no GitHub Container Registry e atualizar o ambiente de produção automaticamente após cada merge aprovado na `main`, sem passos manuais, com verificação de saúde ao final e possibilidade de rollback para a imagem do commit anterior.
- **RNF24** — O sistema deve estar hospedado em ambiente de nuvem com acesso público, HTTPS e estabilidade, sem depender de máquina pessoal.
- **RNF25** — O sistema deve possuir **monitoramento**: coleta de métricas (Prometheus), painel de visualização (Grafana) e alertas para API fora do ar, taxa de erro elevada, lentidão e documentos com falha.

---

## 2.5 Regras de Negócio

- **RN01** — Cada hash SHA-256 só pode ser registrado uma única vez no Smart Contract. Tentativas de registro duplicado retornam erro `DocumentAlreadyRegistered`.
- **RN02** — O hash registrado on-chain corresponde ao arquivo **original** (antes da criptografia), de modo que a verificação possa ser feita sem descriptografar.
- **RN03** — Documentos pertencem exclusivamente ao usuário que os registrou. O compartilhamento (v1.3) não transfere a propriedade nem dá acesso à plataforma: o destinatário recebe por e-mail uma cópia do arquivo e o comprovante, e verifica a autenticidade pela verificação pública.
- **RN04** — A verificação pública (`GET /verify/public/:hash`) não expõe metadados sensíveis (nome do arquivo, dono, etc.) — apenas confirma se o hash existe na blockchain e seus dados públicos (data, endereço que registrou).
- **RN05** — Apenas usuários autenticados podem fazer upload e gerenciar documentos.
- **RN06** — O download do arquivo descriptografado é permitido apenas ao usuário proprietário.
- **RN07** — Documentos com status `FAILED` podem ser reenviados (tentativa de re-registro), desde que o hash não tenha sido confirmado on-chain em transação anterior.
- **RN08** — O tamanho máximo permitido por arquivo é de 50 MB.
- **RN09** — Apenas hashes SHA-256 válidos (64 caracteres hexadecimais) são aceitos no endpoint de verificação pública.
- **RN10** *(v1.3)* — Apenas documentos com status `CONFIRMED` podem ser compartilhados.
- **RN11** *(v1.3)* — Uma nova versão só pode ser registrada a partir de um documento do próprio usuário e não excluído. Como o hash é único (RN01), a nova versão precisa ter conteúdo diferente de qualquer documento já registrado; ao reenviar um arquivo idêntico a um documento próprio, o sistema orienta o usuário a registrar uma nova versão.
- **RN12** *(v1.3, além do escopo)* — Uma chave de API só envia e consulta documentos do próprio dono; excluir, baixar, compartilhar, versionar e gerenciar a conta exigem login na plataforma.
- **RN13** *(v1.3, além do escopo)* — Cada usuário pode ter no máximo **5 chaves de API ativas**. A chave não expira automaticamente; vale até ser revogada, e a revogação tem efeito imediato.

---

## 2.6 Fora do Escopo

Para manter o escopo factível e coerente com a proposta de **produto SaaS open-source rodando em testnet**, os seguintes itens **não serão** implementados nesta primeira versão:

- Assinatura digital com certificado ICP-Brasil — DocChain trabalha apenas com hash + blockchain, sem integração com cartórios ou certificadoras
- Multiusuário / edição colaborativa — cada usuário gerencia apenas seus próprios documentos (o compartilhamento da v1.3 envia uma cópia por e-mail, sem conceder acesso à conta)
- Multiempresa / Multi-tenant — sem isolamento de organizações
- Conectores prontos para sistemas externos (SAP, TOTVS, ERPs em geral) — a v1.3 oferece apenas a API genérica com chaves de acesso (seção 2.6, "Entregue além do escopo planejado"), sobre a qual o próprio usuário constrói a integração
- Storage remoto IPFS — fica como evolução futura (a interface já prepara o caminho)
- Migração para Mainnet — **por opção estratégica**, o DocChain opera apenas em testnet Sepolia, mantendo uso gratuito e a natureza open-source; mainnet fica como evolução opcional
- Aplicativo mobile nativo — somente interface web responsiva
- Modelo de monetização (cobrança / billing / assinatura) — **por opção estratégica**, o DocChain é open-source e gratuito; billing fica como caminho futuro caso a comunidade evolua o produto comercialmente
- Notificações por e-mail ou push — o único e-mail enviado é o de compartilhamento (v1.3); não há notificações automáticas
- Recuperação de senha por e-mail — fluxo não implementado nesta versão
- 2FA / MFA — autenticação com email + senha + JWT apenas
- Auditoria avançada / Logs estruturados centralizados — há trilha de auditoria (`AuditLog`) e métricas (Prometheus/Grafana), sem agregação de logs em ferramenta externa
- Painel administrativo — sem área admin para gestão de usuários
- Relatórios em CSV ou Excel — existem apenas o comprovante PDF por documento (v1.3) e a exportação dos dados pessoais em JSON (LGPD)

Esses itens compõem o **backlog de evolução futura** — caso a comunidade open-source contribua ou surjam casos de uso específicos, podem ser explorados em iterações posteriores sem comprometer a arquitetura atual (que já foi desenhada com extensibilidade em mente: `IStorageService` abstrato, backend stateless, módulos independentes).

### Entregue além do escopo planejado *(v1.3)*

Funcionalidade que não constava no escopo da RFC aprovada nem foi solicitada na validação extensionista, implementada com o produto já completo:

- **Chaves de API para integração** (UC16–UC17, RF38–RF43, RN12–RN13): permite que o sistema do próprio usuário (ERP, script, site) envie e consulte documentos sem o navegador, com chaves de escopo limitado, exibidas uma única vez e armazenadas apenas como hash. Foi possível incorporá-la sem alterar o fluxo de registro porque a autenticação é isolada em guards do NestJS e o `DocumentsService` recebe apenas o `userId`.

---

# 3. Fluxos e Comportamento do Sistema

Esta seção demonstra como o sistema funciona em seus fluxos principais e tratamentos de erro.

---

## 3.1 Fluxo Principal — Registro de Documento

O fluxo principal do DocChain é o registro de um documento na blockchain, executado em 12 etapas:

1. **Login** — Usuário acessa `/login`, informa email e senha; o backend valida as credenciais e responde com `Set-Cookie: access_token=<jwt>; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=900`. O token **nunca** é exposto ao JavaScript do frontend; o navegador anexa o cookie automaticamente nas requisições subsequentes ao domínio da API (axios configurado com `withCredentials: true`).
2. **Acesso ao upload** — Usuário navega para `/upload`
3. **Seleção do arquivo** — Usuário arrasta arquivo na dropzone ou clica para selecionar (max. 50 MB)
4. **Confirmação** — Usuário clica em "Registrar na Blockchain"
5. **Envio multipart** — Frontend envia `POST /documents` (multipart/form-data) com `withCredentials: true`; o navegador anexa o cookie `access_token` automaticamente
6. **Validação backend** — `JwtAuthGuard` extrai o JWT do cookie via `cookieExtractor` do Passport, valida assinatura/expiração; Multer carrega arquivo em buffer
7. **Cálculo do hash** — `CryptoService.hashFile(buffer)` gera SHA-256 do arquivo original
8. **Verificação de duplicidade e criação do registro** — se o hash já existe, responde 409 (exceto reenvio de documento `FAILED` do próprio usuário, RN07); caso contrário, o DB persiste o registro com status `PROCESSING`
9. **Criptografia** — `CryptoService.encrypt(buffer)` gera ciphertext + IV + authTag (AES-256-GCM)
10. **Armazenamento** — `StorageService.save(ciphertext, hash)` grava em `/uploads/{hash}.enc`
11. **Registro on-chain** — `BlockchainService.registerDocument(hash, storageRef)` chama o contrato e aguarda 1 confirmação
12. **Atualização final** — Status = `CONFIRMED`; persiste `txHash`, `blockNumber`, `encryptionIv`, `encryptionAuthTag`

Após a confirmação, o frontend atualiza a UI mostrando o hash truncado, link Etherscan e badge "Confirmado".

![Diagrama de Sequência — fluxo principal de upload e registro on-chain](<artefatos_visuais/2 -Diagrama de Sequência — Fluxo Principal.png>)

![Fluxograma — fluxo principal de upload e registro](<artefatos_visuais/3 - Fluxograma — Fluxo Principal.png>)

---

## 3.2 Fluxo Alternativo — Verificação Pública

A verificação pública permite a um terceiro validar a autenticidade de um documento sem possuir conta na plataforma:

1. Visitante acessa `/verify` (rota pública, sem autenticação)
2. Escolhe um dos modos:
   - **Modo A:** Seleciona um arquivo → o frontend calcula o hash SHA-256 no próprio navegador (Web Crypto API); o arquivo não é enviado ao servidor
   - **Modo B:** Cola um hash SHA-256 (64 caracteres hex)
   - *(v1.3)* Ou acessa diretamente `/verify/<hash>` (link do QR code do comprovante PDF), que dispara a consulta automaticamente
3. Clica em "Verificar"
4. Frontend chama GET /verify/public/{hash}
5. Backend consulta o Smart Contract (`verifyDocument(hash)`) para a resposta — os dados do documento no banco não são lidos; apenas a tentativa é registrada em `VerificationAttempt` (anti-abuso e analytics)
6. Retorna `{ exists, documentHash, storageRef, registeredBy, timestamp }` — com `exists: false` quando o hash não está registrado
7. Frontend exibe o resultado público (data do registro, endereço que registrou e hash), sem expor metadados privados como nome do arquivo ou do dono

![Fluxograma — fluxo de verificação pública](<artefatos_visuais/4. Fluxograma — Verificação Pública.png>)

---

## 3.3 Fluxos Alternativos — Exceções e Erros

| Código | Situação | Causa | Tratamento |
|---|---|---|---|
| **E01** | Falha na transação blockchain durante upload | Timeout, sem saldo de ETH, contrato pausado | Até 3 tentativas com backoff e troca para RPC reserva nas chamadas que podem ser repetidas (o envio da transação não é repetido após o broadcast, para não duplicar o registro); em falha definitiva, **rollback**: o arquivo criptografado é removido do disco e o documento é marcado como `FAILED` com o motivo; toast de erro; o usuário pode reenviar o mesmo arquivo (RN07) |
| **E02** | Hash duplicado | Usuário tenta registrar arquivo cujo hash já existe no contrato | Contrato retorna `DocumentAlreadyRegistered`; backend responde 409 Conflict; frontend exibe mensagem clara |
| **E03** | Arquivo acima de 50 MB | Upload excede o limite | Backend responde 413 Payload Too Large antes de processar; frontend valida tamanho antes do envio |
| **E04** | Token JWT expirado | Sessão maior que 15 min — cookie `access_token` ainda enviado pelo navegador, mas JWT interno já expirou | Sessão deslizante renova o token enquanto há atividade; após 15 min sem uso, o cookie expira junto com o JWT (`Max-Age` alinhado) e o backend responde `401 Unauthorized`; o interceptor do axios redireciona para `/login?expirada=1`, exibindo aviso de sessão expirada |
| **E05** | Tentativa de acessar documento de outro usuário | userId não confere | Backend responde 404 (intencionalmente vago, para não expor existência); frontend exibe "Documento não encontrado" |
| **E06** | Falha na descriptografia | Chave alterada ou arquivo corrompido | Backend responde 500 com mensagem genérica; logs internos detalham o erro real |
| **E07** | Hash inválido na verificação pública | Formato incorreto (não tem 64 hex chars) | Backend responde 400 Bad Request com mensagem explicativa |
| **E08** *(v1.3)* | Limite de compartilhamentos excedido | Mais de 5 compartilhamentos na última hora | Backend responde `429 Too Many Requests` com mensagem; frontend exibe toast |
| **E09** *(v1.3)* | Compartilhamento de documento não confirmado | Documento em `PROCESSING` ou `FAILED` | Backend responde `400 Bad Request`; o botão de compartilhar fica desabilitado para documentos não confirmados |

![Diagrama de Atividade — tratamento de erros E01 (falha blockchain) e E02 (hash duplicado)](<artefatos_visuais/5. Diagrama de Atividade — Erros E01 e E02.png>)

---

# 4. Mockups e Experiência do Usuário (UX)

Esta seção apresenta a visualização do produto antes da implementação, validando o fluxo de navegação, a organização da interface e a clareza da experiência.

---

## 4.1 Fluxo de Navegação

O DocChain possui as seguintes rotas:

**Rotas Públicas (sem autenticação):**
- `/` — Página inicial (apresentação do produto) *(v1.3)*
- `/login` — Tela de login
- `/register` — Tela de cadastro
- `/verify` — Verificação pública
- `/verify/[hash]` — Verificação pública direta por link ou QR code *(v1.3)*
- `/termos` e `/privacidade` — Termos de Uso e Política de Privacidade *(v1.3)*

**Rotas Protegidas (dashboard):**
- `/dashboard` — Lista de documentos do usuário
- `/upload` — Upload de novo documento
- `/documents/[id]` — Detalhe + verificação + download + compartilhamento + versões de um documento
- `/conta` — Minha conta: dados pessoais, exportação e exclusão (LGPD) *(v1.3)*
- `/integracao` — Chaves de API e documentação de integração *(v1.3)*

**Estrutura de Navegação:**

O DocChain organiza suas rotas em duas regiões claramente separadas — pública (sem autenticação) e protegida (requer cookie httpOnly de sessão válido) — com um ponto único de guarda (Next.js Middleware) que verifica a presença do cookie `access_token` antes de liberar qualquer rota protegida.

- **Entrada:** o acesso começa na página inicial `/` *(v1.3)*, em `/login` ou em `/verify` (rota pública independente, acessível mesmo a partir de links externos sem sessão, inclusive `/verify/[hash]` pelo QR code do comprovante).
- **Bloco público:** `/login`, `/register` e `/verify` — navegação livre, sem cookie.
- **Bloco protegido:** `/dashboard`, `/upload` e `/documents/[id]` — requerem cookie válido; a hierarquia hub-and-spoke (`/dashboard` como hub) está representada no diagrama.
- **Guarda:** o Next.js Middleware intercepta toda navegação em rota protegida; se o cookie `access_token` está ausente, redireciona para `/login` antes do render. A validação criptográfica do JWT permanece no backend — o middleware apenas checa presença. *(v1.3: no Next.js 16 o arquivo passou a se chamar `proxy.ts`; o comportamento é o mesmo.)*

> Os diagramas de navegação abaixo foram atualizados na v1.3 e incluem as rotas `/`, `/verify/[hash]`, `/termos`, `/privacidade`, `/conta` e `/integracao`, com a guarda feita pelo `proxy.ts`.

![Estrutura de Navegação — sitemap com rotas públicas, protegidas e guarda de cookie](<artefatos_visuais/12. Estrutura de Navegação.png>)

![Fluxo de Navegação entre telas — diagrama complementar mostrando transições do usuário](<artefatos_visuais/6. Fluxo de Navegação (entre telas).png>)

---

## 4.2 Wireframes e Mockups das Telas

A seguir, descrição das principais telas. Cada uma deve ser produzida no **Figma** (recomendado) com layout responsivo (desktop 1440 px e mobile 375 px).

> **Nota (v1.3):** os mockups são os da versão 1.2 aprovada. O sistema entregue segue a mesma estrutura e acrescenta a página inicial, as telas Minha conta e Integração, e, no detalhe do documento, o compartilhamento e o histórico de versões. As telas reais podem ser vistas em produção (<https://docchain.tech>).

**Tela 1: /login**
- **Funcionalidade:** Autenticar usuário existente
- **Componentes:** Logo, título "Entrar", campo email, campo senha, botão "Entrar", link "Criar conta"
- **Ações:** Submeter formulário → POST /auth/login → recebe JWT → redireciona para `/dashboard`
- **Estados:** Loading no botão durante request; toast de erro em credenciais inválidas

![Mockup da tela /login](<artefatos_visuais/7 - login.png>)

**Tela 2: /register**
- **Funcionalidade:** Criar nova conta
- **Componentes:** Campos email, senha, nome, botão "Criar conta", link "Já tenho conta"
- **Ações:** POST /auth/register → auto-login → redireciona para `/dashboard`

![Mockup da tela /register](<artefatos_visuais/7 - cadastro.png>)

**Tela 3: /dashboard**
- **Funcionalidade:** Visão geral dos documentos do usuário
- **Componentes:**
  - Sidebar (desktop) ou Navbar (mobile) com itens: Dashboard, Upload, Sair
  - Cards de estatísticas: Total / Confirmados / Pendentes (na v1.3, quatro cards: Total, Confirmados on-chain, Em andamento e Com falha — RF12)
  - Tabela paginada com colunas: Nome, Hash truncado, Status (badge colorido), Data, Ações
  - Botao "Novo Upload" em destaque
  - **Empty state:** ilustração + botão "Fazer primeiro upload"
- **Estados:** Skeleton durante load; mensagem de erro em caso de falha

![Mockup da tela /dashboard](<artefatos_visuais/7 - dashboard.png>)

**Tela 4: /upload**
- **Funcionalidade:** Subir e registrar um documento
- **Componentes:**
  - Dropzone grande (drag-and-drop ou click)
  - Preview do arquivo selecionado (nome, tamanho, tipo)
  - Botao "Registrar na Blockchain"
  - **Stepper visual** mostrando os estados: Aguardando → Calculando hash → Criptografando → Registrando on-chain → Confirmado
- **Estados:** idle → uploading → processing → confirming → success/error
- **Tela de sucesso:** card com hash completo (botão copiar), link Etherscan, botão "Ver no Dashboard"

![Mockup da tela /upload](<artefatos_visuais/7 - upload.png>)

**Tela 5: /documents/[id]**
- **Funcionalidade:** Detalhe completo do documento + verificação + download
- **Componentes:**
  - Header: nome do arquivo + badge de status
  - Grid 2 colunas com metadados (tipo, tamanho, data, dono)
  - Bloco "Blockchain": hash completo, txHash, link Etherscan, bloco, wallet
  - Botao "Copiar Hash"
  - Seção "Verificar Integridade": dropzone inline
  - Resultado da verificação: card verde (autentico) ou vermelho (falha)
  - Botao "Download Original"

![Mockup da tela /documents/[id]](<artefatos_visuais/7 - documento - id.png>)

**Tela 6: /verify (pública)**
- **Funcionalidade:** Validar autenticidade de qualquer documento sem login
- **Componentes:**
  - Layout limpo, sem sidebar
  - Toggle entre "Enviar arquivo" e "Colar hash"
  - Campo de input (arquivo ou hash)
  - Botao "Verificar"
  - Resultado: card verde (autentico, com dados blockchain) ou cinza (não encontrado)
  - Link para `/register` convidando o visitante a se cadastrar

![Mockup da tela /verify (pública)](<artefatos_visuais/7 - verify doc.png>)

---

## 4.3 Fluxo de Interação do Usuário

Demonstração passo a passo do fluxo principal (cadastro + registro de documento + verificação):

1. Usuário acessa o sistema em `/login`
2. Como não tem conta, clica em "Criar conta" → `/register`
3. Preenche email, senha, nome e clica em "Criar conta"
4. E auto-logado e redirecionado para `/dashboard`, que mostra empty state
5. Clica em "Novo Upload" → navega para `/upload`
6. Arrasta um PDF para a dropzone (ou clica e seleciona)
7. Confere preview com nome e tamanho do arquivo
8. Clica em "Registrar na Blockchain"
9. Acompanha visualmente o stepper: hash → criptografia → on-chain
10. Após ~20 segundos, ve a tela de sucesso com hash + link Etherscan
11. Clica em "Ver no Dashboard" e ve o documento listado com status "Confirmado"
12. Clica no documento → navega para `/documents/[id]`
13. Le os metadados, copia o hash, abre o link Etherscan em nova aba
14. Na seção "Verificar Integridade", faz upload do mesmo arquivo → recebe resultado **autentico**
15. (Teste negativo) Altera 1 byte do arquivo e tenta verificar → recebe resultado **falhou**

> **Nota:** a descrição sequencial dos 15 passos acima, combinada com os mockups das 6 telas (seção 4.2) e o diagrama de Fluxo de Navegação (seção 4.1), cumpre o requisito de "sequência de telas ou fluxo visual" do template de RFC da Católica SC.

---

## 4.4 Feedback de Usuários

*(Atualizado na v1.3 com a validação realizada no PAC Extensionista VIII.)*

| Data | Participante | Feedback recebido | Resultado no produto |
|---|---|---|---|
| 16/09/2026 | Ioni Pavesi dos Passos — contadora com mais de 20 anos de mercado | Terceiros (clientes, fiscais, órgãos públicos) precisam verificar a autenticidade sem criar conta; sugeriu uma tela de verificação com dois modos: colar o hash ou enviar o arquivo, com o hash calculado no navegador | Verificação pública sem cadastro em `/verify`, com os dois modos e cálculo do SHA-256 no navegador (o arquivo não sai da máquina do verificador); link direto `/verify/<hash>` |
| 18/09/2026 | Felipe Guesser — colega de turma | Faltava uma forma de enviar o documento registrado a um terceiro sem conta; documentos que mudam por assinatura ou edição precisam de versionamento | Compartilhamento por e-mail com comprovante PDF e QR code (UC12, RF27–RF30); versionamento com cronologia (UC13–UC14, RF31–RF33) |

As melhorias foram demonstradas aos participantes na NP2 do PAC VIII, com registro em ata.

---

# 5. Arquitetura do Sistema

Esta seção apresenta como o sistema será construído, utilizando o modelo C4 para descrever a arquitetura em diferentes níveis de abstração.

---

## 5.1 Diagrama C4

**Nível 1 — Diagrama de Contexto**

Visão macro do DocChain como caixa preta dentro do seu ecossistema.

- **Atores:**
  - **Usuário** (autenticado) — registra e gerencia seus documentos
  - **Verificador Público** (visitante) — consulta autenticidade sem autenticação
- **Sistema Principal:** DocChain (plataforma web)
- **Sistemas Externos:**
  - **Sepolia Testnet (Ethereum)** — recebe transações do contrato DocumentRegistry e armazena hashes imutáveis
  - **Etherscan** — explorador público de transações Ethereum, consultado via deep-link para visualização da tx
  - **Serviço de e-mail (SMTP — Resend)** *(v1.3)* — envia os e-mails de compartilhamento com o arquivo e o comprovante PDF
  - **Destinatário externo** *(v1.3)* — recebe o e-mail de compartilhamento e verifica o documento pela verificação pública
- **Fluxo de Valor:**
  - Usuário envia arquivo → DocChain processa → registra hash on-chain → retorna confirmação
  - Verificador envia hash → DocChain consulta blockchain → retorna prova pública

![Diagrama C4 Nível 1 — Contexto do sistema DocChain](<artefatos_visuais/8 - C4 — Nível 1 (Contexto).png>)

**Nível 2 — Diagrama de Containers**

Decomposição do sistema em unidades de execução independentes.

**Atores que interagem com os containers:**
- **Usuário** (autenticado) — acessa `docchain-web` via navegador para registrar e gerenciar seus documentos.
- **Verificador Público** (visitante) — acessa `docchain-web` para consultar autenticidade de documentos sem login.

**Containers do sistema:**
- **docchain-web** — Aplicação **Next.js 16** com App Router (build `standalone`), servida via Node.js. Entrega SSR/CSR para o navegador. Comunica-se via HTTPS/JSON com a API.
- **docchain-api** — Aplicação **NestJS 11** expondo REST API. Orquestra fluxos de upload, criptografia, storage, blockchain, compartilhamento e métricas.
- **docchain-db** — **PostgreSQL 16** armazenando usuários, documentos (apenas metadados), compartilhamentos, auditoria e verificações.
- **docchain-storage** — **Volume Docker** montado em `/app/uploads`, armazenando arquivos criptografados.
- **docchain-contracts** (externo) — Smart Contract **DocumentRegistry.sol** implantado na Sepolia (`0xEC85EB9bE437EeBA80ac1014dFf127615B20B88e`, verificado no Etherscan). Acessado via Ethers.js + provider RPC, com RPCs reserva.
- **proxy reverso (Caddy)** *(v1.3, produção)* — ponto único de entrada HTTPS (certificado Let's Encrypt automático); roteia `/api/*` para a API, `/grafana/*` para o Grafana e o restante para o Web, mantendo frontend e API no mesmo domínio (requisito do cookie `SameSite=Lax`). Bloqueia `/api/metrics` externamente.
- **prometheus** e **grafana** *(v1.3)* — coleta das métricas da API pela rede interna e painel de monitoramento com alertas.

**Protocolos de comunicação:**

| Origem | Destino | Protocolo |
|---|---|---|
| Browser | docchain-web | HTTPS |
| docchain-web | docchain-api | HTTPS / JSON (REST) |
| docchain-api | docchain-db | TCP / PostgreSQL wire protocol (porta 5432) |
| docchain-api | docchain-storage | Filesystem local |
| docchain-api | Sepolia (via RPC) | HTTPS / JSON-RPC |
| docchain-api | Serviço de e-mail (Resend) | SMTP sobre TLS (porta 465) |
| prometheus | docchain-api | HTTP (`/metrics`, rede interna) |
| Browser | Caddy (produção) | HTTPS (443) |

> Os diagramas C4 abaixo foram atualizados na v1.3: incluem o Sistema Integrado (chaves de API), o servidor SMTP do compartilhamento e, no nível 2, a infraestrutura de produção (Caddy, Prometheus e Grafana na VPS).

![Diagrama C4 Nível 2 — Containers do sistema DocChain](<artefatos_visuais/9. C4 — Nível 2 (Containers).png>)

**Nível 3 — Diagrama de Componentes (foco no docchain-api)**

Estrutura interna do backend NestJS, organizado em módulos:

- **AuthModule**
  - `AuthController` (POST /auth/register, /auth/login, /auth/logout; GET/PATCH/DELETE /auth/me; GET /auth/me/export)
  - `AuthService` (bcrypt para hash de senha; JwtService para emitir tokens) e `AccountService` (gestão de conta e direitos LGPD)
  - `JwtStrategy` + `JwtAuthGuard` (Passport) e `SessionRenewalInterceptor` (sessão deslizante)
- **DocumentsModule**
  - `DocumentsController` (POST/GET/DELETE de /documents, download e versões)
  - `DocumentsService` (orquestra o fluxo hash → crypto → storage → blockchain, com rollback)
- **VerificationModule** — `VerifyController` (POST /documents/verify privado; GET /verify/public/:hash público, 30 req/min) e `VerificationAttemptService`
- **SharingModule** *(v1.3)* — `SharingController` (POST /documents/:id/share) e `SharingService` (orquestra descriptografia, PDF e e-mail, com limite por hora)
- **PdfModule** *(v1.3)* — `PdfService` (comprovante PDF com pdfkit e QR code)
- **MailerModule** *(v1.3)* — `MailerService` (envio SMTP com nodemailer)
- **AuditModule** — `AuditLogService` (trilha de auditoria)
- **HealthModule** — `GET /health` (banco + blockchain)
- **MetricsModule** *(v1.3)* — `GET /metrics` (prom-client) e middleware que mede todas as requisições
- **ApiKeysModule** *(v1.3)* — `ApiKeysController` (POST/GET/DELETE /api-keys, só com login), `ApiKeysService` (geração, hash, validação, revogação) e `JwtOrApiKeyGuard`
- **CryptoService** (provider interno)
  - `hashFile(buffer)` → SHA-256
  - `encrypt(buffer)` / `decrypt(ciphertext, iv, authTag)` → AES-256-GCM
- **StorageModule**
  - `IStorageService` (interface)
  - `LocalStorageService` (implementação filesystem em `/uploads`)
- **BlockchainModule**
  - `BlockchainService` (Ethers.js: `registerDocument`, `verifyDocument`, `isRegistered`)
- **PrismaModule (global)**
  - `PrismaService` (singleton do cliente Prisma)
- **Infraestrutura transversal**
  - `AllExceptionsFilter` (filtro global de erros, sem stack trace para o cliente)
  - `RequestContextInterceptor` (IP e User-Agent para a auditoria)
  - `ThrottlerGuard` (rate limiting)
  - `SwaggerModule` (documentação OpenAPI)

![Diagrama C4 Nível 3 — Componentes internos do container docchain-api](<artefatos_visuais/10. C4 — Nível 3 (Componentes do docchain-api).png>)

---

## 5.2 Modelo de Dados

O DocChain utiliza **PostgreSQL** com **seis entidades** (gerenciadas via Prisma ORM, schema em `docchain-api/prisma/schema.prisma` e migrations versionadas em `docchain-api/prisma/migrations/`): quatro entidades de domínio (`User`, `Document`, `DocumentShare`, `ApiKey`) e duas entidades operacionais para compliance e analytics (`AuditLog`, `VerificationAttempt`).

**Entidade User:**

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| email | TEXT | UNIQUE, NOT NULL |
| passwordHash | TEXT | NOT NULL (hash bcrypt) |
| name | TEXT | NULLABLE |
| createdAt | TIMESTAMP | NOT NULL, default now() |
| updatedAt | TIMESTAMP | NOT NULL, auto-updated |

**Entidade Document:**

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| userId | UUID | FK → User.id, NOT NULL, INDEX |
| fileName | TEXT | NOT NULL |
| mimeType | TEXT | NOT NULL |
| fileSize | INTEGER | NOT NULL (bytes) |
| hash | TEXT (64 hex) | UNIQUE, NOT NULL, INDEX |
| hashAlgorithm | TEXT | default 'SHA-256' |
| storageType | ENUM (LOCAL, IPFS) | default LOCAL |
| storageRef | TEXT | NULLABLE (preenchido após gravar o arquivo cifrado) |
| encryptionIv | TEXT (base64) | NULLABLE (preenchido após a criptografia) |
| encryptionAuthTag | TEXT (base64) | NULLABLE (preenchido após a criptografia) |
| txHash | TEXT | NULLABLE |
| network | TEXT | default 'sepolia' |
| walletAddress | TEXT | NULLABLE |
| blockNumber | INTEGER | NULLABLE |
| status | ENUM (PENDING, PROCESSING, CONFIRMED, FAILED) | default PENDING, INDEX |
| errorMessage | TEXT | NULLABLE (motivo da falha) |
| uploadedAt | TIMESTAMP | NOT NULL, default now() |
| confirmedAt | TIMESTAMP | NULLABLE |
| updatedAt | TIMESTAMP | NOT NULL, auto-updated |
| deletedAt | TIMESTAMP | NULLABLE, INDEX (soft-delete) |
| previousDocumentId | UUID | FK → Document.id, NULLABLE, INDEX *(v1.3 — versão anterior)* |

**Entidade DocumentShare** *(nova na v1.3)*:

Registro de cada compartilhamento por e-mail.

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| documentId | UUID | FK → Document.id, NOT NULL, INDEX |
| sharedByUserId | UUID | FK → User.id, NOT NULL, INDEX |
| sharedWithEmail | TEXT | NOT NULL, INDEX |
| message | VARCHAR(500) | NULLABLE |
| comprovanteHash | TEXT | NOT NULL — SHA-256 do PDF gerado |
| sentAt | TIMESTAMP | NOT NULL, default now(), INDEX (base do limite por hora) |
| verificationCount | INTEGER | default 0 |

**Entidade ApiKey** *(nova na v1.3)*:

Chaves de API para integração. A chave completa nunca é armazenada.

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| userId | UUID | FK → User.id, NOT NULL, INDEX, ON DELETE CASCADE |
| name | VARCHAR(60) | NOT NULL |
| prefix | VARCHAR(16) | NOT NULL — parte visível (`dc_live_` + 4 caracteres) |
| keyHash | TEXT | UNIQUE, NOT NULL — SHA-256 da chave |
| lastUsedAt | TIMESTAMP | NULLABLE |
| createdAt | TIMESTAMP | NOT NULL, default now() |
| revokedAt | TIMESTAMP | NULLABLE — preenchido na revogação |

**Entidade AuditLog:**

Trilha de auditoria das ações sensíveis dos usuários — atende requisitos de **compliance LGPD** (rastreabilidade) e permite investigação de incidentes de segurança.

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| userId | UUID | FK → User.id, NULLABLE (NULL para ações públicas), INDEX |
| action | ENUM (LOGIN, LOGOUT, REGISTER, UPLOAD, DOWNLOAD, DELETE, VERIFY_PUBLIC, VERIFY_PRIVATE, SHARE, API_KEY_CREATE, API_KEY_REVOKE) | NOT NULL, INDEX |
| resourceType | VARCHAR(50) | NULLABLE — "document", "user" etc. |
| resourceId | UUID | NULLABLE — ID do recurso afetado |
| ipAddress | VARCHAR(45) | NULLABLE — IPv4 ou IPv6 |
| userAgent | VARCHAR(500) | NULLABLE |
| metadata | JSONB | NULLABLE — dados específicos da ação (ex: { fileName, hash }) |
| createdAt | TIMESTAMP | NOT NULL, default now(), INDEX |

**Entidade VerificationAttempt:**

Log de toda tentativa de verificação (pública via `/verify` ou privada via dashboard). Usado para **analytics de uso** do produto, **anti-abuso** (rate limiting baseado em IP) e demonstração de aderência real do mercado.

| Atributo | Tipo | Restrições |
|---|---|---|
| id | UUID | PK |
| hash | VARCHAR(64) | NOT NULL — SHA-256 consultado, INDEX |
| found | BOOLEAN | NOT NULL — true se hash existe on-chain |
| documentId | UUID | FK → Document.id, NULLABLE, INDEX |
| userId | UUID | FK → User.id, NULLABLE (NULL para verificação pública) |
| source | ENUM (PUBLIC, PRIVATE) | NOT NULL, default PUBLIC |
| ipAddress | VARCHAR(45) | NULLABLE |
| userAgent | VARCHAR(500) | NULLABLE |
| createdAt | TIMESTAMP | NOT NULL, default now(), INDEX |

**Relacionamentos:**
- Um **User** possui **muitos Documents** (1:N)
- Um **Document** pertence a exatamente um **User**
- Um **User** gera **muitos AuditLogs** (1:N, cascade SET NULL no delete do user)
- Um **User** gera **muitas VerificationAttempts privadas** (1:N, cascade SET NULL)
- Um **Document** pode ter **muitas VerificationAttempts** associadas (1:N, cascade SET NULL)
- Um **Document** pode ter **muitas versões seguintes** e no máximo **uma versão anterior** (auto-relacionamento 1:N via `previousDocumentId`) *(v1.3)*
- Um **Document** pode ter **muitos DocumentShares**; um **User** realiza **muitos DocumentShares** (1:N) *(v1.3)*
- Um **User** possui **muitas ApiKeys** (1:N, cascade DELETE na exclusão da conta) *(v1.3)*

> O DER abaixo foi atualizado na v1.3 e reflete o `schema.prisma` entregue (seis tabelas). A entidade `DocumentShare` e o auto-relacionamento de versões foram adicionados pela migration `20260914042404_add_versioning_and_sharing`, e a entidade `ApiKey` pela migration `20261111175738_add_api_keys`.

![Diagrama Entidade-Relacionamento — modelo de dados do DocChain (6 tabelas)](<artefatos_visuais/11. DER (Diagrama Entidade-Relacionamento).png>)

---

## 5.3 Principais Componentes

**Backend (docchain-api):**

- **AuthModule** — Cadastro, login, logout, sessão deslizante e gestão de conta (LGPD)
- **DocumentsModule** — Endpoints REST para upload, listagem, detalhe, download, exclusão e versões
- **VerificationModule** — Verificação privada e pública, com registro de cada tentativa
- **SharingModule, PdfModule, MailerModule** *(v1.3)* — Compartilhamento por e-mail com comprovante PDF e QR code
- **CryptoService** — Hash SHA-256 e criptografia/descriptografia AES-256-GCM
- **StorageModule** — Camada de persistência de arquivos com interface abstrata (futura troca por IPFS sem refactor)
- **BlockchainModule** — Integração com Smart Contract via Ethers.js (`registerDocument`, `verifyDocument`, `isRegistered`), com retry, backoff e RPCs reserva
- **AuditModule** — Trilha de auditoria das ações sensíveis
- **HealthModule e MetricsModule** *(v1.3)* — Saúde do sistema e métricas Prometheus
- **ApiKeysModule** *(v1.3)* — Gestão de chaves de API e o `JwtOrApiKeyGuard`, que aceita login por cookie ou chave nas rotas marcadas com `@AllowApiKey()`
- **PrismaModule** — Acesso a banco PostgreSQL com cliente tipado

**Smart Contract (docchain-contracts):**

- **DocumentRegistry.sol** — Contrato com mapping `bytes32 -> DocumentRecord`, funções `registerDocument`, `verifyDocument`, `isRegistered`, evento `DocumentRegistered`

**Frontend (docchain-web):**

- **App Router (Next.js 16)** — Rotas públicas (`/`, `/login`, `/register`, `/verify`, `/verify/[hash]`, `/termos`, `/privacidade`) e privadas (`/dashboard`, `/upload`, `/documents/[id]`, `/conta`, `/integracao`)
- **Proxy de Autenticação (`proxy.ts`, antigo middleware do Next.js)** — Protege rotas privadas verificando a presença do cookie `access_token` na requisição (`request.cookies.get('access_token')`); se ausente, redireciona para `/login`. A validação criptográfica do JWT é responsabilidade do backend — o proxy apenas guarda o roteamento.
- **Zustand Store** — Estado global do usuário logado (id, email, name) hidratado a partir de `GET /auth/me` após o login; **não armazena o JWT**, pois o token vive somente no cookie httpOnly.
- **API Client (axios)** — Instância única configurada com `withCredentials: true` para que o navegador envie o cookie `access_token` automaticamente; interceptor de resposta trata `401` redirecionando para `/login`.
- **Componentes UI** — DocumentTable, StatusBadge, StatCard, UploadDropzone, UploadProgress, PublicVerify, ShareDialog, VersionsCard, VerifyIntegrityCard, RetryCard

**Infraestrutura:**

- **Docker Compose (desenvolvimento)** — `docker-compose.yml` na raiz sobe PostgreSQL, API, Web, Prometheus e Grafana em um único comando
- **Docker Compose (produção)** *(v1.3)* — `deploy/docker-compose.prod.yml` com as imagens publicadas no GitHub Container Registry, Caddy como proxy reverso HTTPS e o mesmo monitoramento
- **Volumes persistentes** — banco, arquivos criptografados, Prometheus e Grafana
- **CI/CD** *(v1.3)* — GitHub Actions (`.github/workflows/ci.yml` e `cd.yml`), descritos na seção 7.3

---

## 5.4 Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Smart Contracts | Solidity 0.8.24 + Hardhat 2.29 | Linguagem padrão de Ethereum; Hardhat oferece ambiente de teste, deploy e console interativo |
| Blockchain | Ethereum Sepolia Testnet | Testnet gratuita, ampla documentação, suporte a Ethers.js e Etherscan |
| Lib Blockchain | Ethers.js v6 | API moderna, melhor TypeScript, BigInt nativo, bundle menor que web3.js |
| Backend | NestJS 11 + TypeScript | Arquitetura modular, DI nativa, integração com Passport/JWT/Swagger/Throttler |
| ORM | Prisma 6 | Schema declarativo como documentação viva, migrations automáticas, cliente totalmente tipado |
| Banco | PostgreSQL 16 | Relacional robusto, suporte a UUID, índices avançados, padrão da indústria |
| Autenticação | bcrypt + JWT (Passport) | bcrypt para hashing de senha; JWT stateless para escalabilidade horizontal |
| Upload | Multer (memoryStorage) | Padrão do NestJS; processamento em memória sem persistência temporária |
| Criptografia | Node.js crypto (SHA-256 + AES-256-GCM) | Nativo, sem dependência externa, padrão da indústria |
| Validação | class-validator + Joi | class-validator para DTOs; Joi para validar env vars |
| Documentação API | Swagger / OpenAPI | Documentação automática a partir de decorators NestJS |
| Frontend | Next.js 16 (App Router) + React 19 + TypeScript | Server Components, SSR/CSR híbrido, build `standalone` para Docker |
| Estilização | Tailwind CSS 4 + shadcn/ui | Utility-first; shadcn fornece componentes acessíveis customizáveis |
| Estado global | Zustand 5 | Boilerplate mínimo, hook-based, ideal para auth state |
| HTTP Client | axios | `withCredentials: true` propaga automaticamente o cookie httpOnly da sessão; interceptors centralizam o tratamento de `401` (logout + redirect) |
| Upload UI | react-dropzone | Drag-and-drop com validação de tipo e tamanho |
| Notificações | sonner | Toasts modernos e acessíveis |
| E-mail e PDF *(v1.3)* | nodemailer + pdfkit + qrcode | Envio SMTP (Resend) e geração do comprovante com QR code no servidor |
| Testes | Jest (API), Vitest + Testing Library (Web), Hardhat Toolbox (contrato) | Unitários e E2E (API com Postgres real e blockchain local Hardhat) |
| Infraestrutura | Docker + Docker Compose | Ambiente reproduzível; "docker compose up" sobe tudo |
| Proxy reverso *(v1.3)* | Caddy 2 | HTTPS automático (Let's Encrypt) e roteamento por caminho no mesmo domínio |
| Monitoramento *(v1.3)* | prom-client + Prometheus + Grafana | Métricas da API, painel provisionado como código e regras de alerta |
| CI/CD *(v1.3)* | GitHub Actions + GitHub Container Registry | Pipeline de testes e análise em todo push/PR; entrega contínua disparada pelo merge na `main`, que publica as imagens e atualiza a produção sem passos manuais |
| Qualidade *(v1.3)* | SonarCloud + ESLint + Dependabot + npm audit | Análise estática com Quality Gate, padrão de código e atualização de dependências |
| Versionamento | Git + GitHub | Versionamento distribuído, pull requests e branch protection |

**Justificativas-chave:**

- **NestJS x Express puro:** NestJS impõe estrutura modular (modules, controllers, services, providers) e já integra IoC, Swagger, Throttler e Passport — economiza tempo e mantém o código organizado em um projeto acadêmico.
- **Prisma x TypeORM:** Prisma tem melhor migration story, schema único como fonte de verdade e cliente totalmente tipado, reduzindo bugs em tempo de execução.
- **Sepolia x Mainnet:** Sepolia é gratuita e tem a mesma arquitetura técnica da mainnet — ideal para TCC. Migração futura para mainnet ou L2 (Polygon, Arbitrum) é direta.
- **AES-256-GCM x AES-CBC:** GCM é autenticado (authTag detecta adulteração em repouso), consolidado como padrão moderno.
- **Hash do arquivo original x Hash do criptografado:** Hashear o arquivo original permite verificação pública sem necessidade de descriptografar — essencial para o caso de uso `/verify` e para a propriedade de "prova pública".

---

# 6. Segurança e Privacidade

A segurança é um requisito de primeira classe no DocChain, pois o produto manipula documentos sensíveis e gera provas públicas de autenticidade. Esta seção descreve as defesas adotadas contra as principais classes de ameaças (OWASP Top 10 2021), o modelo de autenticação e autorização, a estratégia de criptografia e o tratamento de dados pessoais sob a Lei Geral de Proteção de Dados (LGPD).

---

## 6.1 Proteção contra OWASP Top 10 (2021)

Cada item abaixo lista a ameaça, a forma como ela se aplicaria ao DocChain e a mitigação implementada:

| # | Ameaça (OWASP 2021) | Aplicação ao DocChain | Mitigação Adotada |
|---|---|---|---|
| **A01** | Broken Access Control | Usuário A consultar/baixar documento do usuário B | Middleware JWT em todas as rotas privadas + verificação `document.userId === request.user.id` no service antes de qualquer operação (download, delete, detalhe) |
| **A02** | Cryptographic Failures | Senha em texto, payload no arquivo legível em repouso, segredos no repositório | bcrypt (cost factor 12) para senha; AES-256-GCM com IV aleatório por arquivo + authTag; segredos via `.env` validado por Joi; `.env` no `.gitignore` |
| **A03** | Injection | SQL injection via parâmetros, XSS em campos exibidos no dashboard | Prisma ORM (queries parametrizadas, sem string concat); React/Next.js escapa output por padrão; `class-validator` valida todos os DTOs |
| **A04** | Insecure Design | Reuso de IV de criptografia, registro do hash do arquivo cifrado (não permite verificação pública) | Decisão arquitetural de hashear o arquivo **original** + gerar IV criptograficamente aleatório por upload (vide seção 5.4) |
| **A05** | Security Misconfiguration | CORS aberto, debug em produção, env mal validado | CORS restrito ao domínio do frontend (whitelist via `@nestjs/config`); `Joi` valida todas as variáveis de ambiente no bootstrap; `NODE_ENV=production` desabilita stack traces detalhados no `AllExceptionsFilter` |
| **A06** | Vulnerable & Outdated Components | Dependências com CVEs conhecidos | `npm audit` nos três projetos como check obrigatório do pipeline GitHub Actions; Dependabot habilitado (npm e GitHub Actions); análise estática no SonarCloud com Quality Gate; versões com caret (`^`) e `package-lock.json` versionado |
| **A07** | Identification & Authentication Failures | Força bruta em `/auth/login`, sessões eternas | Rate limit via `@nestjs/throttler` aplicado globalmente; expiração curta do access token JWT (`JWT_EXPIRES_IN=15m`); senha mínima de 8 caracteres validada pelo `LoginDto`/`RegisterDto` via `class-validator` |
| **A08** | Software & Data Integrity Failures | Adulteração do arquivo cifrado em disco; transação on-chain falsificada | `authTag` do AES-GCM detecta qualquer adulteração ao descriptografar (lança erro); transação na Sepolia é assinada pela wallet do servidor e verificável publicamente via `txHash` no Etherscan |
| **A09** | Security Logging & Monitoring Failures | Falta de trilha de auditoria para incidentes | Entidade `AuditLog` registra ações sensíveis (LOGIN, LOGOUT, REGISTER, UPLOAD, DOWNLOAD, DELETE, VERIFY_PUBLIC, VERIFY_PRIVATE, SHARE, API_KEY_CREATE, API_KEY_REVOKE); `VerificationAttempt` registra consultas; logger nativo do NestJS emitindo para stdout (capturado pelo Docker); *(v1.3)* métricas Prometheus com alertas para API fora do ar, taxa de erro elevada, lentidão e documentos com falha |
| **A10** | Server-Side Request Forgery (SSRF) | Backend buscando recurso externo a partir de input do usuário | DocChain não aceita URLs do usuário em nenhum endpoint — apenas upload binário via Multer (`memoryStorage`); comunicação com Sepolia usa `RPC_URL` configurada via env, nunca input do usuário |

---

## 6.2 Autenticação e Autorização

**Autenticação (quem é o usuário):**

- **Cadastro (`POST /auth/register`):** senha trafega via HTTPS, é validada por `RegisterDto` (mínimo 8 caracteres via `@MinLength(8)`) e armazenada como hash **bcrypt** (cost factor recomendado de 12 — ≈ 250 ms por verificação no hardware-alvo).
- **Login (`POST /auth/login`):** credenciais validadas contra o hash; em caso de sucesso, o backend emite um **access token JWT** (algoritmo `HS256`, segredo em `JWT_SECRET`, expiração definida por `JWT_EXPIRES_IN=15m`) e o entrega ao navegador **exclusivamente** em um cookie httpOnly. O token **não trafega no corpo da resposta**, eliminando qualquer acesso via JavaScript.
- **Transporte do token (cookie httpOnly):** a resposta de login carrega o cabeçalho `Set-Cookie: access_token=<jwt>; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=900`. Cada atributo é uma defesa explícita:
  - `HttpOnly` — impede que qualquer script no frontend leia o cookie (defesa contra XSS roubando a sessão, OWASP A03/A07).
  - `Secure` — o cookie só é enviado sobre TLS, nunca em requisições HTTP texto-claro.
  - `SameSite=Lax` — o navegador não anexa o cookie em requisições cross-site iniciadas por outros domínios (mitigação primária de CSRF para fluxos `POST`/`PUT`/`DELETE`); requisições same-site (a aplicação DocChain consumindo a própria API) continuam funcionando.
  - `Path=/` — válido para toda a superfície da API.
  - `Max-Age=900` — alinhado ao TTL do JWT (15 min); quando o JWT expira, o cookie também expira no navegador, evitando estado divergente.
  - `Secure` é ativado quando `NODE_ENV=production`; em desenvolvimento local (HTTP) fica desligado para permitir o teste.
- **Sessão deslizante** *(v1.3)*: o `SessionRenewalInterceptor` emite um novo token (e um novo cookie) quando uma requisição autenticada chega com o token além da metade da validade. Usuários ativos não são desconectados; sessões ociosas expiram em 15 minutos.
- **Logout (`POST /auth/logout`):** o backend responde com `Set-Cookie: access_token=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`, removendo o cookie no navegador imediatamente.
- **Estratégia de validação:** `JwtStrategy` (Passport) usa um `cookieExtractor` customizado — `(req) => req?.cookies?.access_token ?? null` — em vez do extractor padrão `ExtractJwt.fromAuthHeaderAsBearerToken()`. O `JwtAuthGuard` valida assinatura e expiração e popula `request.user` com o payload (`{ sub: userId, email }`). O backend habilita `cookie-parser` no bootstrap (`app.use(cookieParser())`).
- **CORS:** a configuração CORS do NestJS define `credentials: true` e `origin` restrito ao domínio do frontend — sem essa combinação o navegador descarta o cookie. Wildcard `*` é incompatível com `credentials: true` (regra da spec) e está explicitamente proibido.
- **Por que cookie httpOnly em vez de `Authorization: Bearer`:** as duas abordagens foram avaliadas. `Bearer` exigiria armazenar o token em memória JavaScript (vulnerável a XSS) ou em `localStorage` (idem); cookie httpOnly remove esse vetor por design. A contrapartida — CSRF — é mitigada por `SameSite=Lax` no MVP, suficiente para o cenário de uso same-site (web e API hospedados sob o mesmo domínio-pai). Caso futuras integrações exijam clientes terceiros, a evolução prevista é introduzir CSRF token rotativo (double-submit), sem reverter para `Bearer`.

**Autorização (o que o usuário pode fazer):**

- **Guard nas rotas privadas:** decorator `@UseGuards(JwtAuthGuard)` aplicado em todos os controllers privados (Documents); rotas públicas (`POST /auth/register`, `POST /auth/login`, `GET /verify/public/:hash`, `GET /health`) ficam sem o guard explicitamente.
- **Ownership check:** o `DocumentsService` recebe `userId` (obtido via decorator `@CurrentUser()`) e aplica `WHERE userId = :userId` em toda query do Prisma — garante que um usuário nunca enxergue documentos de outro, mesmo conhecendo o `id` UUID do recurso. Tentativa de acessar documento alheio retorna `404` (não `403`), evitando vazamento de existência.
- **Chaves de API** *(v1.3)*: o `JwtOrApiKeyGuard` substitui o `JwtAuthGuard` no `DocumentsController`. Sem o header `X-API-Key`, o comportamento é o login por cookie. Com o header, a chave é validada pelo hash SHA-256 (busca por índice único) e só é aceita nas rotas marcadas com `@AllowApiKey()` (enviar, listar e consultar documentos); nas demais, a resposta é `403`. A chave tem 192 bits de entropia, o que torna o SHA-256 suficiente (ao contrário de senhas, não há risco de dicionário) e permite a busca direta pelo hash. Como a chave trafega em header e não em cookie, ela não é enviada automaticamente pelo navegador, o que elimina o vetor de CSRF para essas requisições.
- **Princípio do menor privilégio:** a wallet do servidor (que assina transações on-chain) recebe apenas o ETH de Sepolia necessário para a operação esperada; sua chave privada (`PRIVATE_KEY`) reside em variável de ambiente segregada, nunca no banco, nunca no código, nunca em commits.

**Verificação pública (sem autenticação):**

- Endpoint `GET /verify/public/:hash` aceita um hash SHA-256 (64 hex chars) como parâmetro de rota e responde se o documento existe on-chain. **Não retorna metadados privados** (`fileName`, dono, conteúdo) — apenas `{ exists, documentHash, storageRef, registeredBy, timestamp }`, todos lidos do próprio contrato. O registro é feito em `VerificationAttempt` apenas para analytics e anti-abuso, sem associar a um usuário (`userId = NULL` quando `source = PUBLIC`).

---

## 6.3 Criptografia de Dados Sensíveis

A estratégia de criptografia atua em **três camadas**:

**1) Em trânsito:**
- **HTTPS obrigatório** entre browser ↔ web ↔ api em produção (TLS 1.2+).
- O JWT trafega exclusivamente no cookie `access_token` (atributos `HttpOnly`, `Secure`, `SameSite=Lax`, `Max-Age=900`), protegido pelo TLS — nunca em query string, nunca em corpo de resposta, nunca em log de acesso. O atributo `Secure` garante que o navegador recuse enviar o cookie sobre HTTP texto-claro.

**2) Em repouso (arquivo):**
- Antes de gravar em disco, o backend calcula `SHA-256(originalBuffer)` (módulo `crypto` nativo do Node.js) e **só então** criptografa o conteúdo com **AES-256-GCM**:
  - Chave: 32 bytes carregados de `ENCRYPTION_KEY` (hex de 64 caracteres, gerado uma única vez via `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`), validada por `Joi` na inicialização — falha rápido se ausente ou malformada.
  - IV (Initialization Vector): 12 bytes gerados via `crypto.randomBytes(12)` por upload — **nunca reutilizado** entre arquivos diferentes (reuso de IV em GCM é falha catastrófica que quebra a confidencialidade).
  - `authTag`: 16 bytes gerados pelo modo GCM e persistidos na coluna `Document.encryptionAuthTag`. Sua verificação no momento da descriptografia detecta qualquer adulteração do arquivo cifrado em disco (defesa A08) — se o arquivo for modificado, o `decipher.final()` lança erro.
- Arquivo cifrado salvo em `${UPLOAD_DIR}/{hash}.enc` (volume Docker persistente, fora do diretório do código).

**3) Em repouso (banco de dados):**
- **Senhas:** bcrypt com cost factor 12.
- **Tokens JWT:** não persistidos no banco; são stateless, expiram em 15 minutos e residem apenas no cookie httpOnly do navegador — não há tabela de sessão para vazar e o JavaScript do frontend nunca acessa o token.
- **Campos de PII (`email`, `name`):** armazenados em texto na tabela `User` no MVP — decisão consciente, pois (a) precisam ser indexáveis (`email UNIQUE`) e pesquisáveis para login, e (b) o vetor de ataque é o acesso ao banco, que é mitigado por isolamento de rede Docker e credenciais segregadas (`DATABASE_URL` apenas no `.env` do container API).
- **Segredos de aplicação (`JWT_SECRET`, `ENCRYPTION_KEY`, `PRIVATE_KEY`):** vivem **exclusivamente** em variáveis de ambiente; o arquivo `.env` está no `.gitignore` desde o commit inicial, e o `.env.example` (commitado) contém apenas placeholders.

**Por que hashear o arquivo original e não o cifrado:**

Esta é a decisão de segurança mais importante do projeto. O hash registrado na blockchain é do **arquivo claro**, o que permite a **verificação pública sem necessidade de descriptografar nada** — o verificador faz upload do arquivo que possui, o servidor calcula o SHA-256 e compara com o que está on-chain. Hashear o cifrado tornaria a verificação pública impossível, pois cada nova criptografia geraria um IV diferente e portanto um ciphertext diferente, com hash diferente.

---

## 6.4 Privacidade e LGPD

O DocChain coleta o mínimo de dados pessoais necessários para autenticação e auditoria, e oferece controles compatíveis com a Lei nº 13.709/2018 (LGPD).

**Dados pessoais coletados:**

| Categoria | Campo | Origem | Finalidade | Base Legal (LGPD) |
|---|---|---|---|---|
| Identificação | `User.email` | cadastro | autenticação, recuperação de conta, notificações operacionais | Execução de contrato (Art. 7º, V) |
| Identificação | `User.name` | cadastro | personalização da interface | Execução de contrato (Art. 7º, V) |
| Segurança | `User.passwordHash` | cadastro (derivado) | autenticação | Execução de contrato (Art. 7º, V) |
| Operacional | `AuditLog.ipAddress`, `userAgent` | requisição HTTP | trilha de auditoria, investigação de incidentes | Legítimo interesse (Art. 7º, IX) e cumprimento de obrigação legal de segurança (Art. 7º, II) |
| Operacional | `VerificationAttempt.ipAddress`, `userAgent` | requisição HTTP | anti-abuso, rate limit, analytics agregadas | Legítimo interesse (Art. 7º, IX) |
| Conteúdo | Arquivos enviados pelo usuário | upload | registro documental — pertencem ao titular | Execução de contrato + responsabilidade do titular sobre o conteúdo |

**Dados que NÃO são coletados:** CPF, telefone, endereço físico, dados financeiros, biometria — o produto não os requisita em nenhum fluxo.

**Como os dados são armazenados:**

- Banco PostgreSQL isolado em rede Docker, acessível apenas pela API.
- Arquivos cifrados (AES-256-GCM) em volume persistente.
- Logs de auditoria contêm apenas IP e User-Agent (não conteúdo do arquivo).
- Backup do banco fora do escopo do MVP acadêmico; em produção real, o backup deve ser criptografado e ter política de retenção compatível com LGPD.

**Direitos do titular (Art. 18 LGPD) — como exercer:**

Os direitos do titular previstos no Art. 18 são atendidos pelos endpoints de gestão de conta do `AuthModule` (`AccountService`), disponíveis na tela **Minha conta** (`/conta`) do frontend:

| Direito (Art. 18) | Implementação | Status |
|---|---|---|
| **Confirmação e acesso aos dados** | `GET /documents` lista os documentos do usuário autenticado; `GET /auth/me` retorna `User` (id, email, name, createdAt) | Implementado |
| **Correção** | `PATCH /auth/me` permite alterar `name` (e-mail é imutável após cadastro para preservar integridade da chave única) | Implementado |
| **Eliminação / anonimização** | `DELETE /auth/me`, com confirmação de senha: (a) remove os arquivos cifrados do storage, (b) remove os compartilhamentos e os documentos, (c) anonimiza `AuditLog` (`userId = NULL`, `metadata` removida) e `VerificationAttempt` (`userId = NULL`, `documentId = NULL`), preservando o registro operacional sem vínculo pessoal, (d) remove o `User` — as etapas (b) a (d) ocorrem em uma única transação no banco | Implementado |
| **Portabilidade** | `GET /auth/me/export` retorna JSON com `User`, lista de `Document` (metadados, `hash`, `txHash`, datas), compartilhamentos e chaves de API (nome, prefixo e datas, sem o hash) | Implementado |
| **Informação sobre compartilhamento** | Não há analytics externos, ad networks ou processadores de pagamento. Dados que saem do sistema: (1) o `hash` SHA-256 enviado à Sepolia, que não identifica o titular; (2) *(v1.3)* ao usar o compartilhamento, o e-mail do destinatário, a mensagem opcional, o arquivo e o comprovante são entregues ao provedor de e-mail (Resend), que atua como **operador** apenas para a entrega da mensagem. O compartilhamento é sempre uma ação explícita do titular | Atendido e informado na Política de Privacidade (`/privacidade`) |
| **Revogação de consentimento** | Equivale à eliminação de conta (`DELETE /auth/me`) | Implementado |

O sistema também disponibiliza **Termos de Uso** (`/termos`) e **Política de Privacidade** (`/privacidade`) públicos.

**O dado imutável on-chain:**

Há um ponto de atenção legal importante: o hash SHA-256 e o `walletAddress` do servidor são gravados em uma blockchain pública (Sepolia) e **não podem ser deletados**. Mitigações:

- O hash é uma **função de mão única** — não permite reconstruir o documento original.
- O `walletAddress` é o da **wallet do servidor DocChain**, não do usuário final — portanto on-chain não há PII do usuário.
- O vínculo "este hash pertence ao usuário X" existe **apenas no banco off-chain**, e é eliminado quando o usuário solicita remoção da conta. Após o `DELETE /auth/me`, o registro on-chain permanece, mas torna-se um hash órfão sem associação pessoal recuperável.

Esta arquitetura é coerente com a recomendação da ANPD de que dados imutáveis em blockchain devem ser limitados a referências não-identificantes (hashes, endereços de wallet do operador), preservando-se a possibilidade de rompimento do vínculo identificador na camada off-chain.

---

# 7. Planejamento do Projeto

O desenvolvimento do DocChain foi organizado em fases sequenciais, cada uma entregando um incremento testável e auditável. Na v1.3, a tabela registra as datas **planejadas** (v1.2) e as **realizadas**, e inclui o marco de qualidade e DevOps exigido pelo PAC Extensionista VIII. O acompanhamento detalhado está em `planning/ROADMAP.md`.

## 7.1 Marcos do Projeto

| Marco | Descrição | Entregáveis | Planejado (v1.2) | Realizado |
|---|---|---|---|---|
| **M0 — Setup e Infraestrutura** | Bootstrap dos três projetos (`docchain-contracts`, `docchain-api`, `docchain-web`), Docker Compose com PostgreSQL e `.env` de exemplo. | 3 projetos inicializados, `docker compose up` saudável | 2026-05-22 | **2026-05-22** (o CI foi entregue no M5) |
| **M1 — Smart Contract** | `DocumentRegistry.sol`, suíte de testes Hardhat, deploy na Sepolia e verificação no Etherscan. | Contrato implantado e verificado, 100% de cobertura | 2026-07-05 | **2026-08-12** |
| **M2 — Backend (API)** | Módulos de autenticação, documentos, criptografia, storage, blockchain e banco; Swagger; testes. Incluiu as extensões de compartilhamento e versionamento (feedback da NP1). | API funcional, Swagger em `/api/docs`, cobertura acima de 75% | 2026-08-09 | **2026-09-17** |
| **M3 — Frontend (Web)** | Telas públicas e privadas, verificação pública, detalhe com compartilhamento e versões, Minha conta (LGPD), landing page. | Fluxo ponta a ponta funcionando | 2026-09-06 | **2026-10-13** |
| **M4 — Integração e Documentação** | Docker Compose unificado, seed da conta de demonstração, READMEs, Wiki e revisão da RFC (v1.3). | Repositório pronto para clone-and-run, documentação fechada | 2026-10-04 | **2026-11-03** (RFC 1.3 em 11/2026) |
| **M5 — Qualidade e DevOps (PAC VIII)** *(novo na v1.3)* | CI com testes, cobertura, E2E, Docker, npm audit e SonarCloud; CD com GHCR e atualização automática do servidor a cada merge; monitoramento com Prometheus e Grafana; branch protection. | 10 checks obrigatórios na `main`, Quality Gate aprovado, painel de monitoramento | — | **2026-11-03** |
| **M6 — Hospedagem pública** *(novo na v1.3)* | VPS com Docker Compose de produção, Caddy com HTTPS e CD apontando para o servidor. | Aplicação pública e estável em <https://docchain.tech> | — | **2026-11-17** |
| **Entrega final, prova de autoria e Poster + Demo Day** | Entrega do software em release e evidências do PAC VIII; prova de autoria; apresentação pública. | Release, pôster com QR code, apresentação | 2026-12 | Entrega 30/11/2026; Demo Day 10, 15 ou 16/12/2026 |

> **Desvios de cronograma:** os marcos M1–M4 atrasaram entre 4 e 6 semanas em relação ao plano da v1.2, principalmente pela incorporação do escopo de compartilhamento e versionamento (feedback da validação extensionista) e pela inclusão do marco M5 de qualidade e DevOps. O "deploy preview na Vercel" previsto no M3 da v1.2 foi descartado: o Playbook da disciplina não permite hospedagem em plataformas apenas de frontend, e a hospedagem passou a ser uma VPS com a stack completa (M6).

## 7.2 Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Falha de deploy na Sepolia por esgotamento de ETH faucet | Média | Alto (bloqueia M1) | Solicitar ETH em múltiplos faucets (Alchemy, Infura, PoW) com antecedência; manter saldo ≥ 0.5 ETH testnet |
| Bug crítico de criptografia identificado tardiamente | Baixa | Muito Alto (perda de dados) | Testes unitários cobrindo ciclo encrypt → decrypt → hash desde o início; revisão pelo orientador em M2 |
| Atraso na fase de frontend por escopo subestimado | Média | Médio | Telas mais simples (login, cadastro, verify) priorizadas; shadcn/ui reduz custo de componentes |
| Indisponibilidade do provider RPC (Infura/Alchemy) | Baixa | Médio | Implementado: até 3 tentativas com backoff (0, 500 e 1500 ms) e rotação para RPCs reserva (`RPC_FALLBACK_URLS`) na `BlockchainService`; reverts do contrato e o envio da transação não são repetidos |
| Conflito de cronograma com outras disciplinas no semestre | Alta | Médio | Buffer de ~10 dias entre M4 e a banca; commits frequentes para evitar perda de contexto |
| Restrições de cota e capacidade em nuvem para conta de estudante *(v1.3, ocorrido)* | Alta | Médio | A Azure for Students não ofereceu VM de baixo custo nas regiões permitidas; a hospedagem migrou para VPS (Hostinger), sem mudança no código porque o deploy é baseado em Docker Compose genérico |
| Perda da chave de criptografia em produção *(v1.3)* | Baixa | Muito Alto | `ENCRYPTION_KEY` guardada fora do servidor; sem ela os arquivos cifrados não podem ser recuperados |

## 7.3 Integração e Entrega Contínuas *(novo na v1.3)*

**CI (`.github/workflows/ci.yml`)** — executa em todo push e pull request:

1. **Contracts:** testes Hardhat do `DocumentRegistry.sol`.
2. **API:** lint (bloqueante) e testes Jest com cobertura; abaixo de 75% o job falha.
3. **Web:** lint e testes Vitest com cobertura; abaixo de 50% o job falha (o dobro da meta de 25% da linha Web Apps).
4. **E2E:** sobe um nó Hardhat local, implanta o contrato, aplica as migrations em um PostgreSQL real e executa os testes ponta a ponta da API.
5. **Docker:** build das imagens da API e do Web, smoke test e validação dos arquivos de compose e do Caddyfile.
6. **SonarCloud:** análise estática com os relatórios de cobertura e Quality Gate.
7. **npm audit:** nos três projetos.

A branch `main` é protegida: merge apenas via pull request e com os 10 checks aprovados.

**CD (`.github/workflows/cd.yml`)** — executa quando o CI conclui com sucesso na `main` (ou manualmente):

1. Build e publicação das imagens no GitHub Container Registry, com as tags `latest` e o SHA curto do commit.
2. Cópia dos arquivos de produção para o servidor e atualização da tag da imagem.
3. `docker compose pull` e `up -d` no servidor, executados pelo próprio pipeline (o GitHub Actions usa uma chave SSH guardada em *secrets* apenas como canal de comunicação com a VPS; não há nenhum acesso ou comando manual no deploy).
4. Verificação de saúde em `https://<domínio>/api/health`.

**Produção:** a aplicação está publicada em <https://docchain.tech>, numa VPS Hostinger KVM 1 (Ubuntu 24.04, datacenter no Brasil), com o Caddy emitindo o certificado HTTPS do Let's Encrypt. O primeiro deploy foi feito pelo próprio CD em 17/11/2026.

**Rollback:** reaplicar a tag do commit anterior no servidor, ou executar o CD manualmente a partir do commit desejado (`deploy/README.md`).

**Resultados medidos (12/2026):** API com 99% de cobertura em linhas e 79% em branches (236 testes em 32 suítes, meta 75%); Web com 67% em linhas (82 testes em 20 arquivos, meta 25%); contrato com 100%; Quality Gate do SonarCloud aprovado, sem vulnerabilidades.

---

# 8. Referências

Lista exclusivamente as fontes efetivamente utilizadas neste documento — normas citadas, ferramentas presentes no `package.json` dos três sub-repositórios, e o modelo institucional adotado.

## 8.1 Normas, Padrões e Legislação (citados nas seções 2, 5 e 6)

- **BRASIL.** Lei nº 13.709, de 14 de agosto de 2018. *Lei Geral de Proteção de Dados Pessoais (LGPD).* Citada na seção 6.4. Disponível em: <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>
- **NIST.** *FIPS PUB 180-4 — Secure Hash Standard (SHS).* Define o algoritmo SHA-256 utilizado para hash do arquivo original (seções 5.4 e 6.3). Disponível em: <https://csrc.nist.gov/pubs/fips/180-4/upd1/final>
- **NIST.** *Special Publication 800-38D — Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC.* Base do AES-256-GCM utilizado para criptografia em repouso (seções 5.4 e 6.3). Disponível em: <https://csrc.nist.gov/pubs/sp/800/38/d/final>
- **IETF.** *RFC 7519 — JSON Web Token (JWT).* Formato de token utilizado na autenticação (seções 5.3 e 6.2). Disponível em: <https://datatracker.ietf.org/doc/html/rfc7519>
- **OWASP Foundation.** *OWASP Top 10 — 2021.* Referencial das 10 ameaças tratadas na seção 6.1. Disponível em: <https://owasp.org/Top10/>

## 8.2 Modelo Arquitetural (citado na seção 5)

- **BROWN, Simon.** *The C4 Model for Visualising Software Architecture.* Base dos diagramas C4 níveis 1, 2 e 3 apresentados na seção 5.1. Disponível em: <https://c4model.com/>

## 8.3 Documentação Oficial das Tecnologias Utilizadas (todas presentes no `package.json` dos repositórios — vide seção 5.4)

- **NestJS 11.** Framework do backend. <https://docs.nestjs.com/>
- **Next.js 16 (App Router).** Framework do frontend. <https://nextjs.org/docs>
- **Prisma 6.** ORM do backend. <https://www.prisma.io/docs>
- **PostgreSQL 16.** Banco relacional. <https://www.postgresql.org/docs/16/>
- **Solidity 0.8.24.** Linguagem do smart contract. <https://docs.soliditylang.org/en/v0.8.24/>
- **Hardhat.** Ambiente de desenvolvimento Ethereum. <https://hardhat.org/docs>
- **Ethers.js v6.** Biblioteca de integração com Ethereum. <https://docs.ethers.org/v6/>
- **bcrypt (Node.js).** Hash de senha. <https://www.npmjs.com/package/bcrypt>
- **Passport (passport-jwt).** Estratégia de autenticação JWT no NestJS. <https://www.passportjs.org/packages/passport-jwt/>
- **Multer.** Middleware de upload multipart. <https://www.npmjs.com/package/multer>
- **class-validator.** Validação declarativa dos DTOs. <https://github.com/typestack/class-validator>
- **Joi.** Validação das variáveis de ambiente. <https://joi.dev/>
- **@nestjs/throttler.** Rate limiting (mitigação A07). <https://docs.nestjs.com/security/rate-limiting>
- **@nestjs/swagger / OpenAPI 3.** Documentação automática da API. <https://docs.nestjs.com/openapi/introduction>
- **Tailwind CSS.** Framework de utilitários CSS. <https://tailwindcss.com/docs>
- **shadcn/ui.** Componentes acessíveis para React. <https://ui.shadcn.com/docs>
- **Zustand.** Estado global do frontend. <https://docs.pmnd.rs/zustand>
- **react-dropzone.** Drag-and-drop de arquivos. <https://react-dropzone.js.org/>
- **sonner.** Toasts/notificações. <https://sonner.emilkowal.ski/>
- **axios.** Cliente HTTP do frontend. <https://axios-http.com/docs/intro>
- **Docker / Docker Compose.** Orquestração local e de produção. <https://docs.docker.com/compose/>
- **Nodemailer** *(v1.3)*. Envio dos e-mails de compartilhamento via SMTP. <https://nodemailer.com/>
- **PDFKit** *(v1.3)*. Geração do comprovante PDF. <https://pdfkit.org/>
- **prom-client** *(v1.3)*. Exposição das métricas da API no formato Prometheus. <https://github.com/siimon/prom-client>
- **Jest** e **Vitest** *(v1.3)*. Testes da API e do frontend. <https://jestjs.io/> · <https://vitest.dev/>

**Infraestrutura, qualidade e monitoramento** *(v1.3)*:

- **Caddy 2.** Proxy reverso com HTTPS automático. <https://caddyserver.com/docs/>
- **Prometheus.** Coleta de métricas e regras de alerta. <https://prometheus.io/docs/>
- **Grafana.** Painel de monitoramento e alertas. <https://grafana.com/docs/grafana/latest/>
- **GitHub Actions** e **GitHub Container Registry.** CI/CD e registro das imagens. <https://docs.github.com/actions>
- **SonarCloud.** Análise estática e Quality Gate. <https://docs.sonarsource.com/sonarqube-cloud/>

## 8.4 Infraestrutura Blockchain Utilizada (seções 5.1 e 5.2)

- **Ethereum Sepolia Testnet.** Rede de testes pública onde o `DocumentRegistry.sol` é implantado. <https://ethereum.org/en/developers/docs/networks/#sepolia>
- **Sepolia Etherscan.** Explorador público de transações usado para verificação independente do `txHash`. <https://sepolia.etherscan.io/>
- **Provider RPC.** Acesso à Sepolia via Alchemy (<https://www.alchemy.com/>) ou Infura (<https://www.infura.io/>), configurado em `RPC_URL`.

## 8.5 Repositório do Projeto

- **Monorepo do TCC:** <https://github.com/cursebearer/Projeto-Portifolio> — contém os três sub-projetos (`docchain-contracts/`, `docchain-api/`, `docchain-web/`), o diretório `planning/` com os 10 documentos de planejamento e o diretório `RFC docs/` com esta RFC e seus artefatos visuais.
- **Wiki do projeto:** <https://github.com/cursebearer/Projeto-Portifolio/wiki>
- **Aplicação em produção:** <https://docchain.tech>
- **Contrato na Sepolia (verificado):** <https://sepolia.etherscan.io/address/0xEC85EB9bE437EeBA80ac1014dFf127615B20B88e#code>

## 8.6 Modelo Institucional Adotado

- **CATÓLICA SC.** *Modelo de RFC — The Portfolio Playbook.* Estrutura de 10 seções seguida por este documento. Disponível em: <https://github.com/CatolicaSC-Portfolio/The-Portfolio-Playbook/blob/main/documentation/RFC/modelo-de-RFC.md>

---

# 9. Apêndices

## Apêndice A — Artefatos Visuais

Todos os diagramas referenciados ao longo desta RFC estão disponíveis em alta resolução na pasta `RFC docs/artefatos_visuais/` do repositório. Na v1.3 os diagramas foram regenerados a partir dos fontes Mermaid em `RFC docs/artefatos_visuais/_mermaid_sources/` para refletir o código entregue; os mockups de UI permanecem os da v1.2.

**Engenharia de Requisitos / Comportamento / UX:**
- `1 - Diagrama de Casos de Uso (UML).png`
- `2 - Diagrama de Sequência — Fluxo Principal.png`
- `3 - Fluxograma — Fluxo Principal.png`
- `4. Fluxograma — Verificação Pública.png`
- `5. Diagrama de Atividade — Erros E01 e E02.png`
- `6. Fluxo de Navegação (entre telas).png`
- `12. Estrutura de Navegação.png` *(novo na v1.2 — sitemap com rotas públicas/protegidas e guarda de cookie)*

**Mockups de UI (telas-chave):**
- `7 - login.png`
- `7 - cadastro.png`
- `7 - dashboard.png`
- `7 - upload.png`
- `7 - documento - id.png`
- `7 - verify doc.png`

**Arquitetura (modelo C4 + dados):**
- `8 - C4 — Nível 1 (Contexto).png`
- `9. C4 — Nível 2 (Containers).png`
- `10. C4 — Nível 3 (Componentes do docchain-api).png`
- `11. DER (Diagrama Entidade-Relacionamento).png`

## Apêndice B — Estrutura do Repositório

```
Projeto-Portifolio/
├── planning/              # 10 arquivos .md de planejamento completo
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── ROADMAP.md
│   ├── TECH_STACK.md
│   ├── DATABASE_SCHEMA.md
│   ├── SMART_CONTRACT.md
│   ├── API_SPEC.md
│   ├── FRONTEND_SPEC.md
│   ├── TESTING_STRATEGY.md
│   └── CLAUDE_CODE_GUIDE.md
├── docchain-contracts/    # Hardhat + Solidity
├── docchain-api/          # NestJS + Prisma + PostgreSQL
├── docchain-web/          # Next.js 16 App Router
├── deploy/                # Compose de produção, Caddyfile e guia de deploy
├── monitoring/            # Prometheus (scrape e alertas) e Grafana (provisionamento e dashboard)
├── docs/wiki/             # Fonte das páginas da Wiki do GitHub
├── .github/workflows/     # CI e CD
├── docker-compose.yml     # Stack de desenvolvimento (Postgres, API, Web, Prometheus, Grafana)
├── sonar-project.properties
├── RFC docs/              # RFCs (.md, .pdf, .docx) + artefatos visuais
└── README.md
```

## Apêndice C — Variáveis de Ambiente (exemplo)

A lista completa, com validação, está no schema Joi de `docchain-api/src/app.module.ts`; o modelo está em `docchain-api/.env.example`.

```env
# docchain-api/.env
DATABASE_URL="postgresql://docchain:docchain@localhost:5432/docchain?schema=public"
JWT_SECRET="<gerado via openssl rand -hex 64>"
JWT_EXPIRES_IN="15m"
ENCRYPTION_KEY="<gerado via openssl rand -hex 32>"
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE_MB=50

# Blockchain
RPC_URL="https://eth-sepolia.g.alchemy.com/v2/<key>"
RPC_FALLBACK_URLS="<RPCs reserva separados por vírgula>"
PRIVATE_KEY="<chave da wallet servidora — NUNCA commitar>"
CONTRACT_ADDRESS="0xEC85EB9bE437EeBA80ac1014dFf127615B20B88e"
NETWORK="sepolia"

# Throttling
THROTTLE_TTL_SECONDS=60
THROTTLE_LIMIT=100

# E-mail (compartilhamento)
SMTP_HOST="smtp.resend.com"
SMTP_PORT=465
SMTP_USER="resend"
SMTP_PASSWORD="<api key>"
SMTP_FROM="DocChain <no-reply@docchain.dev>"
SHARE_RATE_LIMIT_PER_HOUR=5

# URLs e métricas
CORS_ORIGIN="http://localhost:3001"
VERIFY_PUBLIC_BASE_URL="http://localhost:3001/verify"
METRICS_TOKEN=""
```

## Apêndice D — Comandos para Rodar o Projeto Localmente

```bash
# Clonar o repositório
git clone https://github.com/cursebearer/Projeto-Portifolio.git
cd Projeto-Portifolio

# Configurar o ambiente da API
cp docchain-api/.env.example docchain-api/.env   # preencher os segredos

# Subir a stack completa (Postgres + API + Web + Prometheus + Grafana)
# A API aplica as migrations (prisma migrate deploy) antes de iniciar
docker compose up -d --build

# Conta de demonstração (opcional): demo@docchain.dev
cd docchain-api && npm run db:seed

# Acessar:
# - Web:        http://localhost:3001
# - API:        http://localhost:3000
# - Swagger:    http://localhost:3000/api/docs
# - Prometheus: http://localhost:9090
# - Grafana:    http://localhost:3002
```

## Apêndice E — Glossário Resumido

| Termo | Definição |
|---|---|
| **Hash SHA-256** | Função criptográfica que produz uma sequência fixa de 64 caracteres hexadecimais a partir de qualquer entrada. Mudar um byte muda o hash inteiro. |
| **AES-256-GCM** | Algoritmo de criptografia simétrica autenticada — cifra o conteúdo e gera um `authTag` que detecta adulteração. |
| **IV (Initialization Vector)** | Valor aleatório que torna cada criptografia única, mesmo para o mesmo arquivo. |
| **Smart Contract** | Código executado de forma determinística e imutável na blockchain. |
| **Sepolia** | Testnet pública do Ethereum, gratuita, com a mesma arquitetura técnica da mainnet. |
| **JWT** | JSON Web Token — credencial stateless assinada que representa a sessão do usuário. |
| **LGPD** | Lei Geral de Proteção de Dados Pessoais (Lei 13.709/2018). |
| **PII** | Personally Identifiable Information — dados que identificam uma pessoa natural. |
| **CI/CD** | Integração Contínua (testes e análises automáticas a cada alteração) e Entrega Contínua (publicação automática em produção). |
| **Quality Gate** | Conjunto de critérios do SonarCloud (cobertura, bugs, vulnerabilidades) que o código precisa atender para ser aprovado. |
| **Prometheus / Grafana** | Coleta de métricas da aplicação e painel de visualização com alertas. |
| **Proxy reverso** | Servidor na frente da aplicação que recebe as requisições, cuida do HTTPS e as encaminha ao serviço correto. |

---

# 10. Parecer do Comitê de Avaliação

A proposta foi avaliada e **aprovada na versão 1.2** pelo comitê do PAC Extensionista VII:

| Avaliador | Situação |
|---|---|
| Prof. Mauricio Henning | Aprovada |
| Prof. Claudinei Dias | Aprovada |

O documento aprovado está preservado sem alterações no repositório (`RFC docs/DocChain_RFC_1.2(aprovado).docx` e `.pdf`). A versão 1.3 não altera o problema, os objetivos nem a arquitetura aprovados: registra o que foi incorporado durante o desenvolvimento (feedback da validação extensionista, requisitos de qualidade e DevOps do PAC VIII e a funcionalidade entregue além do escopo), conforme o Histórico de Versões.

---

*Fim do documento — RFC DocChain v1.3*
