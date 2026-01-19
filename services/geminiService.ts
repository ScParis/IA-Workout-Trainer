import { GoogleGenAI, Type } from "@google/genai";
import { Exercise, WorkoutDay, ChatMessage, ExerciseAlternative, WorkoutProgress } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const continueConversation = async (history: ChatMessage[]): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: history,
        });
        const text = response.text;
        if (text) {
            return text;
        }
        return "Desculpe, não consegui pensar em uma resposta. Você pode tentar reformular?";
    } catch (error) {
        console.error("Erro na chamada da API Gemini (Conversa):", error);
        return `Erro ao conectar com a IA: ${error instanceof Error ? error.message : "Erro desconhecido"}`;
    }
};

const workoutPlanSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            day: { type: Type.NUMBER, description: "Número do dia da semana (1-7)" },
            title: { type: Type.STRING, description: "Título do treino do dia, ex: 'DIA 1: PEITO E TRÍCEPS'" },
            focus: { type: Type.STRING, description: "Breve foco do treino, ex: '(Foco em Força e Hipertrofia)'" },
            exercises: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING, description: "Nome do exercício seguido OBRIGATORIAMENTE das SÉRIES e REPETIÇÕES entre parênteses. Exemplo exato: 'Supino Reto (4x10-12)' ou 'Rosca Direta (3x12)'." },
                        method: { type: Type.STRING, description: "Instruções de execução OBRIGATÓRIAS. Deve ser formatado como uma lista de bullet points, onde cada passo começa com '- ' e uma nova linha. Inclua detalhes biomecânicos e de segurança." },
                        slug: { type: Type.STRING, description: "Uma string única, em minúsculas, separada por hífens, ex: 'barbell-bench-press'" },
                        restTime: { type: Type.NUMBER, description: "Tempo de descanso entre as séries em segundos." },
                    },
                    required: ['name', 'method', 'slug', 'restTime']
                }
            }
        },
        required: ['day', 'title', 'focus', 'exercises']
    }
};

export const finalizeWorkoutPlan = async (history: ChatMessage[]): Promise<WorkoutDay[]> => {
    const finalPrompt = `
    Aja como um personal trainer de elite focado em hipertrofia e biomecânica. Crie um plano de treino de 7 dias completo com base na conversa anterior.
    
    REGRAS CRÍTICAS DE FORMATAÇÃO (Siga estritamente):
    1. Campo 'name': DEVE incluir o nome do exercício E as séries/repetições entre parênteses.
       - ERRADO: "Supino Reto"
       - CORRETO: "Supino Reto (4x8-10)"
    
    2. Campo 'method': DEVE ser uma lista de dicas claras e acionáveis, formatada com bullet points.
       - Use o caractere "- " (hífen e espaço) para iniciar cada dica.
       - Pule uma linha entre cada dica.
       - Inclua 3 a 4 dicas focadas em execução perfeita, respiração e segurança.
    
    3. O dia 7 deve ser descanso ou recuperação ativa.
    
    Gere um JSON seguindo estritamente o schema fornecido.
    `;
    
    const finalHistory = [...history, { role: 'user', parts: [{ text: finalPrompt }] }];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: finalHistory,
            config: {
                responseMimeType: "application/json",
                responseSchema: workoutPlanSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Erro na chamada da API Gemini (Finalização do Plano):", error);
        throw new Error("Não foi possível gerar o plano de treino em JSON.");
    }
};

