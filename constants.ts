import { WorkoutDay } from './types';

export const TRANSITION_REST_TIME = 90; // 90 seconds

export const DEFAULT_WORKOUT_SCHEDULE: WorkoutDay[] = [
  { day: 1, title: 'DIA 1: PUSH A (Horizontal)', focus: '(Peito, Ombro Geral, Tríceps Volume)', exercises: [
    { name: 'Supino Inclinado c/ Halteres (4x8-10)', method: `Execução detalhada:
- Ajuste o banco entre 30° e 45°. Mantenha os pés firmes no chão.
- Desça os halteres em 3 segundos até a linha do peitoral superior.
- Empurre os halteres para cima convergindo levemente, mas sem tocá-los.
- Mantenha os cotovelos abaixo da linha dos ombros para proteger a articulação.`, slug: 'incline-dumbbell-bench-press', restTime: 120 },
    { name: 'Supino Reto c/ Barra (3x6-8)', method: `Execução detalhada:
- Mantenha os 5 pontos de contato: cabeça, ombros, glúteos e os dois pés.
- Pegada ligeiramente maior que a largura dos ombros.
- Desça a barra controladamente até tocar o meio do peito.
- Suba explosivamente sem "trancar" os cotovelos no topo.`, slug: 'barbell-bench-press', restTime: 150 },
    { name: 'Paralelas (Dips) (3x Falha)', method: `Execução detalhada:
- Incline o tronco para frente para enfatizar o peitoral.
- Desça até sentir um leve alongamento no ombro, sem forçar a articulação.
- Empurre para cima focando em contrair o peitoral e tríceps.
- Se não conseguir fazer livre, use a máquina (Graviton).`, slug: 'dip', restTime: 90 },
    { name: 'Desenvolvimento Máquina (4x8-10)', method: `Execução detalhada:
- Ajuste o assento para que as manoplas fiquem na altura do ombro.
- Mantenha as costas coladas no banco e o abdômen contraído.
- Empurre para cima até quase estender os braços.
- Controle a descida, não deixe o peso despencar.`, slug: 'military-press-machine', restTime: 120 },
    { name: 'Elevação Lateral na Polia (3x12-15)', method: `Execução detalhada:
- Posicione a polia na altura mais baixa. Fique de lado para a máquina.
- Puxe o cabo lateralmente até a altura do ombro.
- Mantenha o cotovelo levemente flexionado e fixo.
- Segure o retorno do peso para manter a tensão no deltoide lateral.`, slug: 'cable-lateral-raise', restTime: 75 },
    { name: 'Tríceps Corda (Pushdown) (3x12-15)', method: `Execução detalhada:
- Mantenha o tronco levemente inclinado e estático.
- Cole os cotovelos nas costelas; eles não devem se mover.
- Estenda o braço totalmente e "abra" a corda no final para contração máxima.
- Suba controlando o peso até o antebraço tocar o bíceps.`, slug: 'rope-triceps-pushdown', restTime: 75 },
    { name: 'Extensão Tríceps (Skull Crusher) (3x10-12)', method: `Execução detalhada:
- Deitado, segure a barra W com os braços estendidos acima do peito.
- Flexione os cotovelos levando a barra em direção à testa.
- Mantenha os cotovelos apontados para o teto, não deixe abrirem.
- Estenda os braços de volta à posição inicial isolando o tríceps.`, slug: 'skull-crusher', restTime: 90 },
  ]},
  { day: 2, title: 'DIA 2: PULL A (Vertical)', focus: '(Costas Largura, Bíceps Geral, Trapézio)', exercises: [
    { name: 'Puxada Alta Aberta (4x8-10)', method: `Execução detalhada:
- Segure a barra com uma pegada aberta e pronada (palmas para frente).
- Inicie o movimento retraindo as escápulas (ombros para baixo).
- Puxe a barra em direção ao peitoral superior, estufando o peito.
- Evite usar o balanço do corpo para puxar o peso.`, slug: 'wide-grip-lat-pulldown', restTime: 120 },
    { name: 'Remada Curvada c/ Barra (3x8-10)', method: `Execução detalhada:
- Tronco inclinado a 45° ou mais, coluna neutra e abdômen travado.
- Puxe a barra em direção ao umbigo, cotovelos próximos ao corpo.
- Esmague as costas no topo do movimento.
- Não deixe a coluna arredondar em momento algum.`, slug: 'bent-over-row', restTime: 150 },
    { name: 'Remada Sentada (Pegada Neutra) (3x10-12)', method: `Execução detalhada:
- Sente-se com a coluna reta. Use o puxador triângulo ou neutro.
- Alongue bem os braços na frente, deixando a escápula abrir.
- Puxe trazendo as mãos na direção do abdômen e retraia os ombros.
- Mantenha o peito estufado durante a puxada.`, slug: 'seated-cable-row', restTime: 90 },
    { name: 'Pullover no Cabo (3x12-15)', method: `Execução detalhada:
- Braços quase estendidos (leve flexão de cotovelo fixa).
- Puxe a barra da altura da cabeça até a coxa em um movimento de arco.
- Concentre-se em usar as dorsais, não o tríceps.
- Controle a volta até sentir o alongamento na axila.`, slug: 'cable-pullover', restTime: 75 },
    { name: 'Rosca Direta c/ Barra (3x8-10)', method: `Execução detalhada:
- Cotovelos fixos ao lado do tronco.
- Suba a barra contraindo o bíceps sem jogar os cotovelos para frente.
- Desça em 3 segundos resistindo à gravidade.
- Evite gangorrar o corpo para subir a carga.`, slug: 'barbell-curl', restTime: 120 },
    { name: 'Rosca Alternada c/ Halteres (3x10-12)', method: `Execução detalhada:
- Comece com a pegada neutra (martelo) ao lado do corpo.
- Ao subir, gire a palma da mão para cima (supinação).
- Contraia forte o bíceps no topo.
- Desça controladamente desfazendo o giro.`, slug: 'dumbbell-alternate-biceps-curl', restTime: 90 },
    { name: 'Rosca Martelo (3x12-15)', method: `Execução detalhada:
- Mantenha as palmas das mãos voltadas uma para a outra o tempo todo.
- Suba o halter em direção ao ombro oposto ou reto à frente.
- Foca no músculo braquial (lateral do braço) e antebraço.
- Mantenha o ritmo controlado, sem balanço.`, slug: 'hammer-curl', restTime: 75 },
  ]},
  { day: 3, title: 'DIA 3: LEGS A (Quadríceps)', focus: '(Quadríceps Volume, Compound, Posterior Leve)', exercises: [
    { name: 'Agachamento Livre (4x6-8)', method: `Execução detalhada:
- Pés na largura dos ombros, pontas levemente para fora.
- Mantenha o peito alto e o core extremamente rígido.
- Desça jogando o quadril para trás e para baixo (como sentar).
- Quebre a paralela (quadril abaixo do joelho) se tiver mobilidade.`, slug: 'barbell-back-squat', restTime: 180 },
    { name: 'Leg Press 45º (3x10-12)', method: `Execução detalhada:
- Pés no centro da plataforma, largura do quadril.
- Desça o máximo que puder SEM tirar a lombar do banco.
- Empurre com o pé todo (calcanhar firme), não na ponta dos pés.
- Não bloqueie/tranque os joelhos na extensão total.`, slug: 'leg-press', restTime: 120 },
    { name: 'Cadeira Extensora (3x12-15)', method: `Execução detalhada:
- Ajuste o banco para o joelho alinhar com o eixo da máquina.
- Estenda as pernas totalmente e segure 1 segundo no topo.
- Desça devagar. Não deixe o peso bater embaixo.
- Segure nas manoplas laterais para manter o quadril fixo.`, slug: 'leg-extension', restTime: 90 },
    { name: 'Agachamento Búlgaro (3x10-12)', method: `Execução detalhada:
- Apoie o peito do pé de trás num banco.
- Desça verticalmente até o joelho de trás quase tocar o chão.
- Mantenha o tronco levemente inclinado para frente.
- Toda a força deve estar na perna da frente.`, slug: 'bulgarian-split-squat', restTime: 120 },
    { name: 'Mesa Flexora (3x10-12)', method: `Execução detalhada:
- Mantenha o quadril pressionado contra o banco (não empine).
- Flexione os joelhos tentando encostar o calcanhar no glúteo.
- Controle a descida (fase excêntrica) é a parte mais importante.
- Mantenha os pés em dorsiflexão (ponta do pé para a canela).`, slug: 'lying-leg-curl', restTime: 90 },
    { name: 'Panturrilha em Pé (4x15-20)', method: `Execução detalhada:
- Apoie apenas a ponta dos pés no degrau.
- Desça o calcanhar o máximo possível para alongar.
- Suba tudo, ficando na ponta dos pés, e segure 1 segundo.
- Movimento lento e sem roubar com os joelhos.`, slug: 'standing-calf-raise', restTime: 60 },
  ]},
  { day: 4, title: 'DIA 4: PUSH B (Vertical)', focus: '(Ombros Volume, Peito Leve, Tríceps Foco)', exercises: [
    { name: 'Desenvolvimento c/ Halteres (3x8-10)', method: `Execução detalhada:
- Sentado, coluna apoiada. Halteres na altura das orelhas.
- Empurre para cima em arco, unindo os pesos (sem bater).
- Mantenha os cotovelos levemente à frente do corpo (plano escapular).
- Não arqueie excessivamente a lombar ao empurrar.`, slug: 'seated-dumbbell-shoulder-press', restTime: 120 },
    { name: 'Elevação Lateral (4x15-20)', method: `Execução detalhada:
- Leve o peso para os lados, pensando em jogá-lo para "longe".
- Não suba acima da linha dos ombros.
- Mantenha o pulso firme e cotovelo levemente flexionado.
- Controle a descida para não perder a tensão.`, slug: 'dumbbell-lateral-raise', restTime: 60 },
    { name: 'Elevação Frontal (3x12-15)', method: `Execução detalhada:
- Segure os halteres com pegada neutra ou pronada.
- Eleve o braço à frente até a altura do ombro.
- Não balance o tronco para ajudar a subir o peso.
- Desça controlando o movimento.`, slug: 'dumbbell-front-raise', restTime: 75 },
    { name: 'Supino Inclinado Máquina (3x10-12)', method: `Execução detalhada:
- Foco na parte superior do peitoral sem a instabilidade dos pesos livres.
- Empurre as manoplas e concentre-se em espremer o peito.
- Mantenha os ombros longe das orelhas (depressão escapular).
- Controle o retorno do peso.`, slug: 'incline-chest-press-machine', restTime: 90 },
    { name: 'Crucifixo no Cabo (3x12-15)', method: `Execução detalhada:
- Polias na altura do ombro. Dê um passo à frente para tracionar o cabo.
- Movimento de abraço: braços abertos mas cotovelos não travados.
- Junte as mãos no centro e segure a contração por 1 segundo.
- Sinta o peitoral alongar na volta.`, slug: 'cable-crossover', restTime: 75 },
    { name: 'Tríceps Francês (3x10-12)', method: `Execução detalhada:
- Pode ser feito com halter (unilateral ou duas mãos) ou corda na polia baixa.
- Braços acima da cabeça, cotovelos apontando para cima.
- Flexione os cotovelos descendo a carga atrás da cabeça.
- Alonga a cabeça longa do tríceps; essencial para volume do braço.`, slug: 'overhead-triceps-extension', restTime: 90 },
    { name: 'Tríceps Coice no Cabo (3x15-20)', method: `Execução detalhada:
- Tronco inclinado à frente, braço paralelo ao chão.
- Estenda o cotovelo para trás até travar o braço.
- O cotovelo não deve subir nem descer, funciona como dobradiça.
- Foco total na contração de pico.`, slug: 'one-arm-cable-kickback', restTime: 60 },
  ]},
  { day: 5, title: 'DIA 5: PULL B (Horizontal)', focus: '(Costas Espessura, Bíceps Isolamento)', exercises: [
    { name: 'Remada Cavalinho (Barra T) (3x8-10)', method: `Execução detalhada:
- Peito apoiado (se for máquina) ou tronco inclinado 45° (livre).
- Puxe a carga focando em juntar as escápulas no meio das costas.
- Mantenha a coluna neutra o tempo todo.
- Amplitude máxima: alongue embaixo, contraia em cima.`, slug: 't-bar-row', restTime: 120 },
    { name: 'Remada Serrote Unilateral (3x10-12)', method: `Execução detalhada:
- Apoie mão e joelho no banco. Coluna reta, paralela ao chão.
- Puxe o halter em direção ao quadril (movimento em "J").
- Não gire o tronco para subir o peso; use apenas a dorsal.
- Alongue bem o braço na descida.`, slug: 'dumbbell-row', restTime: 90 },
    { name: 'Puxada Triângulo (Fechada) (3x10-12)', method: `Execução detalhada:
- Incline levemente o tronco para trás.
- Puxe o triângulo até tocar o peito (esterno).
- Foco na parte central das costas e latíssimo inferior.
- Não encolha os ombros perto das orelhas.`, slug: 'close-grip-pulldown', restTime: 90 },
    { name: 'Face Pull (3x15-20)', method: `Execução detalhada:
- Polia na altura do rosto. Pegada neutra na corda.
- Puxe a corda em direção à testa, abrindo as mãos.
- Cotovelos devem terminar altos e para trás.
- Essencial para saúde do ombro e postura.`, slug: 'face-pull', restTime: 60 },
    { name: 'Rosca Scott (3x10-12)', method: `Execução detalhada:
- Braços apoiados no banco, impedindo roubo com o ombro.
- Desça até quase estender totalmente (cuidado com a hiperextensão).
- Suba contraindo o bíceps, mas não precisa encostar no rosto.
- Mantenha tensão constante no músculo.`, slug: 'preacher-curl', restTime: 90 },
    { name: 'Rosca Concentrada (3x10-12)', method: `Execução detalhada:
- Sentado, cotovelo apoiado na parte interna da coxa.
- Isole totalmente o bíceps.
- Suba girando o punho e contraia no topo.
- Controle a descida.`, slug: 'concentration-curl', restTime: 75 },
    { name: 'Rosca Inversa (3x15-20)', method: `Execução detalhada:
- Pegada pronada (palmas para baixo).
- Foco nos extensores de punho e braquiorradial.
- Cotovelos colados ao corpo.
- Ótimo para "engrossar" o antebraço.`, slug: 'reverse-curl', restTime: 60 },
  ]},
  { day: 6, title: 'DIA 6: LEGS B (Posterior)', focus: '(Posteriores, Glúteos, Quad Leve)', exercises: [
    { name: 'Stiff (4x8-10)', method: `Execução detalhada:
- Pés largura do quadril. Joelhos com microflexão travada.
- Empurre o quadril para trás enquanto o tronco desce reto.
- A barra/halter desce rente à perna.
- Sinta o posterior da coxa alongar. Suba contraindo o glúteo.`, slug: 'stiff-legged-deadlift', restTime: 150 },
    { name: 'Cadeira Flexora (3x10-12)', method: `Execução detalhada:
- Ajuste o apoio para ficar acima do tornozelo.
- Trave bem a trava de segurança na coxa para não levantar.
- Flexione o joelho puxando com força.
- Segure o retorno para maximizar a hipertrofia.`, slug: 'seated-leg-curl', restTime: 90 },
    { name: 'Mesa Flexora (3x12-15)', method: `Execução detalhada:
- Foco na porção final da contração.
- Mantenha o quadril colado no banco.
- Se sentir a lombar, reduza a carga e melhore a técnica.
- Amplitude total de movimento.`, slug: 'lying-leg-curl-variation', restTime: 75 },
    { name: 'Elevação Pélvica (Hip Thrust) (3x10-15)', method: `Execução detalhada:
- Apoie as escápulas no banco. Barra na dobra do quadril.
- Suba o quadril até o tronco ficar paralelo ao chão.
- Contraia o glúteo com força máxima no topo.
- Olhe sempre para frente (queixo no peito) para proteger a lombar.`, slug: 'hip-thrust', restTime: 120 },
    { name: 'Cadeira Abdutora (3x15-20)', method: `Execução detalhada:
- Incline o tronco levemente à frente para focar no glúteo.
- Abra as pernas de forma explosiva e controle o fechamento.
- Mantenha a tensão (não deixe os pesos baterem no descanso).
- Repetições altas funcionam bem aqui.`, slug: 'hip-abduction-machine', restTime: 60 },
    { name: 'Cadeira Extensora (Leve) (2x20)', method: `Execução detalhada:
- Apenas para bombear sangue (pump), sem falha total.
- Carga leve, movimento rítmico e controlado.
- Foco em sentir o quadríceps queimar pelo acúmulo de metabólitos.
- Ajuda na recuperação sem taxar o sistema nervoso.`, slug: 'leg-extension-light', restTime: 45 },
    { name: 'Panturrilha Sentado (4x15-20)', method: `Execução detalhada:
- Joelhos flexionados a 90°.
- Trabalha o músculo sóleo (fica embaixo do gastrocnêmio).
- Amplitude total é obrigatória.
- Não use impulso.`, slug: 'seated-calf-raise', restTime: 60 },
  ]},
  { day: 7, title: 'DIA 7: DESCANSO / ACESSÓRIOS', focus: '(ABS, Panturrilha, Manguito Rotador)', exercises: [
    { name: 'Crucifixo Inverso (Máquina) (4x15-20)', method: `Execução detalhada:
- Sente-se de frente para o encosto do Voador.
- Braços estendidos na altura dos ombros.
- Empurre para trás usando o posterior de ombro.
- Não deixe as escápulas se juntarem demais; isole o ombro.`, slug: 'reverse-pec-deck-fly', restTime: 60 },
    { name: 'Panturrilha em Pé (4x15-20)', method: `Execução detalhada:
- Repita a execução do Dia 3.
- Foco em progressão de carga ou repetições.
- A panturrilha aguenta muito volume, treine pesado.
- Controle a descida (fase excêntrica) em 2 segundos.`, slug: 'standing-calf-raise-extra', restTime: 60 },
    { name: 'Abdominal Supra no Cabo (3x12-15)', method: `Execução detalhada:
- De joelhos, segure a corda ao lado da cabeça.
- Enrole a coluna para baixo, levando os cotovelos aos joelhos.
- O quadril deve ficar imóvel; só o tronco se move.
- Expire todo o ar na descida para contrair mais.`, slug: 'cable-crunch', restTime: 45 },
    { name: 'Elevação de Pernas (3x Falha)', method: `Execução detalhada:
- Pendurado na barra ou no suporte de paralelas.
- Eleve os joelhos em direção ao peito.
- Tente descolar a lombar do apoio no final para ativar o infra.
- Desça devagar sem balançar.`, slug: 'hanging-leg-raise', restTime: 60},
    { name: 'Cardio LISS (30 min)', method: `Execução detalhada:
- Baixa intensidade (caminhada rápida, bike leve).
- Frequência cardíaca entre 110-130 bpm.
- Ajuda a limpar lactato e melhorar a recuperação.
- Pode ser feito em jejum ou pós-refeição.`, slug: 'cardio', restTime: 0 }, 
  ]},
];

export const getTodayDate = (): string => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const getWorkoutIndexForToday = (): number => {
    const dayOfWeek = new Date().getDay(); // 0 = Dom, 1 = Seg... 6 = Sáb
    return dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Mapeia para 0-6 (Seg-Dom)
};

export const formatRestTime = (seconds: number): string => {
    if (seconds === 0) return 'Sem descanso';
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    if (min > 0 && sec > 0) return `(${min}m ${sec}s)`;
    if (min > 0) return `(${min}m)`;
    return `(${sec}s)`;
};

export const parseSetsAndReps = (exerciseName: string): { sets: number, reps: string } => {
    const match = exerciseName.match(/\((\d+)\s*x\s*([^)]+)\)/);
    if (match) {
      const sets = parseInt(match[1], 10);
      const reps = match[2].trim();
      return { sets, reps };
    }
    const failMatch = exerciseName.match(/\((\d+)\s*x\s*Falha\)/i);
    if (failMatch) {
      return { sets: parseInt(failMatch[1], 10), reps: 'Falha'};
    }
    return { sets: 3, reps: '10-12' }; // Padrão
  };