import {triggerGroups} from './content.js';

// A marked form has its own analysis, even when the spelling is ambiguous.
// [expression] and *form* are editorial markers, never user input.
export const moods = {
  sub: ['Subjunctive','Subjuntivo'],
  ind: ['Indicative','Indicativo'],
  inf: ['Infinitive','Infinitivo'],
  context: ['Depends on context','Según el contexto'],
  both: ['Both moods possible','Ambos modos'],
  specific: ['Specific tenses','Tiempos específicos']
};
export const times = {
  pres: ['Present','Presente'], past: ['Imperfect','Imperfecto'],
  done: ['Present perfect','Pretérito perfecto compuesto'],
  before: ['Pluperfect','Pluscuamperfecto'], simple: ['Preterite','Pretérito indefinido'],
  base: ['Nonfinite form','Forma no personal']
};
const line = (label, text, verb, person, mood='sub', tense='pres') =>
  ({label:label.split('|'),text,verb,person,mood,tense});
const inf = (text,verb) => line('Same person|Misma persona',text,verb,'','inf','base');
const topic = (kind, rule, aliases, examples, related) =>
  ({kind,rule:rule.split('|'),aliases:aliases.split(';'),examples,related:related.split(' ')});

export const guide = {
  desires: topic('sub',
    'With verbs in this group, generally use the infinitive when both verbs have the same subject. When the subject changes, use que + subjunctive. This pattern applies to verbs such as querer, esperar and preferir.|Con los verbos de este grupo, generalmente se usa el infinitivo si ambos verbos tienen el mismo sujeto. Si cambia el sujeto, usa que + subjuntivo. Este patrón se aplica a verbos como querer, esperar y preferir.',
    'desire;wish;want;hope;me gustaría que;quisiera que;quería que;deseo que;necesito que',
    [inf('[Quiero] *salir* temprano.','salir'),
     line('Different people|Distintas personas','[Quiero que] *salgas* temprano.','salir','tú'),
     inf('[Prefiero] *manejar* de día.','manejar'),
     line('Different subjects|Sujetos distintos','[Prefiero que] *manejes* de día.','manejar','tú'),
     line('Preference|Preferencia','[Me gustaría que] *vinieras* mañana.','venir','tú','sub','past'),
     line('Hope|Esperanza','[Espero que] todo *salga* bien.','salir','todo')],
    'ojala influence'),
  ojala: topic('sub',
    'Ojalá expresses a wish and always takes the subjunctive, with or without que. The tense helps show whether the wish is still possible, seems unlikely or can no longer come true.|Ojalá expresa un deseo y siempre lleva subjuntivo, con o sin que. El tiempo verbal ayuda a distinguir entre un deseo posible, uno que parece difícil de cumplir y uno que ya no se puede cumplir.',
    'ojalá pudiera;if only;hopefully;i wish',
    [line('Open possibility|Posibilidad abierta','[Ojalá] *puedas* venir mañana.','poder','tú'),
     line('Remote wish|Deseo difícil','[Ojalá] *pudieras* venir, pero sé que trabajas.','poder','tú','sub','past'),
     line('Regret|Deseo incumplido','[Ojalá] *hubieras venido* ayer.','venir','tú','sub','before')],
    'desires asif'),
  influence: topic('sub',
    'When you use a verb of influence to make a request, give advice or grant permission, use the subjunctive in the clause introduced by que. Common examples include pedir que, recomendar que and permitir que.|Cuando usas un verbo de influencia para pedir algo, dar un consejo o conceder permiso, usa subjuntivo en la oración introducida por que. Algunas expresiones comunes son pedir que, recomendar que y permitir que.',
    'influence;ask;advice;request;recommend;me pidió que;me pidieron que;te sugiero que;me dijo que;le dije que;te aconsejo que',
    [line('Request|Petición','Me [pidió que] *llegara* temprano.','llegar','yo','sub','past'),
     line('Advice|Consejo','Te [recomiendo que] *descanses*.','descansar','tú'),
     line('Insistence|Insistencia','[Insisto en que] lo *intentes*.','intentar','tú')],
    'meaning desires'),
  emotions: topic('sub',
    'When you express a feeling or reaction with expressions such as me alegra que or me molesta que, use the subjunctive, even for a known fact. When you react to your own actions, you usually use the infinitive.|Para expresar una emoción o reacción con frases como me alegra que o me molesta que, usa el subjuntivo, incluso si reaccionas ante un hecho conocido. Si tú realizas la acción que te provoca esa emoción, lo habitual es usar el infinitivo.',
    'feelings;emotion;happy;worried;me da gusto que;me encanta que',
    [inf('[Me gusta] *cocinar* contigo.','cocinar'),
     line('Someone else’s action|Acción de otra persona','[Me gusta que] *cocines* conmigo.','cocinar','tú'),
     line('Known event|Hecho conocido','[Me alegra que] *hayas venido*.','venir','tú','sub','done')],
    'evaluations meaning'),
  evaluations: topic('context',
    'Expressions that evaluate a situation, such as es importante que, generally take the subjunctive. Expressions that present something as certain, obvious or true, such as es evidente que, normally take the indicative.|Las expresiones que valoran una situación, como es importante que, suelen llevar subjuntivo. Las que presentan algo como cierto, evidente o verdadero, como es evidente que, normalmente llevan indicativo.',
    'opinion;judgment;certainty;es bueno que;es una pena que;es evidente que;es cierto que;es verdad que;es claro que;es indudable que',
    [line('Statement|Afirmación','[Es evidente que] *necesitas* ayuda.','necesitar','tú','ind'),
     line('Judgment|Valoración','[Es una pena que] *necesites* ayuda y nadie te escuche.','necesitar','tú'),
     line('Certainty|Certeza','[Es cierto que] Ana *vive* aquí.','vivir','Ana','ind'),
     line('Denial|Negación','[No es cierto que] Ana *viva* aquí.','vivir','Ana'),
     line('Recommendation|Recomendación','[Lo mejor es que] lo *hablemos*.','hablar','nosotros')],
    'emotions doubt'),
  possibility: topic('both',
    'The choice depends on the expression. Use the subjunctive after phrases such as puede que and es probable que. With adverbs such as quizá, tal vez and probablemente, either mood is possible. The indicative can suggest greater confidence.|El modo depende de la expresión. Usa subjuntivo con frases como puede que y es probable que. Con adverbios como quizá, tal vez y probablemente puedes usar ambos modos. El indicativo puede transmitir mayor seguridad.',
    'possibility;maybe;perhaps;probably;might;quizás',
    [line('Tentative|Con reserva','[Quizá] *venga* mañana.','venir','él / ella','sub'),
     line('More confident|Más seguridad','[Quizá] *viene* mañana.','venir','él / ella','ind'),
     line('Fixed construction|Construcción fija','[Puede que] *lleguemos* tarde.','llegar','nosotros')],
    'doubt concession'),
  doubt: topic('context',
    'Verbs of opinion or belief, such as creer and pensar, generally take the indicative in affirmative statements and the subjunctive in negative ones. Expressions of doubt, such as dudo que, also normally take the subjunctive.|Los verbos de opinión o creencia, como creer y pensar, suelen llevar indicativo en enunciados afirmativos y subjuntivo en los negativos. Las expresiones de duda, como dudo que, también suelen llevar subjuntivo.',
    'doubt;negation;believe;creer que;no estoy seguro de que;no me parece que;no sabía que',
    [line('Belief|Creencia','[Creo que] *tiene* razón.','tener','él / ella','ind'),
     line('Doubt|Duda','[No creo que] *tenga* razón.','tener','él / ella'),
     line('Explicit doubt|Duda explícita','[Dudo que] *tenga* razón.','tener','él / ella'),
     line('Known fact|Hecho conocido','[No sabía que] *vivías* aquí.','vivir','tú','ind','past')],
    'possibility evaluations'),
  purpose: topic('sub',
    'To explain what you do something for, generally use para + infinitive when the subject stays the same. When the subject changes, use a phrase such as para que or a fin de que followed by the subjunctive.|Para expresar la finalidad de una acción, normalmente se usa para + infinitivo si el sujeto es el mismo. Si cambia el sujeto, usa una expresión como para que o a fin de que seguida de subjuntivo.',
    'purpose;so that;in order to;in order that;para + infinitivo',
    [inf('Lo anoté [para] no *olvidarlo*.','olvidar'),
     line('Another person|Otra persona','Lo anoté [para que] no lo *olvides*.','olvidar','tú'),
     line('Past purpose|Finalidad en el pasado','Lo anoté [para que] no lo *olvidaras*.','olvidar','tú','sub','past')],
    'manner without'),
  time: topic('context',
    'Most time expressions, such as cuando, en cuanto and hasta que, take the indicative for habits or completed events. Use the subjunctive for events that are still pending at the point in time you’re describing.|Con la mayoría de las expresiones temporales, como cuando, en cuanto y hasta que, usa indicativo para hábitos o hechos ya ocurridos. Usa subjuntivo para acciones que aún están pendientes en el momento del que hablas.',
    'time;when;until;as soon as;while;before;after;whenever;siempre que',
    [line('Habit|Hábito','[Cuando] *llego* a casa, te llamo.','llegar','yo','ind'),
     line('Pending|Pendiente','[Cuando] *llegue* a casa, te llamo.','llegar','yo'),
     line('Completed|Hecho pasado','[Cuando] *llegué* a casa, te llamé.','llegar','yo','ind','simple'),
     inf('[Antes de] *salir*, apaga la luz.','salir'),
     line('Routine|Rutina','[En cuanto] *termino* de trabajar, salgo a caminar.','terminar','yo','ind'),
     line('Pending|Pendiente','[En cuanto] *termine* de trabajar, voy a salir a caminar.','terminar','yo'),
     line('Simultaneous habit|Hábito simultáneo','[Mientras] *cocino*, escucho música.','cocinar','yo','ind'),
     line('Before|Antes','[Antes de que] *salgas*, avísame.','salir','tú'),
     line('Past events|Hechos pasados','Salí [antes de que] *llegaras*.','llegar','tú','sub','past')],
    'condition purpose'),
  condition: topic('sub',
    'Use the subjunctive when expressions such as con tal de que, siempre que and mientras set a requirement. When siempre que means “whenever” or mientras means “while,” follow the rules for time expressions.|Usa subjuntivo cuando expresiones como con tal de que, siempre que y mientras plantean un requisito. Cuando siempre que significa «cada vez que» o mientras expresa simultaneidad, sigue las reglas de las expresiones temporales.',
    'condition;as long as;provided that;on condition that;si',
    [line('Requirement|Requisito','Te lo presto [siempre que] lo *cuides*.','cuidar','tú'),
     line('Every time|Cada vez','[Siempre que] *vienes*, salimos a caminar.','venir','tú','ind'),
     line('Provided that|Con tal de que','Puedes quedarte [mientras] *respetes* las reglas.','respetar','tú'),
     line('Open condition|Condición abierta','Te lo presto [si] lo *cuidas*.','cuidar','tú','ind')],
    'time concession'),
  concession: topic('context',
    'With expressions such as aunque and a pesar de que, use the indicative to state an obstacle as a fact. Use the subjunctive to consider a possible obstacle or to show that a known one won’t change your decision.|Con expresiones como aunque y a pesar de que, usa indicativo para presentar un obstáculo como un hecho. Usa subjuntivo para plantear un posible obstáculo o para indicar que uno ya conocido no cambia tu decisión.',
    'concession;even if;even though;although;despite',
    [line('Reporting a fact|Informo de un hecho','[Aunque] *está* lloviendo, voy a salir.','estar','impersonal','ind'),
     line('Possibility|Posibilidad','[Aunque] *llueva* mañana, voy a salir.','llover','impersonal'),
     line('Already known|Ya lo sabemos','—Está lloviendo. —Sí, y [aunque] *esté* lloviendo, voy a salir.','estar','impersonal')],
    'condition possibility'),
  antecedents: topic('context',
    'Use the indicative to describe a specific person, place or thing you have in mind. Use the subjunctive to describe what you’re looking for when you haven’t identified it yet, or to say that nobody or nothing fits that description.|Usa indicativo para describir a una persona, un lugar o una cosa que ya tienes en mente. Usa subjuntivo si buscas a alguien o algo con ciertas características sin saber aún quién o qué es, o si niegas que exista.',
    'someone;looking for;unknown;relative;busco un;busco una;no existe;nadie que',
    [line('Identified|Identificado','Busco [al guía que] *habla* japonés.','hablar','el guía','ind'),
     line('Requirement|Requisito','Busco [un guía que] *hable* japonés.','hablar','un guía'),
     line('No such person|No existe','[No hay nadie que] *pueda* ayudarme.','poder','nadie')],
    'superlatives doubt'),
  superlatives: topic('context',
    'Expressions such as el mejor and la única allow both moods. Use the indicative to report a specific experience or fact. The subjunctive is common when you’re considering the best or only option that could meet a requirement.|Expresiones como el mejor y la única admiten ambos modos. Usa indicativo para contar una experiencia concreta o señalar un hecho. El subjuntivo es frecuente al hablar de la mejor o la única opción que podría cumplir un requisito.',
    'the best;the only;la única;la mejor;el único que;el mejor que',
    [line('Known experience|Experiencia concreta','Es [el mejor libro que] *he leído* este año.','leer','yo','ind','done'),
     line('Open search|Búsqueda abierta','Buscamos [al mejor especialista que] *podamos* encontrar.','poder','nosotros'),
     line('Known person|Persona identificada','Es [la única que] *tiene* llave.','tener','ella','ind')],
    'antecedents evaluations'),
  without: topic('sub',
    'To say that someone did one thing without doing another, generally use sin + infinitive. When the subject changes, use sin que + subjunctive.|Para decir que alguien hizo algo sin realizar otra acción, generalmente se usa sin + infinitivo. Si cambia el sujeto, usa sin que + subjuntivo.',
    'without;sin + infinitivo',
    [inf('Se fue [sin] *despedirse*.','despedirse'),
     line('Different people|Distintas personas','Se fue [sin que] nadie lo *viera*.','ver','nadie','sub','past')],
    'purpose time'),
  asif: topic('specific',
    'Como si introduces an imagined comparison. Use the imperfect subjunctive if the two situations happen at the same time. Use the pluperfect subjunctive if the imagined event happened earlier.|Como si introduce una comparación imaginaria. Usa el imperfecto de subjuntivo si las dos situaciones son simultáneas y el pluscuamperfecto de subjuntivo si la acción imaginada es anterior.',
    'as if;as though;como si fuera',
    [line('Simultaneous|Simultáneo','Habla [como si] lo *supiera* todo.','saber','él / ella','sub','past'),
     line('Earlier|Anterior','Me miró [como si] nunca me *hubiera visto*.','ver','él / ella','sub','before')],
    'ojala meaning'),
  manner: topic('context',
    'With expressions such as de modo que, de manera que and de forma que, use the subjunctive for a result you want to achieve. Use the indicative to describe what actually happened.|Con expresiones como de modo que, de manera que y de forma que, usa subjuntivo para expresar el resultado que buscas e indicativo para contar lo que realmente ocurrió.',
    'so that;as a result;de modo que;de manera que;de forma que',
    [line('Goal|Objetivo','Lo explicó [de modo que] todos lo *entendieran*.','entender','todos','sub','past'),
     line('Outcome|Resultado','Lo explicó muy bien, [de modo que] todos lo *entendieron*.','entender','todos','ind','simple')],
    'purpose meaning'),
  meaning: topic('context',
    'Some verbs take either mood depending on their meaning and what you want to convey. For example, decir can report information (indicative) or give instructions (subjunctive). Sentir can express an impression (indicative) or an emotional reaction (subjunctive).|Algunos verbos admiten ambos modos según su significado y lo que quieres comunicar. Por ejemplo, decir puede informar (indicativo) o dar instrucciones (subjuntivo). Sentir puede expresar una impresión (indicativo) o una reacción emocional (subjuntivo).',
    'meaning;tell;say;feel;siento que;dice que;me dijo que;le dije que;me parece que;entiendo que',
    [line('Information|Información','Me [dijo que] *venía* temprano.','venir','él / ella','ind','past'),
     line('Instruction|Instrucción','Me [dijo que] *viniera* temprano.','venir','yo','sub','past'),
     line('Impression|Impresión','[Siento que] algo *falta*.','faltar','algo','ind'),
     line('Regret|Lamento','[Siento que] no *puedas* venir.','poder','tú'),
     line('Information|Información','[Entiendo que] *estás* ocupado. ¿A qué hora terminas?','estar','tú','ind'),
     line('Empathy|Empatía','[Entiendo que] *estés* ocupado. Podemos hablar mañana.','estar','tú')],
    'influence emotions')
};