export const analyzeAndImproveWorkoutPlan = async (userPlan: string, userGoal: string): Promise<WorkoutDay[]> => {
    const prompt = `
    Aja como um personal trainer de elite, especialista em fisiologia do esporte e biomecânica. Sua tarefa é analisar o plano de treino fornecido pelo usuário, identificar pontos de melhoria e reestruturá-lo para otimizar para o objetivo principal do usuário.
    
    PLANO DE TREINO DO USUÁRIO PARA ANÁLISE:
    ---
    ${userPlan}
    ---
    
    OBJETIVO PRINCIPAL DO USUÁRIO:
    ---
    ${userGoal}
    ---

    SUA TAREFA:
    1.  **Interprete o Plano:** Leia e entenda a estrutura de treino do usuário, mesmo que esteja mal formatada. Identifique a divisão, os exercícios, séries e repetições.
    2.  **Analise Criticamente:** Avalie o plano em busca de desequilíbrios, má seleção de exercícios, frequência inadequada, ordem não otimizada e possíveis redundâncias, sempre considerando o objetivo de "${userGoal}".
    3.  **Otimize e Reestruture:** Com base na sua análise, melhore o plano para melhor atingir o objetivo de "${userGoal}". Você pode substituir exercícios, ajustar séries/repetições/descanso, alterar a ordem e otimizar a rotina.
    4.  **Formate a Saída:** Gere um novo plano de treino de 7 dias completo. O resultado DEVE ser um JSON que segue estritamente o schema fornecido.
    
    REGRAS CRÍTICAS DE FORMATAÇÃO PARA O JSON DE SAÍDA:
    -   **'name'**: OBRIGATORIAMENTE deve incluir o nome do exercício E as séries/repetições entre parênteses. (Ex: "Supino Inclinado c/ Halteres (4x8-10)").
    -   **'method'**: OBRIGATORIAMENTE deve ser uma lista de 3-4 dicas de execução em formato de bullet points (iniciando com "- ").
    -   **'slug'**: Crie um slug único em minúsculas e separado por hífens.
    -   **'restTime'**: Forneça um tempo de descanso ideal em segundos, alinhado com o objetivo do usuário.
    -   **Dia 7**: Deve ser um dia de descanso ou recuperação ativa (cardio leve, mobilidade).
    
    Agora, analise o plano do usuário e gere o JSON otimizado para o objetivo dele.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: workoutPlanSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Erro na chamada da API Gemini (Análise do Plano):", error);
        throw new Error("Não foi possível analisar e gerar o plano de treino a partir do texto fornecido.");
    }
};


const alternativesSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "Nome do exercício seguido de (Séries x Repetições). Ex: 'Supino Inclinado (3x10-12)'" },
        method: { type: Type.STRING, description: "Instruções detalhadas em lista de bullet points (iniciando cada linha com '- '). Foco na execução correta." },
        restTime: { type: Type.NUMBER, description: "Tempo de descanso sugerido em segundos." },
      },
      required: ['name', 'method', 'restTime'],
    },
  };

export const getExerciseAlternatives = async (
    exercise: Exercise,
    allExistingExercises: string[]
): Promise<ExerciseAlternative[]> => {
    const exerciseName = exercise.name.split(' (')[0].trim();
    const userQuery = `Sugira 3 alternativas biomecanicamente similares para "${exerciseName}".
    
    REGRAS:
    - O nome DEVE incluir séries e repetições (Ex: "Nome (3x12)").
    - O campo 'method' DEVE ser uma lista de bullet points (iniciando com "- ") explicando a execução passo a passo.
    - Evite exercícios que já estão no plano: ${allExistingExercises.join(', ')}.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [{ parts: [{ text: userQuery }] }],
            config: {
                responseMimeType: "application/json",
                responseSchema: alternativesSchema,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Erro na chamada da API Gemini (Alternativas):", error);
        throw new Error("Não foi possível gerar alternativas de exercícios.");
    }
};

const newExerciseSchema = {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING, description: "Nome do exercício COM séries/repetições. Ex: 'Crucifixo Inclinado (3x12)'" },
      method: { type: Type.STRING, description: "Instruções em bullet points (iniciando com '- '). Explique a execução." },
      restTime: { type: Type.NUMBER, description: "Tempo de descanso sugerido em segundos." },
    },
    required: ['name', 'method', 'restTime'],
};

