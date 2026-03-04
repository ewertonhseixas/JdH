import React, { useState, useEffect, useMemo } from 'react';
import { 
  Shield, 
  Sword, 
  Brain, 
  Backpack, 
  ChevronRight, 
  Zap, 
  Heart, 
  Eye, 
  MessageSquare, 
  Skull,
  Scroll,
  User,
  Settings,
  Flame,
  Droplets,
  Moon,
  Users
} from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Character, 
  PsychologicalTrait, 
  GameState, 
  Scene, 
  CombatState, 
  Item,
  Choice,
  AttributeType,
  SkillType
} from './types';
import { INITIAL_CHARACTER, calculateCombatAction, PERSONALITY_QUESTIONS, ARCHETYPES, STORY_SCENES } from './gameService';

// --- Components ---

const TraitAxis = ({ labelA, labelB, value, iconA: IconA, iconB: IconB }: { labelA: string, labelB: string, value: number, iconA: any, iconB: any }) => (
  <div className="mb-6">
    <div className="flex justify-between text-[10px] mb-2 uppercase tracking-wider font-bold opacity-60">
      <span className="flex items-center gap-1"><IconA size={12} /> {labelA}</span>
      <span className="flex items-center gap-1">{labelB} <IconB size={12} /></span>
    </div>
    <div className="relative h-2 w-full bg-black/5 rounded-full overflow-hidden">
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[1px] h-full bg-black/20" />
      </div>
      <motion.div 
        initial={{ width: "50%" }}
        animate={{ 
          width: `${Math.abs(value - 50) * 2}%`,
          left: value > 50 ? "50%" : `${value}%`
        }}
        className={`absolute h-full ${value > 50 ? 'bg-black' : 'bg-black/40'}`}
      />
    </div>
    <div className="flex justify-between mt-1 text-[9px] opacity-40 italic">
      <span>{100 - value}%</span>
      <span>{value}%</span>
    </div>
  </div>
);

const AttributeCard = ({ type, value, trauma, icon: Icon, recoveryIcon: RecIcon, recoveryLabel: RecLabel }: { type: string, value: number, trauma: number, icon: any, recoveryIcon: any, recoveryLabel: string }) => (
  <div className="bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-black/5 rounded-lg">
        <Icon size={20} />
      </div>
      <div className="text-right">
        <div className="text-2xl font-black italic leading-none">{value - trauma}</div>
        <div className="text-[8px] uppercase tracking-widest opacity-40">Ativo</div>
      </div>
    </div>
    <h4 className="text-xs font-bold uppercase tracking-widest mb-1">{type}</h4>
    <div className="flex gap-1 mb-3">
      {[...Array(value)].map((_, i) => (
        <div key={i} className={`h-1.5 flex-1 rounded-full ${i < (value - trauma) ? 'bg-black' : 'bg-red-500'}`} />
      ))}
    </div>
    <div className="flex items-center gap-1 text-[9px] opacity-50 italic">
      <RecIcon size={10} /> {RecLabel}
    </div>
  </div>
);

