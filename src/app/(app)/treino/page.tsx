"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Exercise {
  id: string;
  name: string;
  category: string;
  machine: string;
  sets: string;
  reps: string;
  rir: string;
  rest: string;
  lastWeight: string;
  targetWeight: string;
  tips: string;
}

const WORKOUT_SPLITS = [
  { id: "A", name: "Treino A", focus: "Empurrar: peito, ombros e tr?ceps" },
  { id: "B", name: "Treino B", focus: "Puxar: costas e b?ceps" },
  { id: "C", name: "Treino C", focus: "Pernas: quadr?ceps e panturrilhas" },
  { id: "D", name: "Treino D", focus: "Parte superior: for?a e volume" },
  { id: "E", name: "Treino E", focus: "Pernas: posterior e gl?teos" },
  { id: "F", name: "Treino F", focus: "Parte superior: varia??o" },
  { id: "G", name: "Treino G", focus: "Recupera??o ativa e mobilidade" },
];

const EXERCISES: Record<string, Exercise[]> = {
  A: [
    {
      id: "ex1",
      name: "Supino Reto com Halteres",
      category: "Peitoral Maior",
      machine: "Banco Reto + Halteres",
      sets: "3 séries",
      reps: "10-12 reps",
      rir: "RIR 2",
      rest: "90s",
      lastWeight: "A definir",
      targetWeight: "16.0 kg",
      tips: "Ajuste a escápula em adução e desça com os cotovelos a 45-60 graus do tronco.",
    },
    {
      id: "ex2",
      name: "Supino Inclinado Articulado",
      category: "Porção Clavicular (Superior)",
      machine: "Máquina Hammer / Inclinada #18",
      sets: "3 séries",
      reps: "10-12 reps",
      rir: "RIR 1-2",
      rest: "90s",
      lastWeight: "A definir",
      targetWeight: "20.0 kg / lado",
      tips: "Movimento contínuo mantendo os ombros para trás sem perder contato com o encosto.",
    },
    {
      id: "ex3",
      name: "Desenvolvimento com Halteres",
      category: "Deltoide Anterior / Lateral",
      machine: "Banco a 75 graus",
      sets: "3 séries",
      reps: "10-12 reps",
      rir: "RIR 1",
      rest: "75s",
      lastWeight: "A definir",
      targetWeight: "12.0 kg",
      tips: "Empurre alinhando o peso acima da cabeça sem hiperextender a coluna lombar.",
    },
    {
      id: "ex4",
      name: "Elevação Lateral na Polia",
      category: "Deltoide Lateral",
      machine: "Crossover / Polia Baixa",
      sets: "3 séries",
      reps: "12-15 reps",
      rir: "RIR 0-1",
      rest: "60s",
      lastWeight: "A definir",
      targetWeight: "7.5 kg",
      tips: "Puxe na diagonal do plano escapular com leve inclinação do tronco.",
    },
    {
      id: "ex5",
      name: "Tríceps na Polia com Corda",
      category: "Tríceps - Cabeça Lateral & Longa",
      machine: "Polia Alta + Corda",
      sets: "3 séries",
      reps: "12-15 reps",
      rir: "RIR 0-1",
      rest: "60s",
      lastWeight: "A definir",
      targetWeight: "25.0 kg",
      tips: "Abra a corda no final da extensão com contração de pico de 1 segundo.",
    },
  ],
  B: [
    {
      id: "ex8",
      name: "Remada Unilateral com Halter",
      category: "Costas - Controle unilateral",
      machine: "Banco + halter",
      sets: "3 séries",
      reps: "10-12 reps",
      rir: "RIR 2",
      rest: "75s",
      lastWeight: "A definir",
      targetWeight: "A definir",
      tips: "Mantenha o tronco apoiado e conduza o cotovelo em direção ao quadril.",
    },
    {
      id: "ex9",
      name: "Face Pull na Polia",
      category: "Deltoide posterior / escapulares",
      machine: "Polia alta + corda",
      sets: "3 séries",
      reps: "12-15 reps",
      rir: "RIR 2",
      rest: "60s",
      lastWeight: "A definir",
      targetWeight: "A definir",
      tips: "Use carga controlada e mantenha os ombros confortáveis durante o movimento.",
    },
    {
      id: "ex10",
      name: "Rosca Direta com Halteres",
      category: "Bíceps",
      machine: "Halteres",
      sets: "3 séries",
      reps: "10-12 reps",
      rir: "RIR 2",
      rest: "60s",
      lastWeight: "A definir",
      targetWeight: "A definir",
      tips: "Evite balançar o tronco e use uma amplitude confortável.",
    },
    {
      id: "ex6",
      name: "Puxada Alta na Polia (Pronada)",
      category: "Costas - Largura",
      machine: "Polia Dupla #14",
      sets: "4 séries",
      reps: "8-10 reps",
      rir: "RIR 1-2",
      rest: "90s",
      lastWeight: "A definir",
      targetWeight: "50.0 kg",
      tips: "Foque em puxar com os cotovelos direcionados ao quadril.",
    },
    {
      id: "ex7",
      name: "Remada Baixa Triângulo",
      category: "Costas - Densidade",
      machine: "Remada Sentada #08",
      sets: "4 séries",
      reps: "8-10 reps",
      rir: "RIR 1",
      rest: "90s",
      lastWeight: "A definir",
      targetWeight: "55.0 kg",
      tips: "Tronco firme a 80 graus, evite balanço excessivo da lombar.",
    },
  ],
};