export const generateNewExercise = async (
    workout: WorkoutDay,
    existingExerciseNames: string[],
    muscleFocus: string,
): Promise<ExerciseAlternative> => {
    const prompt = `
    Sugira UM exercício excelente para o grupo muscular: "${muscleFocus}".
    
    Contexto:
    - Treino atual: ${workout.title} (${workout.focus}).
    - Não sugira: ${existingExerciseNames.join(', ')}.
    
    Formato Obrigatório:
    - Campo 'name': Deve incluir o nome e a carga de trabalho sugerida (Ex: "Nome do Exercício (3x10-12)").
    - Campo 'method': Deve conter instruções claras de execução formatadas como uma lista de tópicos com "- ".
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: newExerciseSchema,
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Erro na chamada da API Gemini (Novo Exercício):", error);
        throw new Error("Não foi possível gerar um novo exercício.");
    }
};


export const getGeneralTips = async (): Promise<string> => {
    const prompt = `Gere uma lista de 5 a 7 dicas essenciais para hipertrofia e progresso contínuo na musculação. As dicas devem ser práticas, acionáveis e fáceis de entender para um iniciante/intermediário. Formate a resposta em Markdown, usando títulos (##) para cada dica e um parágrafo explicativo. Responda em Português do Brasil.`;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        const text = response.text;
        if (text) {
            return text;
        }
        return "Não foi possível carregar as dicas no momento.";
    } catch (error) {
        console.error("Erro na chamada da API Gemini (Dicas):", error);
        return `Erro ao buscar dicas: ${error instanceof Error ? error.message : "Erro desconhecido"}`;
    }
};

export const generateWorkoutSummary = async (
    workout: WorkoutDay,
    progress: WorkoutProgress,
    durationInSeconds: number
): Promise<string> => {
    const durationInMinutes = Math.round(durationInSeconds / 60);
    const completedExercisesDetail = workout.exercises
        .filter(ex => progress[ex.slug] && progress[ex.slug].sets.length > 0)
        .map(ex => {
            const sets = progress[ex.slug].sets.map((s, i) => 
                `  - Série ${i+1}: ${s.weight || '0'}kg x ${s.reps || '0'} reps`
            ).join('\n');
            return `${ex.name}:\n${sets}`;
        }).join('\n\n');

    const prompt = `
    Gere um resumo técnico e motivacional de um treino finalizado, em Português do Brasil.
    Aja como um fisiologista do esporte e personal trainer de elite.
    
    **Dados do Treino:**
    - **Treino do Dia:** ${workout.title}
    - **Duração Total:** ${durationInMinutes} minutos
    - **Exercícios Realizados com Cargas Registradas:**
    ${completedExercisesDetail || "Nenhuma carga foi registrada para os exercícios completados."}

    **Estrutura da Sua Resposta (use Markdown):**
    
    **1. Análise de Performance:**
       - Faça um breve comentário geral sobre o treino.
       - Se houver detalhes de carga, comente sobre um ou dois exercícios chave. Ex: "Ótimo trabalho no Supino Inclinado, mover X kg por Y repetições é um excelente estímulo para o peitoral superior."
       - Se não houver cargas, apenas comente sobre a conclusão dos exercícios.

    **2. Sugestão para o Próximo Treino:**
       - Dê UMA sugestão clara e acionável para o próximo treino com foco similar.
       - Exemplo: "Para o próximo treino de 'Push', sugiro tentar aumentar a carga no 'Desenvolvimento Máquina' em 2kg, mantendo a mesma faixa de repetições. Foque na contração do ombro."

    **3. Dicas Pós-Treino:**
       - Forneça duas dicas rápidas sobre nutrição (ex: importância da proteína) e recuperação (ex: sono, hidratação).
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        const text = response.text;
        if (text) {
            return text;
        }
        return "Treino concluído com sucesso!";
    } catch (error) {
        console.error("Erro na chamada da API Gemini (Resumo):", error);
        return "Treino concluído! Não foi possível gerar o resumo.";
    }
};