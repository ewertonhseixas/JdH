export enum PsychologicalTrait {
  CURIOSITY = "Curiosidade Proibida",
  PRUDENCE = "Prudência Paranóica",
  FERVOR = "Fervor",
  SKEPTICISM = "Ceticismo Amargo",
  MERCY = "Misericórdia",
  RUTHLESSNESS = "Implacabilidade",
  STRATEGY = "Maquiavelismo",
  RASHNESS = "Temeridade",
  DOCTRINE = "Doutrina",
  INSTINCT = "Instinto"
}

export enum AttributeType {
  STRENGTH = "Força",
  AGILITY = "Agilidade",
  WITS = "Astúcia",
  EMPATHY = "Empatia"
}

export enum SkillType {
  // Basic
  SHOOT = "Atirar",
  COMPREHEND = "Compreender",
  FIELD_KNOWLEDGE = "Conhecimento de Campo",
  HEAL = "Curar",
  SNEAK = "Esgueirar",
  FORCE = "Impelir",
  FIGHT = "Lutar",
  MANIPULATE = "Manipular",
  MOVE = "Mover",
  OBSERVE = "Observar",
  SENSE_EMOTION = "Sentir Emoções",
  ENDURE = "Suportar",
  // Specialist
  COMMAND = "Comandar",
  FIND_PATH = "Encontrar o Caminho",
  CRAFT = "Fazer Gambiarra",
  DEAL = "Fazer um Trato",
  ANIMAL_HANDLING = "Incitar Animal",
  INSPIRE = "Inspirar",
  INTIMIDATE = "Intimidar",
  OVERCOME = "Superar"
}

export interface Item {
  id: string;
  name: string;
  description: string;
  type: 'weapon' | 'consumable' | 'quest' | 'armor' | 'relic';
  weight: number;
  effect?: {
    traitImpact?: Partial<Record<PsychologicalTrait, number>>;
    attributeBonus?: Partial<Record<AttributeType, number>>;
    combatBonus?: number;
  };
}

export interface Character {
  name: string;
  gender: string;
  sexuality: string;
  archetype: string;
  attributes: Record<AttributeType, number>;
  trauma: Record<AttributeType, number>;
  skills: Partial<Record<SkillType, number>>;
  inventory: Item[];
  maxCapacity: number;
  traits: Record<PsychologicalTrait, number>;
  experience: number;
  level: number;
}

export interface GameState {
  character: Character;
  currentScene: Scene;
  history: string[];
  isCombat: boolean;
  combatState?: CombatState;
}

export interface Scene {
  id: string;
  text: string;
  choices: Choice[];
  location: string;
}

export interface Choice {
  id: string;
  text: string;
  consequence: string;
  traitImpact?: Partial<Record<PsychologicalTrait, number>>;
  attributeImpact?: Partial<Record<AttributeType, number>>;
  itemRequirement?: string;
  itemGain?: Item;
  skillCheck?: {
    skill: SkillType;
    difficulty: number;
  };
}

export interface CombatState {
  enemyName: string;
  enemyDescription: string;
  victoryProbability: number;
  turnCount: number;
  log: string[];
  isFinished: boolean;
  outcome?: 'victory' | 'defeat' | 'fled' | 'resolved';
}

export interface PersonalityQuestion {
  id: string;
  text: string;
  options: PersonalityOption[];
}

export interface PersonalityOption {
  text: string;
  traitImpact: Partial<Record<PsychologicalTrait, number>>;
  attributeImpact?: Partial<Record<AttributeType, number>>;
  skillImpact?: Partial<Record<SkillType, number>>;
}

export interface ArchetypeDefinition {
  id: string;
  name: string;
  description: string;
  baseAttributes: Record<AttributeType, number>;
  baseSkills: Partial<Record<SkillType, number>>;
  startingItems: Item[];
}