function createExercise(id: string, name: string, category: string, machine: string, tips: string): Exercise {
  return { id, name, category, machine, sets: "3 s?ries", reps: "8-12 reps", rir: "RIR 2-3", rest: "75s", lastWeight: "A definir", targetWeight: "A definir", tips };
}

const EXTRA_EXERCISES: Record<string, Exercise[]> = {
  C: [
    createExercise("c1", "Agachamento no Smith", "Quadr?ceps e gl?teos", "Smith / barra guiada", "Use amplitude confort?vel e mantenha os p?s firmes."),
    createExercise("c2", "Leg Press 45?", "Quadr?ceps", "Leg press", "Des?a sem tirar o quadril do encosto."),
    createExercise("c3", "Cadeira Extensora", "Quadr?ceps", "Cadeira extensora", "Suba com controle e evite impulso."),
    createExercise("c4", "Mesa Flexora", "Posterior de coxa", "Mesa flexora", "Controle a volta e mantenha o quadril apoiado."),
    createExercise("c5", "Panturrilha no Leg Press", "Panturrilhas", "Leg press", "Fa?a amplitude confort?vel sem quicar no final."),
  ],
  D: [
    createExercise("d1", "Supino Inclinado com Halteres", "Peito", "Banco inclinado + halteres", "Mantenha os ombros apoiados e controle a descida."),
    createExercise("d2", "Remada com Apoio no Peito", "Costas", "Banco inclinado + halteres", "Puxe os cotovelos para tr?s sem encolher os ombros."),
    createExercise("d3", "Desenvolvimento na M?quina", "Ombros", "M?quina de ombros", "Use uma amplitude sem desconforto."),
    createExercise("d4", "Eleva??o Lateral com Halteres", "Deltoide lateral", "Halteres", "Eleve at? uma altura confort?vel sem embalo."),
    createExercise("d5", "Tr?ceps na Corda", "Tr?ceps", "Polia alta + corda", "Mantenha os cotovelos pr?ximos ao corpo."),
  ],
  E: [
    createExercise("e1", "Levantamento Romeno com Halteres", "Posterior e gl?teos", "Halteres", "Leve o quadril para tr?s e mantenha a coluna neutra."),
    createExercise("e2", "Hip Thrust", "Gl?teos", "Banco + barra ou m?quina", "Finalize contraindo os gl?teos sem hiperestender a lombar."),
    createExercise("e3", "Cadeira Flexora", "Posterior de coxa", "Cadeira flexora", "Fa?a a flex?o com controle e sem tirar o quadril do banco."),
    createExercise("e4", "Agachamento B?lgaro", "Gl?teos e quadr?ceps", "Banco + halteres", "Use apoio se necess?rio e ajuste a passada ao seu conforto."),
    createExercise("e5", "Panturrilha em P?", "Panturrilhas", "M?quina ou halteres", "Suba e des?a com controle."),
  ],
  F: [
    createExercise("f1", "Puxada Neutra", "Costas", "Polia alta + pegador neutro", "Puxe os cotovelos para baixo sem balan?ar o tronco."),
    createExercise("f2", "Remada Unilateral na Polia", "Costas", "Polia baixa", "Mantenha o tronco est?vel e iguale os lados."),
    createExercise("f3", "Crucifixo Inverso", "Deltoide posterior", "Peck deck ou halteres", "Use carga leve e controle a abertura."),
    createExercise("f4", "Rosca Martelo", "B?ceps e antebra?o", "Halteres", "Mantenha os punhos neutros e evite balan?ar."),
    createExercise("f5", "Rosca na Polia", "B?ceps", "Polia baixa", "Mantenha os cotovelos pr?ximos ao tronco."),
  ],
  G: [
    createExercise("g1", "Caminhada leve", "Recupera??o cardiovascular", "Esteira ou ?rea externa", "Mantenha ritmo confort?vel e consiga conversar."),
    createExercise("g2", "Mobilidade de quadril", "Mobilidade", "Peso corporal", "Fa?a movimentos suaves, sem for?ar dor ou amplitude."),
    createExercise("g3", "Mobilidade tor?cica", "Mobilidade", "Peso corporal", "Respire com calma e fa?a movimentos controlados."),
  ],
};