export const notes = {
  evaluations: [
    'Negating an expression of certainty usually calls for the subjunctive, as in no es cierto que.',
    'Al negar una expresión de certeza, como en no es cierto que, lo habitual es usar el subjuntivo.'
  ],
  doubt: [
    'With verbs of knowledge or perception, such as saber, ver and notar, the indicative is also possible after a negative verb, especially when you present the information as a fact.',
    'Con verbos de conocimiento o percepción, como saber, ver y notar, también puedes usar indicativo al negar el verbo principal, especialmente si presentas la información como un hecho.'
  ],
  time: [
    'Antes de que always takes the subjunctive, even when both events happened in the past.',
    'Antes de que siempre lleva subjuntivo, incluso si ambas acciones ya ocurrieron.'
  ],
  condition: [
    'For an open condition with si, use the present indicative to refer to the present or future.',
    'Para una condición real en el presente o el futuro, usa si + presente de indicativo.'
  ]
};

export const sequence = [
  line('Pending|Pendiente','[Espero que] *llegues* bien.','llegar','tú'),
  line('Already happened|Ya ocurrió','[Espero que] *hayas llegado* bien.','llegar','tú','sub','done'),
  line('Pending in the past|Pendiente en el pasado','[Esperaba que] *llegaras* bien.','llegar','tú','sub','past'),
  line('Earlier in the past|Anterior en el pasado','[Esperaba que] ya *hubieras llegado*.','llegar','tú','sub','before')
];