export default function App() {
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [creationStep, setCreationStep] = useState<'test' | 'archetype' | 'details'>('test');
  const [tempCharacter, setTempCharacter] = useState<Partial<Character>>({});
  
  const [testResults, setTestResults] = useState<{
    traits: Record<PsychologicalTrait, number>;
    attributes: Record<AttributeType, number>;
    skills: Partial<Record<SkillType, number>>;
  }>({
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
    attributes: {
      [AttributeType.STRENGTH]: 2,
      [AttributeType.AGILITY]: 2,
      [AttributeType.WITS]: 2,
      [AttributeType.EMPATHY]: 2
    },
    skills: {}
  });

  const [gameState, setGameState] = useState<GameState>({
    character: INITIAL_CHARACTER,
    currentScene: STORY_SCENES['1_mundo_comum'],
    history: [],
    isCombat: false
  });

  const [activeTab, setActiveTab] = useState<'story' | 'character' | 'inventory'>('story');

  const suggestedArchetypes = useMemo(() => {
    if (creationStep !== 'archetype') return [];
    
    // Simple logic: find archetypes whose base attributes match the highest accumulated attributes from the test
    const sortedArchetypes = Object.values(ARCHETYPES).sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;
      
      Object.entries(testResults.attributes).forEach(([attr, val]) => {
        const type = attr as AttributeType;
        if (a.baseAttributes[type] > 3) scoreA += val;
        if (b.baseAttributes[type] > 3) scoreB += val;
      });

      return scoreB - scoreA;
    });

    return sortedArchetypes.slice(0, 4);
  }, [testResults.attributes, currentQuestionIndex]);

  const handleTestOption = (option: any) => {
    const newTraits = { ...testResults.traits };
    const newAttributes = { ...testResults.attributes };
    const newSkills = { ...testResults.skills };

    if (option.traitImpact) {
      Object.entries(option.traitImpact).forEach(([trait, impact]) => {
        const t = trait as PsychologicalTrait;
        newTraits[t] = Math.min(100, Math.max(0, newTraits[t] + (impact as number)));
      });
    }

    if (option.attributeImpact) {
      Object.entries(option.attributeImpact).forEach(([attr, impact]) => {
        const a = attr as AttributeType;
        newAttributes[a] = Math.min(5, newAttributes[a] + (impact as number));
      });
    }

    if (option.skillImpact) {
      Object.entries(option.skillImpact).forEach(([skill, impact]) => {
        const s = skill as SkillType;
        newSkills[s] = (newSkills[s] || 0) + (impact as number);
      });
    }

    setTestResults({ traits: newTraits, attributes: newAttributes, skills: newSkills });
    
    if (currentQuestionIndex < 9) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCreationStep('archetype');
    }
  };

  const selectArchetype = (archetypeId: string) => {
    const arch = ARCHETYPES[archetypeId];
    
    // Combine base archetype stats with test results
    const finalAttributes = { ...arch.baseAttributes };
    Object.entries(testResults.attributes).forEach(([attr, val]) => {
      const type = attr as AttributeType;
      finalAttributes[type] = Math.min(5, finalAttributes[type] + (val - 2)); // Add bonus from test
    });

    const finalSkills = { ...arch.baseSkills };
    Object.entries(testResults.skills).forEach(([skill, val]) => {
      const type = skill as SkillType;
      finalSkills[type] = (finalSkills[type] || 0) + (val || 0);
    });

    setTempCharacter({
      archetype: arch.name,
      attributes: finalAttributes,
      skills: finalSkills,
      traits: testResults.traits,
      inventory: [...arch.startingItems]
    });
    setCreationStep('details');
  };

  const finalizeCharacter = (details: { name: string, gender: string, sexuality: string }) => {
    const newChar: Character = {
      ...INITIAL_CHARACTER,
      ...tempCharacter,
      ...details
    } as Character;

    setGameState(prev => ({
      ...prev,
      character: newChar
    }));
    setIsTestStarted(true);
  };

  const currentWeight = useMemo(() => 
    gameState.character.inventory.reduce((sum, item) => sum + item.weight, 0),
  [gameState.character.inventory]);

  const handleUseItem = (item: Item) => {
    if (item.type === 'relic' || item.type === 'consumable') {
      const updatedTraits = { ...gameState.character.traits };
      if (item.effect?.traitImpact) {
        Object.entries(item.effect.traitImpact).forEach(([trait, impact]) => {
          const t = trait as PsychologicalTrait;
          updatedTraits[t] = Math.min(100, Math.max(0, updatedTraits[t] + (impact || 0)));
        });
      }

      setGameState(prev => ({
        ...prev,
        character: {
          ...prev.character,
          traits: updatedTraits,
          inventory: prev.character.inventory.filter(i => i.id !== item.id)
        }
      }));
      
      alert(`Você usou ${item.name}. Sua psique foi alterada.`);
    }
  };

  const handleChoice = (choice: Choice) => {
    if (choice.consequence.startsWith('start_combat')) {
      const enemyType = choice.consequence.split('_')[2] || 'default';
      startCombat(enemyType);
      return;
    }

    if (choice.consequence === 'end') {
      alert("Sua jornada chegou ao fim. Obrigado por jogar!");
      window.location.reload();
      return;
    }

    // Check item requirement
    if (choice.itemRequirement) {
      const hasItem = gameState.character.inventory.some(i => i.id === choice.itemRequirement);
      if (!hasItem) {
        alert("Você não possui o item necessário.");
        return;
      }
    }

    // Update traits
    const updatedTraits = { ...gameState.character.traits };
    if (choice.traitImpact) {
      Object.entries(choice.traitImpact).forEach(([trait, impact]) => {
        const t = trait as PsychologicalTrait;
        updatedTraits[t] = Math.min(100, Math.max(0, updatedTraits[t] + (impact || 0)));
      });
    }

    // Update attributes
    const updatedAttributes = { ...gameState.character.attributes };
    if (choice.attributeImpact) {
      Object.entries(choice.attributeImpact).forEach(([attr, impact]) => {
        const a = attr as AttributeType;
        updatedAttributes[a] = Math.min(5, updatedAttributes[a] + (impact || 0));
      });
    }

    // Update inventory
    let updatedInventory = [...gameState.character.inventory];
    if (choice.itemGain) {
      updatedInventory.push(choice.itemGain);
    }

    // Scene transition logic
    let nextScene = STORY_SCENES[choice.consequence] || STORY_SCENES['1_mundo_comum'];

    setGameState(prev => ({
      ...prev,
      character: {
        ...prev.character,
        traits: updatedTraits,
        attributes: updatedAttributes,
        inventory: updatedInventory
      },
      currentScene: nextScene,
      history: [...prev.history, choice.text]
    }));
  };

  const startCombat = (enemyType: string = 'default') => {
    const enemies: Record<string, any> = {
      vanguard: {
        name: "Carniçais do Éter",
        description: "Criaturas vorazes atraídas pela energia dos batedores.",
        prob: 45
      },
      shadow: {
        name: "Sombra de Si Mesmo",
        description: "O reflexo distorcido de seus próprios medos.",
        prob: 30
      },
      default: {
        name: "Guardião Encapuzado",
        description: "Um adversário ágil que utiliza o medo como arma.",
        prob: 40
      }
    };

    const enemy = enemies[enemyType] || enemies.default;

    setGameState(prev => ({
      ...prev,
      isCombat: true,
      combatState: {
        enemyName: enemy.name,
        enemyDescription: enemy.description,
        victoryProbability: enemy.prob,
        turnCount: 1,
        log: [`O combate contra ${enemy.name} começa!`],
        isFinished: false
      }
    }));
  };

  const handleCombatAction = (action: string) => {
    if (!gameState.combatState) return;
    
    const nextCombatState = calculateCombatAction(action, gameState.combatState, gameState.character);
    
    setGameState(prev => ({
      ...prev,
      combatState: nextCombatState
    }));

    if (nextCombatState.isFinished) {
      setTimeout(() => {
        // Resolve combat
        let nextSceneId = '1_mundo_comum';
        if (gameState.currentScene.id === '6_testes') nextSceneId = '7_aproximacao';
        if (gameState.currentScene.id === '8_ordalia') nextSceneId = '9_recompensa';

        setGameState(prev => ({
          ...prev,
          isCombat: false,
          currentScene: {
            ...STORY_SCENES[nextSceneId],
            text: nextCombatState.outcome === 'victory' 
              ? `# Vitória!\n\n${STORY_SCENES[nextSceneId].text}`
              : `# Derrota Amarga\n\nVocê foi superado, mas o destino ainda não desistiu de você. Com esforço, você se levanta e continua.\n\n${STORY_SCENES[nextSceneId].text}`,
          }
        }));
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#1A1A1A] font-serif selection:bg-black selection:text-white">
      {!isTestStarted ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl w-full bg-white rounded-3xl p-12 shadow-2xl border border-black/5"
          >
            <div className="text-center mb-12">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 mb-4 block">Teste de Personalidade</span>
              <h1 className="text-4xl font-bold italic tracking-tighter">Quem é você no Ermo?</h1>
              <div className="mt-4 flex justify-center gap-1">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`h-1 w-8 rounded-full transition-all ${i <= currentQuestionIndex ? 'bg-black' : 'bg-black/5'}`} />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {creationStep === 'test' && (
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <p className="text-2xl leading-relaxed text-center italic opacity-80">
                    {PERSONALITY_QUESTIONS[currentQuestionIndex].text}
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {PERSONALITY_QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleTestOption(option)}
                        className="p-6 bg-[#F9F7F4] border border-black/5 rounded-2xl hover:border-black transition-all text-left group flex justify-between items-center"
                      >
                        <span className="text-lg font-medium">{option.text}</span>
                        <ChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {creationStep === 'archetype' && (
                <motion.div
                  key="archetype-selection"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center">
                    <h3 className="text-xs uppercase tracking-widest font-bold opacity-40 mb-6">Sugestões de Arquétipo</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {suggestedArchetypes.map((arch) => (
                        <button
                          key={arch.id}
                          onClick={() => selectArchetype(arch.id)}
                          className="p-6 bg-black text-white rounded-2xl hover:bg-zinc-800 transition-all text-left"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-xl font-bold italic">{arch.name}</h4>
                            <Zap size={16} className="opacity-50" />
                          </div>
                          <p className="text-xs opacity-70 leading-relaxed">{arch.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {creationStep === 'details' && (
                <motion.div
                  key="details-selection"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Nome do Personagem</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Kaelen"
                        className="w-full p-4 bg-[#F9F7F4] border border-black/5 rounded-xl focus:border-black outline-none transition-all font-bold italic text-xl"
                        onChange={(e) => setTempCharacter(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Sexo / Gênero</label>
                        <select 
                          className="w-full p-4 bg-[#F9F7F4] border border-black/5 rounded-xl focus:border-black outline-none transition-all font-bold"
                          onChange={(e) => setTempCharacter(prev => ({ ...prev, gender: e.target.value }))}
                        >
                          <option value="">Selecione...</option>
                          <option value="Masculino">Masculino</option>
                          <option value="Feminino">Feminino</option>
                          <option value="Não-binário">Não-binário</option>
                          <option value="Outro">Outro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Sexualidade</label>
                        <select 
                          className="w-full p-4 bg-[#F9F7F4] border border-black/5 rounded-xl focus:border-black outline-none transition-all font-bold"
                          onChange={(e) => setTempCharacter(prev => ({ ...prev, sexuality: e.target.value }))}
                        >
                          <option value="">Selecione...</option>
                          <option value="Heterossexual">Heterossexual</option>
                          <option value="Homossexual">Homossexual</option>
                          <option value="Bissexual">Bissexual</option>
                          <option value="Pansexual">Pansexual</option>
                          <option value="Assexual">Assexual</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      onClick={() => finalizeCharacter({ 
                        name: tempCharacter.name || "Sem Nome", 
                        gender: tempCharacter.gender || "Não definido", 
                        sexuality: tempCharacter.sexuality || "Não definido" 
                      })}
                      className="w-full py-6 bg-black text-white rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all mt-8"
                    >
                      Iniciar Jornada
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      ) : (
        <>
          {/* Header */}
      <header className="border-b border-black/10 p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <div>
          <h1 className="text-2xl font-bold tracking-tighter uppercase italic">Jornada do Herói</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-50">Crônicas Psicológicas</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setActiveTab('story')} className={`p-2 rounded-full transition-colors ${activeTab === 'story' ? 'bg-black text-white' : 'hover:bg-black/5'}`}>
            <Scroll size={20} />
          </button>
          <button onClick={() => setActiveTab('character')} className={`p-2 rounded-full transition-colors ${activeTab === 'character' ? 'bg-black text-white' : 'hover:bg-black/5'}`}>
            <User size={20} />
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`p-2 rounded-full transition-colors ${activeTab === 'inventory' ? 'bg-black text-white' : 'hover:bg-black/5'}`}>
            <Backpack size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          {activeTab === 'story' && (
            <motion.div 
              key="story"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {gameState.isCombat ? (
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-black/5">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-red-600 mb-1 block">Em Combate</span>
                      <h2 className="text-3xl font-bold italic">{gameState.combatState?.enemyName}</h2>
                      <p className="text-sm opacity-60 italic">{gameState.combatState?.enemyDescription}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-black italic mb-1">
                        {gameState.combatState?.victoryProbability}%
                      </div>
                      <div className="text-[10px] uppercase tracking-widest opacity-50">Chance de Vitória</div>
                    </div>
                  </div>

                  <div className="h-2 w-full bg-black/5 rounded-full mb-8 overflow-hidden">
                    <motion.div 
                      animate={{ width: `${gameState.combatState?.victoryProbability}%` }}
                      className="h-full bg-gradient-to-r from-red-500 to-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-xs uppercase tracking-widest font-bold opacity-40">Ações Disponíveis</h3>
                      <div className="grid grid-cols-1 gap-2">
                        <button 
                          disabled={gameState.combatState?.isFinished}
                          onClick={() => handleCombatAction('attack')}
                          className="flex items-center gap-3 p-4 rounded-xl border border-black/10 hover:bg-black hover:text-white transition-all group"
                        >
                          <Sword size={18} className="group-hover:scale-110 transition-transform" />
                          <div className="text-left">
                            <div className="font-bold">Atacar</div>
                            <div className="text-[10px] opacity-60">Aumenta vitória via força bruta</div>
                          </div>
                        </button>
                        <button 
                          disabled={gameState.combatState?.isFinished}
                          onClick={() => handleCombatAction('defend')}
                          className="flex items-center gap-3 p-4 rounded-xl border border-black/10 hover:bg-black hover:text-white transition-all group"
                        >
                          <Shield size={18} className="group-hover:scale-110 transition-transform" />
                          <div className="text-left">
                            <div className="font-bold">Defender</div>
                            <div className="text-[10px] opacity-60">Reduz pressão inimiga</div>
                          </div>
                        </button>
                        <button 
                          disabled={gameState.combatState?.isFinished}
                          onClick={() => handleCombatAction('negotiate')}
                          className="flex items-center gap-3 p-4 rounded-xl border border-black/10 hover:bg-black hover:text-white transition-all group"
                        >
                          <MessageSquare size={18} className="group-hover:scale-110 transition-transform" />
                          <div className="text-left">
                            <div className="font-bold">Negociar</div>
                            <div className="text-[10px] opacity-60">Busca resolução pacífica</div>
                          </div>
                        </button>
                        <button 
                          disabled={gameState.combatState?.isFinished}
                          onClick={() => handleCombatAction('intimidate')}
                          className="flex items-center gap-3 p-4 rounded-xl border border-black/10 hover:bg-black hover:text-white transition-all group"
                        >
                          <Skull size={18} className="group-hover:scale-110 transition-transform" />
                          <div className="text-left">
                            <div className="font-bold">Intimidar</div>
                            <div className="text-[10px] opacity-60">Risco alto, recompensa alta</div>
                          </div>
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#F9F7F4] rounded-2xl p-6 h-[300px] flex flex-col">
                      <h3 className="text-xs uppercase tracking-widest font-bold opacity-40 mb-4">Log de Batalha</h3>
                      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                        {gameState.combatState?.log.map((entry, i) => (
                          <motion.p 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            key={i} 
                            className={`text-sm italic leading-relaxed ${i === gameState.combatState!.log.length - 1 ? 'font-bold text-black' : 'opacity-40'}`}
                          >
                            {entry}
                          </motion.p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="prose prose-stone max-w-none">
                    <div className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-2">{gameState.currentScene.location}</div>
                    <Markdown components={{
                      h1: ({node, ...props}) => <h1 className="text-5xl font-bold italic tracking-tighter mb-8" {...props} />,
                      p: ({node, ...props}) => <p className="text-xl leading-relaxed opacity-80 mb-6" {...props} />,
                    }}>
                      {gameState.currentScene.text}
                    </Markdown>
                  </div>

                  <div className="grid grid-cols-1 gap-4 pt-8">
                    {gameState.currentScene.choices.map((choice) => (
                      <button
                        key={choice.id}
                        onClick={() => handleChoice(choice)}
                        className="group flex items-center justify-between p-6 bg-white border border-black/5 rounded-2xl hover:border-black transition-all text-left shadow-sm hover:shadow-md"
                      >
                        <span className="text-lg font-medium">{choice.text}</span>
                        <ChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {activeTab === 'character' && (
            <motion.div 
              key="character"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-3xl p-12 shadow-xl border border-black/5">
                <div className="flex items-center gap-6 mb-12">
                  <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center text-white">
                    <User size={48} />
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold italic">{gameState.character.name}</h2>
                    <p className="text-sm uppercase tracking-widest opacity-50 font-bold">
                      {gameState.character.archetype} • {gameState.character.gender} • {gameState.character.sexuality}
                    </p>
                    <div className="flex gap-4 mt-2">
                      <span className="text-xs bg-black/5 px-2 py-1 rounded">Nível {gameState.character.level}</span>
                      <span className="text-xs bg-black/5 px-2 py-1 rounded">{gameState.character.experience} XP</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                  <AttributeCard 
                    type="Força" 
                    value={gameState.character.attributes[AttributeType.STRENGTH]} 
                    trauma={gameState.character.trauma[AttributeType.STRENGTH]} 
                    icon={Sword} 
                    recoveryIcon={Flame} 
                    recoveryLabel="Comida"
                  />
                  <AttributeCard 
                    type="Agilidade" 
                    value={gameState.character.attributes[AttributeType.AGILITY]} 
                    trauma={gameState.character.trauma[AttributeType.AGILITY]} 
                    icon={Zap} 
                    recoveryIcon={Droplets} 
                    recoveryLabel="Água"
                  />
                  <AttributeCard 
                    type="Astúcia" 
                    value={gameState.character.attributes[AttributeType.WITS]} 
                    trauma={gameState.character.trauma[AttributeType.WITS]} 
                    icon={Brain} 
                    recoveryIcon={Moon} 
                    recoveryLabel="Sono"
                  />
                  <AttributeCard 
                    type="Empatia" 
                    value={gameState.character.attributes[AttributeType.EMPATHY]} 
                    trauma={gameState.character.trauma[AttributeType.EMPATHY]} 
                    icon={Heart} 
                    recoveryIcon={Users} 
                    recoveryLabel="Simpatia"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xs uppercase tracking-widest font-bold opacity-40 mb-6">Eixos Psicológicos</h3>
                    <TraitAxis labelA="Prudência" labelB="Curiosidade" value={gameState.character.traits[PsychologicalTrait.CURIOSITY]} iconA={Shield} iconB={Eye} />
                    <TraitAxis labelA="Ceticismo" labelB="Fervor" value={gameState.character.traits[PsychologicalTrait.FERVOR]} iconA={Brain} iconB={Flame} />
                    <TraitAxis labelA="Implacabilidade" labelB="Misericórdia" value={gameState.character.traits[PsychologicalTrait.MERCY]} iconA={Skull} iconB={Heart} />
                    <TraitAxis labelA="Estratégia" labelB="Temeridade" value={gameState.character.traits[PsychologicalTrait.RASHNESS]} iconA={Settings} iconB={Zap} />
                    <TraitAxis labelA="Doutrina" labelB="Instinto" value={gameState.character.traits[PsychologicalTrait.INSTINCT]} iconA={Scroll} iconB={Moon} />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-widest font-bold opacity-40 mb-6">Perícias</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {Object.entries(gameState.character.skills).map(([skill, value]) => (
                        <div key={skill} className="flex justify-between items-center p-3 bg-black/5 rounded-xl">
                          <span className="text-xs font-bold uppercase tracking-wider">{skill}</span>
                          <span className="text-sm font-black italic">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div 
              key="inventory"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-white p-6 rounded-2xl border border-black/5 flex justify-between items-center">
                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-40">Capacidade de Carga</h3>
                  <p className="text-2xl font-bold italic">{currentWeight} / {gameState.character.maxCapacity} kg</p>
                </div>
                <div className="h-2 w-32 bg-black/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${(currentWeight / gameState.character.maxCapacity) * 100}%` }}
                    className={`h-full ${currentWeight > gameState.character.maxCapacity ? 'bg-red-500' : 'bg-black'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {gameState.character.inventory.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm hover:shadow-md transition-all flex flex-col">
                    <div className="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center mb-4">
                      <Scroll size={20} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] opacity-50 uppercase tracking-tighter">{item.type}</p>
                      <p className="text-[10px] font-bold opacity-30">{item.weight}kg</p>
                    </div>
                    <p className="text-sm italic opacity-70 mb-6 flex-1">{item.description}</p>
                    
                    {(item.type === 'consumable' || item.type === 'relic') && (
                      <button 
                        onClick={() => handleUseItem(item)}
                        className="w-full py-2 bg-black text-white rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-zinc-800 transition-colors"
                      >
                        Usar Item
                      </button>
                    )}
                  </div>
                ))}
                {gameState.character.inventory.length === 0 && (
                  <div className="col-span-full text-center py-20 opacity-30 italic">
                    Sua mochila está vazia...
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer / Stats Bar */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-black/5 flex justify-center gap-8 text-[10px] uppercase tracking-widest font-bold opacity-40">
        <div className="flex items-center gap-2"><User size={12} /> {gameState.character.name}</div>
        <div className="flex items-center gap-2"><Brain size={12} /> {gameState.character.archetype}</div>
        <div className="flex items-center gap-2"><Backpack size={12} /> {gameState.character.inventory.length} Itens</div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 10px;
        }
      `}</style>
        </>
      )}
    </div>
  );
}
