import { Character, PsychologicalTrait, CombatState, Item, AttributeType, SkillType, ArchetypeDefinition, PersonalityQuestion, Scene } from './types';

export const ARCHETYPES: Record<string, ArchetypeDefinition> = {
  CHEFÃO: {
    id: 'CHEFÃO',
    name: 'Chefão',
    description: 'Um líder nato que comanda através da autoridade e do medo.',
    baseAttributes: { [AttributeType.STRENGTH]: 3, [AttributeType.AGILITY]: 2, [AttributeType.WITS]: 4, [AttributeType.EMPATHY]: 3 },
    baseSkills: { [SkillType.COMMAND]: 2, [SkillType.MANIPULATE]: 1 },
    startingItems: [
      { id: 'mace', name: 'Maça de Ferro', description: 'Uma arma pesada para impor respeito.', type: 'weapon', weight: 3, effect: { combatBonus: 10 } },
      { id: 'leather-armor', name: 'Armadura de Couro', description: 'Proteção básica.', type: 'armor', weight: 2 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  BATEDOR: {
    id: 'BATEDOR',
    name: 'Batedor',
    description: 'Especialista em sobrevivência e exploração do Ermo.',
    baseAttributes: { [AttributeType.STRENGTH]: 2, [AttributeType.AGILITY]: 4, [AttributeType.WITS]: 4, [AttributeType.EMPATHY]: 2 },
    baseSkills: { [SkillType.FIND_PATH]: 2, [SkillType.SNEAK]: 1, [SkillType.OBSERVE]: 1 },
    startingItems: [
      { id: 'short-bow', name: 'Arco Curto', description: 'Silencioso e mortal.', type: 'weapon', weight: 2, effect: { combatBonus: 8 } },
      { id: 'cloak', name: 'Capa de Camuflagem', description: 'Ajuda a se esconder.', type: 'armor', weight: 1 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  ARTESÃO: {
    id: 'ARTESÃO',
    name: 'Artesão',
    description: 'Mestre em criar soluções a partir de sucata e engenhosidade.',
    baseAttributes: { [AttributeType.STRENGTH]: 2, [AttributeType.AGILITY]: 3, [AttributeType.WITS]: 5, [AttributeType.EMPATHY]: 2 },
    baseSkills: { [SkillType.CRAFT]: 2, [SkillType.COMPREHEND]: 1 },
    startingItems: [
      { id: 'wrench', name: 'Chave Inglesa Pesada', description: 'Ferramenta ou arma?', type: 'weapon', weight: 2, effect: { combatBonus: 5 } },
      { id: 'apron', name: 'Avental Reforçado', description: 'Protege contra faíscas e golpes.', type: 'armor', weight: 2 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  NEGOCIANTE: {
    id: 'NEGOCIANTE',
    name: 'Negociante',
    description: 'Sabe o valor de tudo e como conseguir o que quer.',
    baseAttributes: { [AttributeType.STRENGTH]: 2, [AttributeType.AGILITY]: 2, [AttributeType.WITS]: 3, [AttributeType.EMPATHY]: 5 },
    baseSkills: { [SkillType.DEAL]: 2, [SkillType.MANIPULATE]: 1, [SkillType.SENSE_EMOTION]: 1 },
    startingItems: [
      { id: 'dagger', name: 'Adaga Escondida', description: 'Para quando as palavras falham.', type: 'weapon', weight: 1, effect: { combatBonus: 5 } },
      { id: 'fine-clothes', name: 'Roupas de Viagem', description: 'Aparência é tudo.', type: 'armor', weight: 1 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  ADESTRADOR: {
    id: 'ADESTRADOR',
    name: 'Adestrador',
    description: 'Possui uma conexão única com as feras do Ermo.',
    baseAttributes: { [AttributeType.STRENGTH]: 3, [AttributeType.AGILITY]: 3, [AttributeType.WITS]: 3, [AttributeType.EMPATHY]: 3 },
    baseSkills: { [SkillType.ANIMAL_HANDLING]: 2, [SkillType.FIELD_KNOWLEDGE]: 1 },
    startingItems: [
      { id: 'whip', name: 'Chicote de Couro', description: 'Para manter as feras na linha.', type: 'weapon', weight: 2, effect: { combatBonus: 7 } },
      { id: 'shield', name: 'Escudo de Madeira', description: 'Defesa simples.', type: 'armor', weight: 3 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  CRONISTA: {
    id: 'CRONISTA',
    name: 'Cronista',
    description: 'Guardião das histórias e inspirador de almas.',
    baseAttributes: { [AttributeType.STRENGTH]: 2, [AttributeType.AGILITY]: 2, [AttributeType.WITS]: 4, [AttributeType.EMPATHY]: 4 },
    baseSkills: { [SkillType.INSPIRE]: 2, [SkillType.COMPREHEND]: 1, [SkillType.HEAL]: 1 },
    startingItems: [
      { id: 'staff', name: 'Cajado de Carvalho', description: 'Um símbolo de sabedoria.', type: 'weapon', weight: 2, effect: { combatBonus: 4 } },
      { id: 'robes', name: 'Túnica de Erudito', description: 'Confortável para longas leituras.', type: 'armor', weight: 1 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  ESCRAVO: {
    id: 'ESCRAVO',
    name: 'Escravo',
    description: 'Sobreviveu ao impensável e forjou resistência na dor.',
    baseAttributes: { [AttributeType.STRENGTH]: 4, [AttributeType.AGILITY]: 3, [AttributeType.WITS]: 3, [AttributeType.EMPATHY]: 2 },
    baseSkills: { [SkillType.OVERCOME]: 2, [SkillType.ENDURE]: 1 },
    startingItems: [
      { id: 'chains', name: 'Correntes Quebradas', description: 'Um lembrete e uma arma.', type: 'weapon', weight: 3, effect: { combatBonus: 8 } },
      { id: 'rags', name: 'Trapos Resistentes', description: 'Pouca proteção, muita história.', type: 'armor', weight: 1 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  },
  BRUTAMONTES: {
    id: 'BRUTAMONTES',
    name: 'Brutamontes',
    description: 'Força bruta e intimidação são suas únicas leis.',
    baseAttributes: { [AttributeType.STRENGTH]: 5, [AttributeType.AGILITY]: 2, [AttributeType.WITS]: 2, [AttributeType.EMPATHY]: 3 },
    baseSkills: { [SkillType.INTIMIDATE]: 2, [SkillType.FIGHT]: 1, [SkillType.FORCE]: 1 },
    startingItems: [
      { id: 'great-axe', name: 'Machado Grande', description: 'Destruição em cada golpe.', type: 'weapon', weight: 5, effect: { combatBonus: 12 } },
      { id: 'shield', name: 'Escudo de Metal', description: 'Defesa sólida.', type: 'armor', weight: 4 },
      { id: 'rations', name: 'Rações de Viagem', description: 'Comida seca.', type: 'consumable', weight: 1 }
    ]
  }
};

export const PERSONALITY_QUESTIONS: PersonalityQuestion[] = [
  {
    id: 'q1',
    text: 'Você encontra um artefato antigo pulsando com uma luz negra. O que você faz?',
    options: [
      { text: 'Tento entender seu funcionamento (Curiosidade)', traitImpact: { [PsychologicalTrait.CURIOSITY]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Mantenho distância, pode ser perigoso (Prudência)', traitImpact: { [PsychologicalTrait.PRUDENCE]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Destruo-o para que ninguém sofra (Doutrina)', traitImpact: { [PsychologicalTrait.DOCTRINE]: 10 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } },
      { text: 'Tento vendê-lo pelo melhor preço (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } }
    ]
  },
  {
    id: 'q2',
    text: 'Um grupo de refugiados implora por comida, mas suas provisões são escassas.',
    options: [
      { text: 'Divido o que tenho (Misericórdia)', traitImpact: { [PsychologicalTrait.MERCY]: 10 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Ignoro-os, a sobrevivência é individual (Implacabilidade)', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 10 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } },
      { text: 'Ofereço proteção em troca de trabalho (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Tento encontrar uma fonte de comida próxima (Instinto)', traitImpact: { [PsychologicalTrait.INSTINCT]: 10 }, attributeImpact: { [AttributeType.AGILITY]: 1 } }
    ]
  },
  {
    id: 'q3',
    text: 'Uma criatura do Ermo bloqueia seu caminho. Qual sua abordagem?',
    options: [
      { text: 'Analiso seus movimentos e planejo (Estratégia)', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Ataco imediatamente com tudo o que tenho (Temeridade)', traitImpact: { [PsychologicalTrait.RASHNESS]: 10 }, attributeImpact: { [AttributeType.AGILITY]: 1 } },
      { text: 'Tento contornar sem ser visto (Prudência)', traitImpact: { [PsychologicalTrait.PRUDENCE]: 10 }, attributeImpact: { [AttributeType.AGILITY]: 1 } },
      { text: 'Tento intimidá-la com um grito (Instinto)', traitImpact: { [PsychologicalTrait.INSTINCT]: 10 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } }
    ]
  },
  {
    id: 'q4',
    text: 'Você ouve falar de uma divindade que promete salvação.',
    options: [
      { text: 'Acredito e sigo seus preceitos (Fervor)', traitImpact: { [PsychologicalTrait.FERVOR]: 10 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Duvido, neste mundo nada é de graça (Ceticismo)', traitImpact: { [PsychologicalTrait.SKEPTICISM]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Uso a fé dos outros para meu benefício (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Busco provas tangíveis de seu poder (Curiosidade)', traitImpact: { [PsychologicalTrait.CURIOSITY]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } }
    ]
  },
  {
    id: 'q5',
    text: 'As leis da sua antiga vila ainda significam algo para você?',
    options: [
      { text: 'Sim, a ordem é o que nos separa das feras (Doutrina)', traitImpact: { [PsychologicalTrait.DOCTRINE]: 10 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } },
      { text: 'Não, agora sigo apenas meus instintos (Instinto)', traitImpact: { [PsychologicalTrait.INSTINCT]: 10 }, attributeImpact: { [AttributeType.AGILITY]: 1 } },
      { text: 'As leis são ferramentas para os fortes (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Sinto falta da segurança que elas traziam (Prudência)', traitImpact: { [PsychologicalTrait.PRUDENCE]: 10 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } }
    ]
  },
  {
    id: 'q6',
    text: 'Em uma batalha, você prefere:',
    options: [
      { text: 'Liderar e dar ordens (Doutrina)', traitImpact: { [PsychologicalTrait.DOCTRINE]: 5 }, skillImpact: { [SkillType.COMMAND]: 1 } },
      { text: 'Lutar sozinho na linha de frente (Temeridade)', traitImpact: { [PsychologicalTrait.RASHNESS]: 5 }, skillImpact: { [SkillType.FIGHT]: 1 } },
      { text: 'Atacar de longe, em segurança (Prudência)', traitImpact: { [PsychologicalTrait.PRUDENCE]: 5 }, skillImpact: { [SkillType.SHOOT]: 1 } },
      { text: 'Sabotar o inimigo pelas costas (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 5 }, skillImpact: { [SkillType.SNEAK]: 1 } }
    ]
  },
  {
    id: 'q7',
    text: 'Como você lida com o fracasso?',
    options: [
      { text: 'Analiso meus erros para não repetir (Estratégia)', traitImpact: { [PsychologicalTrait.STRATEGY]: 5 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Simplesmente sigo em frente com mais fúria (Temeridade)', traitImpact: { [PsychologicalTrait.RASHNESS]: 5 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } },
      { text: 'Culpo as circunstâncias ou outros (Ceticismo)', traitImpact: { [PsychologicalTrait.SKEPTICISM]: 5 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Busco conforto em minhas crenças (Fervor)', traitImpact: { [PsychologicalTrait.FERVOR]: 5 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } }
    ]
  },
  {
    id: 'q8',
    text: 'O que é mais importante em um companheiro?',
    options: [
      { text: 'Lealdade cega (Doutrina)', traitImpact: { [PsychologicalTrait.DOCTRINE]: 5 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Habilidade e utilidade (Maquiavelismo)', traitImpact: { [PsychologicalTrait.STRATEGY]: 5 }, attributeImpact: { [AttributeType.WITS]: 1 } },
      { text: 'Empatia e compreensão (Misericórdia)', traitImpact: { [PsychologicalTrait.MERCY]: 5 }, attributeImpact: { [AttributeType.EMPATHY]: 1 } },
      { text: 'Coragem inabalável (Temeridade)', traitImpact: { [PsychologicalTrait.RASHNESS]: 5 }, attributeImpact: { [AttributeType.STRENGTH]: 1 } }
    ]
  },
  {
    id: 'q9',
    text: 'Você encontra um sobrevivente ferido de uma facção inimiga.',
    options: [
      { text: 'Ajudo-o, a humanidade deve prevalecer (Misericórdia)', traitImpact: { [PsychologicalTrait.MERCY]: 5 }, skillImpact: { [SkillType.HEAL]: 1 } },
      { text: 'Deixo-o para trás, ele faria o mesmo (Implacabilidade)', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 5 }, skillImpact: { [SkillType.SNEAK]: 1 } },
      { text: 'Interrogo-o antes de decidir seu destino (Estratégia)', traitImpact: { [PsychologicalTrait.STRATEGY]: 5 }, skillImpact: { [SkillType.MANIPULATE]: 1 } },
      { text: 'Acabo com seu sofrimento rapidamente (Implacabilidade)', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 10 }, skillImpact: { [SkillType.FIGHT]: 1 } }
    ]
  },
  {
    id: 'q10',
    text: 'Sua jornada está prestes a começar. Quem você se tornou?',
    options: [
      { text: 'Um líder para os perdidos (Fervor)', traitImpact: { [PsychologicalTrait.FERVOR]: 5 } },
      { text: 'Uma sombra no Ermo (Prudência)', traitImpact: { [PsychologicalTrait.PRUDENCE]: 5 } },
      { text: 'Um mestre da sobrevivência (Instinto)', traitImpact: { [PsychologicalTrait.INSTINCT]: 5 } },
      { text: 'Um vingador implacável (Implacabilidade)', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 5 } }
    ]
  }
];

export const STORY_SCENES: Record<string, Scene> = {
  '1_mundo_comum': {
    id: '1_mundo_comum',
    location: 'Ruínas de Oakhaven - O Abrigo',
    text: `
# O Mundo Comum

Você vive entre as sombras de Oakhaven, uma cidade que já foi o orgulho de Aethelgard. Agora, é apenas um amontoado de pedras e memórias. Você passa seus dias coletando sucata e evitando a *Podridão* que sobe pelas frestas do chão.

Sua vida é monótona, mas segura. Pelo menos, tão segura quanto se pode estar em um mundo moribundo. Você conhece cada beco, cada esconderijo.

Hoje, o céu está mais escuro que o normal. Um vento frio sopra do norte, trazendo o cheiro de ozônio e carne queimada.
    `,
    choices: [
      { id: 'explore_ruins', text: 'Explorar os arredores do abrigo', consequence: '2_chamado', traitImpact: { [PsychologicalTrait.CURIOSITY]: 5 } },
      { id: 'stay_safe', text: 'Reforçar as barricadas do abrigo', consequence: '2_chamado', traitImpact: { [PsychologicalTrait.PRUDENCE]: 5 } }
    ]
  },
  '2_chamado': {
    id: '2_chamado',
    location: 'Praça Central de Oakhaven',
    text: `
# O Chamado à Aventura

Enquanto vasculhava os escombros, você encontra um mensageiro moribundo da Vanguarda das Chamas. Ele segura um cilindro de metal selado com runas que você nunca viu.

"O... o Coração de Ferro...", ele tosse, sangue negro escorrendo de sua boca. "Ele foi localizado na *Cidadela do Éter*. Se não for recuperado... a Podridão consumirá tudo o que resta."

Ele estende o cilindro para você antes de dar seu último suspiro. O destino de Aethelgard está, literalmente, em suas mãos.
    `,
    choices: [
      { id: 'accept_call', text: 'Aceitar o cilindro e prometer cumprir a missão', consequence: '4_mentor', traitImpact: { [PsychologicalTrait.FERVOR]: 10 } },
      { id: 'hesitate_call', text: 'Hesitar, olhando para a vastidão perigosa do Ermo', consequence: '3_recusa', traitImpact: { [PsychologicalTrait.PRUDENCE]: 10 } }
    ]
  },
  '3_recusa': {
    id: '3_recusa',
    location: 'O Abrigo - Noite',
    text: `
# A Recusa do Chamado

Você volta para o seu abrigo, deixando o corpo do mensageiro para trás. O cilindro queima em sua mochila. "Eu não sou um herói", você pensa. "Sou apenas alguém tentando sobreviver."

Mas o sono não vem. As sombras nas paredes parecem se contorcer, sussurrando sobre o fim de todas as coisas. A Podridão está avançando. Oakhaven não durará mais uma semana.

O medo da mudança é grande, mas o medo da aniquilação total começa a superá-lo.
    `,
    choices: [
      { id: 'reconsider', text: 'Pegar o cilindro e decidir partir ao amanhecer', consequence: '4_mentor', traitImpact: { [PsychologicalTrait.RASHNESS]: 5 } },
      { id: 'despair', text: 'Afundar no desespero, esperando o fim', consequence: '4_mentor', traitImpact: { [PsychologicalTrait.SKEPTICISM]: 10 } }
    ]
  },
  '4_mentor': {
    id: '4_mentor',
    location: 'A Torre do Observador',
    text: `
# Encontro com o Mentor

No limite da cidade, você encontra Elara, uma antiga Cronista que sobreviveu à Grande Queda. Ela olha para o cilindro em suas mãos com olhos cansados, mas sábios.

"Então o Coração de Ferro chamou por você", ela diz, sua voz como pergaminho seco. "O caminho para a Cidadela é traiçoeiro. Tome isto. É um fragmento de Éter Puro. Ele brilhará quando a Podridão estiver perto demais."

Ela também lhe ensina um segredo sobre como ler as correntes de vento do Ermo. "Lembre-se: no Ermo, sua mente é sua arma mais afiada."
    `,
    choices: [
      { id: 'ask_advice', text: 'Pedir conselhos sobre os perigos à frente', consequence: '5_limiar', traitImpact: { [PsychologicalTrait.STRATEGY]: 5 }, itemGain: { id: 'ether-fragment', name: 'Fragmento de Éter', description: 'Um cristal que brilha na presença da Podridão.', type: 'relic', weight: 0.1 } },
      { id: 'leave_quickly', text: 'Agradecer e partir imediatamente', consequence: '5_limiar', traitImpact: { [PsychologicalTrait.INSTINCT]: 5 }, itemGain: { id: 'ether-fragment', name: 'Fragmento de Éter', description: 'Um cristal que brilha na presença da Podridão.', type: 'relic', weight: 0.1 } }
    ]
  },
  '5_limiar': {
    id: '5_limiar',
    location: 'O Limiar do Ermo',
    text: `
# Travessia do Primeiro Limiar

Você chega à Grande Muralha de Oakhaven. Além dela, estende-se o Ermo Maldito — uma terra onde as leis da física e da lógica não se aplicam mais. O ar é espesso e tem um gosto metálico.

Ao cruzar o portão quebrado, você sente uma pressão em sua mente. É como se o mundo estivesse tentando reescrever quem você é.

Não há volta agora. Você entrou no Mundo Especial.
    `,
    choices: [
      { id: 'march_forward', text: 'Marchar com determinação para o desconhecido', consequence: '6_testes', traitImpact: { [PsychologicalTrait.FERVOR]: 5 } },
      { id: 'stealth_forward', text: 'Avançar cautelosamente pelas sombras', consequence: '6_testes', traitImpact: { [PsychologicalTrait.PRUDENCE]: 5 } }
    ]
  },
  '6_testes': {
    id: '6_testes',
    location: 'As Planícies de Cinza',
    text: `
# Testes, Aliados e Inimigos

Os primeiros dias no Ermo são uma sucessão de desafios. Você enfrenta tempestades de cinza e criaturas que parecem feitas de pesadelos e sucata.

No caminho, você encontra um grupo de batedores da Vanguarda das Chamas sendo atacado por *Carniçais do Éter*.

Suas ações aqui definirão quem estará ao seu lado nas provações que virão.
    `,
    choices: [
      { id: 'help_vanguard', text: 'Ajudar a Vanguarda (Inicia Combate)', consequence: 'start_combat_vanguard', traitImpact: { [PsychologicalTrait.MERCY]: 5 } },
      { id: 'ignore_vanguard', text: 'Evitar o conflito e seguir seu caminho', consequence: '7_aproximacao', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 5 } },
      { id: 'scavenge_vanguard', text: 'Esperar o fim da luta e saquear os mortos', consequence: '7_aproximacao', traitImpact: { [PsychologicalTrait.STRATEGY]: 10 } }
    ]
  },
  '7_aproximacao': {
    id: '7_aproximacao',
    location: 'O Vale das Sombras Longas',
    text: `
# Aproximação da Caverna Oculta

A Cidadela do Éter surge no horizonte, uma estrutura impossível que flutua sobre um abismo de escuridão. Você está perto, mas o ar aqui é tão corrompido que cada respiração dói.

Você precisa se preparar para a entrada. Os guardiões da Cidadela não são meras feras, mas ecos distorcidos dos antigos mestres de Aethelgard.

O Coração de Ferro está lá dentro, pulsando como um tambor distante.
    `,
    choices: [
      { id: 'prepare_gear', text: 'Revisar seu equipamento e descansar', consequence: '8_ordalia', traitImpact: { [PsychologicalTrait.PRUDENCE]: 5 } },
      { id: 'meditate', text: 'Fortalecer sua mente contra a corrupção', consequence: '8_ordalia', traitImpact: { [PsychologicalTrait.DOCTRINE]: 5 } }
    ]
  },
  '8_ordalia': {
    id: '8_ordalia',
    location: 'O Núcleo da Cidadela',
    text: `
# A Provação (Ordalía)

Você está no centro da Cidadela. Diante de você, o Coração de Ferro está suspenso em um campo de energia instável. Mas ele não está desprotegido.

O *Sombra de Si Mesmo* emerge do Éter. É uma manifestação de todos os seus medos, dúvidas e traumas. Ele conhece cada fraqueza sua.

Este é o momento crítico. Se você falhar aqui, sua alma será consumida pela Podridão.
    `,
    choices: [
      { id: 'face_shadow', text: 'Enfrentar sua sombra (Combate Final)', consequence: 'start_combat_shadow', traitImpact: { [PsychologicalTrait.RASHNESS]: 5 } },
      { id: 'accept_shadow', text: 'Tentar integrar sua sombra através da aceitação', consequence: '9_recompensa', traitImpact: { [PsychologicalTrait.MERCY]: 10 } }
    ]
  },
  '9_recompensa': {
    id: '9_recompensa',
    location: 'O Altar do Éter Puro',
    text: `
# A Recompensa

A sombra se dissipa, e o campo de força colapsa. Você estende a mão e toca o Coração de Ferro. Uma onda de calor e clareza percorre seu corpo.

Você não apenas obteve a relíquia; você obteve o conhecimento de como curar o mundo. A Podridão não é uma força invencível, mas um desequilíbrio que pode ser corrigido.

Você se sente transformado. O medo que o acompanhava desde Oakhaven desapareceu.
    `,
    choices: [
      { id: 'take_relic', text: 'Reivindicar o Coração de Ferro e iniciar o retorno', consequence: '10_caminho_volta', traitImpact: { [PsychologicalTrait.FERVOR]: 5 } }
    ]
  },
  '10_caminho_volta': {
    id: '10_caminho_volta',
    location: 'O Ermo em Chamas',
    text: `
# O Caminho de Volta

A Cidadela começa a desmoronar. A Podridão, sentindo sua derrota iminente, lança tudo o que tem contra você. O Ermo está em caos.

Você precisa correr de volta para Oakhaven. Inimigos que você evitou antes agora bloqueiam seu caminho, desesperados para impedir que a luz do Coração de Ferro chegue à cidade.

A jornada de volta é tão perigosa quanto a de vinda.
    `,
    choices: [
      { id: 'run_fast', text: 'Correr desesperadamente através do caos', consequence: '11_ressurreicao', traitImpact: { [PsychologicalTrait.INSTINCT]: 5 } },
      { id: 'fight_back', text: 'Abrir caminho à força entre os inimigos', consequence: '11_ressurreicao', traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 5 } }
    ]
  },
  '11_ressurreicao': {
    id: '11_ressurreicao',
    location: 'Os Portões de Oakhaven',
    text: `
# Ressurreição

Você chega aos portões de Oakhaven, mas a Podridão formou uma barreira final. Uma massa colossal de carne e metal corrompido bloqueia a entrada.

Você está exausto, ferido e no limite de suas forças. O Coração de Ferro brilha intensamente, exigindo um sacrifício final de vontade.

Este é o teste definitivo de sua transformação. Você é a mesma pessoa que saiu daqui há dias?
    `,
    choices: [
      { id: 'final_sacrifice', text: 'Canalizar toda sua essência no Coração de Ferro', consequence: '12_retorno', traitImpact: { [PsychologicalTrait.FERVOR]: 10 } },
      { id: 'final_stand', text: 'Lutar com o que resta de suas forças físicas', consequence: '12_retorno', attributeImpact: { [AttributeType.STRENGTH]: 1 } }
    ]
  },
  '12_retorno': {
    id: '12_retorno',
    location: 'Oakhaven Purificada',
    text: `
# Retorno com o Elixir

O Coração de Ferro pulsa uma última vez, e uma onda de luz branca varre a Podridão. O céu se abre, revelando um azul que ninguém via há gerações.

Você entra em Oakhaven não como um batedor de sucata, mas como o salvador de Aethelgard. As pessoas saem de seus abrigos, olhando maravilhadas para o novo mundo.

Você trouxe o Elixir. A vida pode começar de novo. Sua jornada terminou, mas a história de Aethelgard está apenas começando.
    `,
    choices: [
      { id: 'end_game', text: 'Contemplar o novo horizonte e descansar', consequence: 'end' }
    ]
  }
};

export const INITIAL_CHARACTER: Character = {
  name: "Kaelen",
  gender: "Não definido",
  sexuality: "Não definido",
  archetype: "Batedor",
  attributes: {
    [AttributeType.STRENGTH]: 3,
    [AttributeType.AGILITY]: 4,
    [AttributeType.WITS]: 3,
    [AttributeType.EMPATHY]: 2
  },
  trauma: {
    [AttributeType.STRENGTH]: 0,
    [AttributeType.AGILITY]: 0,
    [AttributeType.WITS]: 0,
    [AttributeType.EMPATHY]: 0
  },
  skills: {
    [SkillType.FIND_PATH]: 2,
    [SkillType.SHOOT]: 1,
    [SkillType.OBSERVE]: 1,
    [SkillType.MOVE]: 1
  },
  inventory: [
    { 
      id: 'old-map', 
      name: 'Mapa Antigo', 
      description: 'Um mapa gasto que aponta para o desconhecido.', 
      type: 'quest',
      weight: 1
    },
    {
      id: 'essence-of-valor',
      name: 'Essência de Bravura',
      description: 'Um frasco contendo uma luz pulsante. Aumenta a coragem ao ser consumido.',
      type: 'consumable',
      weight: 0.5,
      effect: {
        traitImpact: { [PsychologicalTrait.RASHNESS]: 10, [PsychologicalTrait.PRUDENCE]: -5 }
      }
    },
    {
      id: 'iron-pendant',
      name: 'Pingente de Ferro',
      description: 'Um símbolo da Vanguarda das Chamas. Pesado e frio.',
      type: 'relic',
      weight: 2,
      effect: {
        traitImpact: { [PsychologicalTrait.RUTHLESSNESS]: 5 }
      }
    }
  ],
  maxCapacity: 10,
  traits: {
    [PsychologicalTrait.CURIOSITY]: 50,
    [PsychologicalTrait.PRUDENCE]: 50,
    [PsychologicalTrait.FERVOR]: 50,
    [PsychologicalTrait.SKEPTICISM]: 50,
    [PsychologicalTrait.MERCY]: 50,
    [PsychologicalTrait.RUTHLESSNESS]: 50,
    [PsychologicalTrait.STRATEGY]: 50,
    [PsychologicalTrait.RASHNESS]: 50,
    [PsychologicalTrait.DOCTRINE]: 50,
    [PsychologicalTrait.INSTINCT]: 50
  },
  experience: 0,
  level: 1
};

export const calculateCombatAction = (
  action: string,
  currentState: CombatState,
  character: Character
): CombatState => {
  let { victoryProbability, log, turnCount } = currentState;
  let newLog = [...log];
  let change = 0;
  let actionDescription = "";

  // Helper to get active attribute value (attribute - trauma)
  const getAttr = (type: AttributeType) => Math.max(0, character.attributes[type] - character.trauma[type]);

  switch (action) {
    case 'attack':
      const fightSkill = character.skills[SkillType.FIGHT] || 0;
      const attackPower = (getAttr(AttributeType.STRENGTH) * 5) + (fightSkill * 10);
      change = Math.floor(Math.random() * 10) + attackPower;
      actionDescription = `Você desfere um golpe brutal. (+${change}%)`;
      break;
    case 'defend':
      const endureSkill = character.skills[SkillType.ENDURE] || 0;
      const defensePower = (getAttr(AttributeType.STRENGTH) * 4) + (endureSkill * 8);
      change = Math.floor(Math.random() * 5) + defensePower;
      actionDescription = `Você se prepara para o impacto. (+${change}%)`;
      break;
    case 'negotiate':
      const manipulateSkill = character.skills[SkillType.MANIPULATE] || 0;
      const empathyPower = (getAttr(AttributeType.EMPATHY) * 6) + (manipulateSkill * 12);
      if (Math.random() > 0.3) {
        change = 10 + empathyPower;
        actionDescription = `Suas palavras semeiam dúvida no inimigo. (+${change}%)`;
      } else {
        change = -5;
        actionDescription = `O inimigo ignora seus apelos. (${change}%)`;
      }
      break;
    case 'observe':
      const observeSkill = character.skills[SkillType.OBSERVE] || 0;
      const witsPower = (getAttr(AttributeType.WITS) * 5) + (observeSkill * 10);
      change = 5 + witsPower;
      actionDescription = `Você analisa a postura do oponente. (+${change}%)`;
      break;
  }

  // Enemy pressure reduces probability
  const enemyPressure = Math.floor(Math.random() * 15) + 5;
  victoryProbability = Math.min(100, Math.max(0, victoryProbability + change - enemyPressure));
  
  newLog.push(actionDescription);
  newLog.push(`O inimigo pressiona você! (-${enemyPressure}%)`);

  let isFinished = false;
  let outcome: CombatState['outcome'] = undefined;

  if (victoryProbability >= 100) {
    isFinished = true;
    outcome = 'victory';
    newLog.push("VITÓRIA! O inimigo recua ou é abatido.");
  } else if (victoryProbability <= 0) {
    isFinished = true;
    outcome = 'defeat';
    newLog.push("DERROTA... Você sucumbiu à pressão.");
  }

  return {
    ...currentState,
    victoryProbability,
    log: newLog,
    turnCount: turnCount + 1,
    isFinished,
    outcome
  };
};