const getExercises = (id: string): Exercise[] => EXERCISES[id] ?? EXTRA_EXERCISES[id] ?? [];

const getWorkoutDays = (frequency: number) => {
  if (frequency === 1) {
    const fullBody = [...getExercises("A").slice(0, 2), ...getExercises("B").slice(0, 1), ...getExercises("C").slice(0, 2), ...getExercises("D").slice(3, 4)];
    return [{ id: "A", name: "Treino A", focus: "Corpo inteiro", tag: "HOJE", exercises: fullBody }];
  }
  if (frequency === 2) {
    return [
      { id: "A", name: "Treino A", focus: "Parte superior", tag: "HOJE", exercises: [...getExercises("A").slice(0, 2), ...getExercises("B").slice(0, 3)] },
      { id: "B", name: "Treino B", focus: "Pernas: quadriceps e posterior", tag: "PROXIMO", exercises: [...getExercises("C"), ...getExercises("E").slice(0, 2)] },
    ];
  }
  const ids = frequency === 3 ? ["A", "B", "C"] : frequency === 4 ? ["A", "C", "B", "E"] : frequency === 5 ? ["A", "B", "C", "D", "E"] : ["A", "B", "C", "D", "F", "E", "G"].slice(0, frequency);
  return ids.map((id, index) => {
    const split = WORKOUT_SPLITS.find((item) => item.id === id)!;
    return { ...split, tag: index === 0 ? "HOJE" : "PROXIMO", exercises: getExercises(id) };
  });
};