// Each row keeps its own usage label. A category can contain several rules.
export function rows(g, lang) {
  const t = g.triggers;
  const row = (en,es,items) => [[en,es][lang],items];
  switch (g.id) {
    case 'influence': return [
      row('Advice','Consejo',t.slice(0,3)), row('Requests','Peticiones',[t[3],t[6],t[7]]),
      row('Orders','Órdenes',[t[4],t[5],t[8]]), row('Permission','Permiso',t.slice(9,11)),
      row('Restrictions','Restricciones',t.slice(11,13)),row('Other','Otros',t.slice(13))];
    case 'emotions': return [
      row('Choose a pronoun','Elige un pronombre',['me / te / le / nos / les']),
      row('Then add','Después agrega',t.map(s=>s.split(' ').slice(1).join(' ')))];
    case 'possibility': return [row(...moods.sub,t.slice(0,7)),row(...moods.both,t.slice(7))];
    case 'time': return [row(...moods.context,[...t.slice(0,-1),'siempre que (= cada vez que)']),row(...moods.sub,t.slice(-1))];
    case 'condition': return [row('Requirement · subjunctive','Requisito · subjuntivo',t),
      row('Real condition · indicative','Condición real · indicativo',['si'])];
    case 'doubt': return [
      row('Negative opinions · usually subjunctive','Opiniones negadas · normalmente subjuntivo',t.slice(0,4).concat(t[6])),
      row('Doubt · usually subjunctive','Duda · normalmente subjuntivo',t.slice(4,6)),
      row('Knowledge or perception · both moods','Conocimiento o percepción · ambos modos',[...t.slice(7),'no sabía que'])];
    case 'evaluations': return [row('Judgment · subjunctive','Valoración · subjuntivo',['es importante que','es necesario que','me parece raro que',...t]),
      row('Certainty · indicative','Certeza · indicativo',['es evidente que','es verdad que','es cierto que','es indudable que']),
      row('Negated certainty · usually subjunctive','Certeza negada · normalmente subjuntivo',['no es cierto que','no es evidente que'])];
    case 'meaning': return [row('Report or request','Información o petición',t.slice(0,2)),
      row('Impression or reaction','Impresión o reacción',[t[2]]),
      row('Other verbs with different meanings','Otros verbos con varios sentidos',t.slice(3))];
    case 'antecedents': return [row('Open search','Búsqueda abierta',['busco a alguien que','necesito un lugar donde','no hay nadie que'])];
    case 'asif': return [row(...moods.specific,['como si + imperfecto de subjuntivo','como si + pluscuamperfecto de subjuntivo'])];
    case 'without': return [row(...moods.sub,['sin que'])];
    default: return [row(...moods[guide[g.id].kind],t)];
  }
}
export const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const index = new Map(triggerGroups.map(g => {
  const a = guide[g.id];
  const variants = g.triggers.flatMap(t=> t.startsWith('me/') ?
    ['me','te','le','nos','les'].map(p=>p+' '+t.slice(t.indexOf(' ')+1)) : [t]);
  return [g.id,[g.name,...g.preview,...variants,...a.aliases,
    ...a.examples.map(e=>e.text.replace(/[\[\]*]/g,'')),...rows(g,0).flatMap(r=>r[1])].map(normalize)];
}));
export function match(id, query) {
  const q=normalize(query);
  if(!q) return true;
  return index.get(id).some(s=>q.length<3 ? s.split(' ').includes(q) : (' '+s).includes(' '+q));
}