export default function TreinoPage() {
  const [activeSplit, setActiveSplit] = useState("A");
  const [goal, setGoal] = useState<string | null>(null);
  const [frequencyDays, setFrequencyDays] = useState(5);
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("fitlife_profile");
      if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        setGoal(profile.goal ?? null);
        setFrequencyDays(Math.min(7, Math.max(1, Number(profile.frequencyDays) || 5)));
      }
    } catch {
      setGoal(null);
    }
  }, []);
  const workoutDays = getWorkoutDays(frequencyDays);
  const activeWorkout = workoutDays.find((day) => day.id === activeSplit) ?? workoutDays[0] ?? { id: "A", name: "Treino A", focus: "Corpo inteiro", tag: "HOJE", exercises: getExercises("A") };
  const exercises: Exercise[] = activeWorkout.exercises;
  const cardioMinutes = goal === "cutting" || goal === "conditioning" ? "20-30 min" : "15-20 min";

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface">
      {/* Top Header */}
      <header className="sticky top-0 w-full z-40 pt-safe bg-surface/85 backdrop-blur-xl border-b border-white/5">
        <div className="h-16 px-4 flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h1 className="font-display text-lg font-bold text-on-surface">Ficha de Treino</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/equipamentos"
              className="px-2.5 py-1 rounded-xl bg-surface-container border border-white/5 text-[11px] font-semibold text-primary flex items-center gap-1 hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              <span>Aparelhos</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-3 pb-8 flex flex-col gap-5">
        {/* Context & Periodização */}
        <section className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
              Dia 1 • Início do Ciclo
            </span>
            <span className="text-[10px] text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-full">
              Treino Inicial
            </span>
          </div>
          <h2 className="font-display text-xl font-bold text-on-surface">Divisão Muscular Prescrita</h2>
          <p className="text-xs text-on-surface-variant">Treino de hoje: {activeWorkout.focus}. O plano mostra {frequencyDays} dia(s) de musculacao na semana e inclui cardio em cada sessao exibida.</p>
        </section>

        {/* Workout Split Switcher */}
        <section className="w-full">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {workoutDays.map((split) => {
              const isSelected = activeSplit === split.id;
              return (
                <button
                  key={split.id}
                  onClick={() => setActiveSplit(split.id)}
                  className={`flex-shrink-0 flex flex-col gap-1 p-3 rounded-2xl text-left min-w-[145px] transition-all border active:scale-95 ${
                    isSelected
                      ? "bg-surface-container-high border-primary/40 shadow-lg shadow-primary/5"
                      : "bg-surface-container-low border-white/5 text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`font-display text-sm font-bold ${
                        isSelected ? "text-primary" : "text-on-surface-variant"
                      }`}
                    >
                      {split.name}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        split.tag === "HOJE"
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {split.tag}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-on-surface line-clamp-1">{split.focus}</p>
                  <span className="text-[10px] text-on-surface-variant">
                    {split.exercises.length} exercícios • {frequencyDays}x/semana
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Metodologia de Execução (Estilo Renato Cariani) */}
        <section className="p-3.5 rounded-2xl bg-surface-container border border-primary/20 flex flex-col gap-2.5 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">fitness_center</span>
              <span className="text-xs font-bold text-on-surface">Diretrizes de Treino Cariani</span>
            </div>
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase">
              Alta Sobrecarga
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded-xl bg-surface-container-low border border-white/5 flex flex-col gap-0.5">
              <span className="font-bold text-on-surface flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Cadência 3-0-1
              </span>
              <span className="text-[10px] text-on-surface-variant">3s na descida controlada; subida explosiva.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-surface-container-low border border-white/5 flex flex-col gap-0.5">
              <span className="font-bold text-on-surface flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                RIR 1-2 (Reserva)
              </span>
              <span className="text-[10px] text-on-surface-variant">Pare a 1 ou 2 reps da falha real do músculo.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-surface-container-low border border-white/5 flex flex-col gap-0.5">
              <span className="font-bold text-on-surface flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                Descanso Sério
              </span>
              <span className="text-[10px] text-on-surface-variant">60s a 90s para recuperar o ATP muscular.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-surface-container-low border border-white/5 flex flex-col gap-0.5">
              <span className="font-bold text-on-surface flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed" />
                Feeder Sets
              </span>
              <span className="text-[10px] text-on-surface-variant">1 série de aquecimento antes da carga total.</span>
            </div>
          </div>
        </section>

        {/* Workout Hero Overview Card */}
        <section className="relative overflow-hidden rounded-2xl bg-surface-container p-4 border border-white/5 shadow-xl flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                Treino de Hoje
              </span>
              <h3 className="font-display text-lg font-bold text-on-surface">{activeWorkout.name}: {activeWorkout.focus}</h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Estimativa: {activeWorkout.exercises.length * 8 + 15} min • {activeWorkout.exercises.length} exercícios • cardio incluído
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-surface-container-high border border-white/5 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-[24px]">fitness_center</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              href="/treino/ativo"
              className="flex-1 min-h-[46px] rounded-xl bg-primary text-on-primary font-display text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">play_circle</span>
              <span>Iniciar Modo de Treino Ativo</span>
            </Link>
            <Link
              href="/treino/substituicao"
              className="min-h-[46px] px-3 rounded-xl bg-surface-container-high border border-white/5 text-secondary text-xs font-semibold flex items-center justify-center gap-1 hover:bg-surface-variant active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
              <span>Aparelho Ocupado?</span>
            </Link>
          </div>
        </section>

        <section className="rounded-2xl border border-primary/20 bg-primary/10 p-4 flex flex-col gap-1.5" aria-label="Cardio recomendado">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined">directions_run</span>
            <h3 className="text-sm font-bold">Cardio do {activeWorkout.name}</h3>
          </div>
          <p className="text-xs text-on-surface">{cardioMinutes} em intensidade leve a moderada ap?s a muscula??o ou em outro hor?rio. Ajuste o ritmo ? sua recupera??o e interrompa se sentir dor ou mal-estar.</p>
        </section>
        {/* Exercise List */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-display text-sm font-bold text-on-surface">Sequência de Exercícios</h3>
            <span className="text-xs text-on-surface-variant">{exercises.length} movimentos</span>
          </div>

          <div className="flex flex-col gap-3">
            {exercises.map((exercise, index) => (
              <div
                key={exercise.id}
                className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-surface-container border border-white/5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-surface-container-high border border-white/5 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <h4 className="text-xs font-bold text-on-surface truncate">{exercise.name}</h4>
                      <span className="text-[10px] text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px] text-secondary">tune</span>
                        {exercise.machine}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/treino/substituicao?exercise=${encodeURIComponent(exercise.name)}`}
                    className="p-1.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface-variant hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">swap_horiz</span>
                  </Link>
                </div>

                {/* Target Chips */}
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className="bg-surface-container-low p-1.5 rounded-xl border border-white/5">
                    <span className="text-[9px] uppercase text-on-surface-variant block">Séries</span>
                    <span className="text-xs font-bold text-on-surface">{exercise.sets}</span>
                  </div>
                  <div className="bg-surface-container-low p-1.5 rounded-xl border border-white/5">
                    <span className="text-[9px] uppercase text-on-surface-variant block">Reps</span>
                    <span className="text-xs font-bold text-on-surface">{exercise.reps}</span>
                  </div>
                  <div className="bg-surface-container-low p-1.5 rounded-xl border border-white/5">
                    <span className="text-[9px] uppercase text-on-surface-variant block">Carga Alvo</span>
                    <span className="text-xs font-bold text-primary">{exercise.targetWeight}</span>
                  </div>
                  <div className="bg-surface-container-low p-1.5 rounded-xl border border-white/5">
                    <span className="text-[9px] uppercase text-on-surface-variant block">Descanso</span>
                    <span className="text-xs font-bold text-secondary">{exercise.rest}</span>
                  </div>
                </div>

                {/* Technical Tip */}
                <div className="flex items-start gap-2 bg-surface-container-low/70 px-2.5 py-2 rounded-xl text-[11px] text-on-surface-variant border border-white/5">
                  <span className="material-symbols-outlined text-primary text-[14px] shrink-0 mt-0.5">
                    tips_and_updates
                  </span>
                  <p className="line-clamp-2 leading-relaxed">{exercise.tips}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
