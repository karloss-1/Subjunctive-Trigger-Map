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
    'Use the infinitive for your own plan. With querer que, the next verb expresses what you want someone else to do.|Usa el infinitivo para hablar de tu propio plan. Con querer que expresas lo que quieres que haga otra persona.',
    'desire;wish;want;hope;me gustaría que;quisiera que;quería que;deseo que;necesito que',
    [inf('[Quiero] *salir* temprano.','salir'),
     line('Different people|Distintas personas','[Quiero que] *salgas* temprano.','salir','tú'),
     line('Preference|Preferencia','[Me gustaría que] *vinieras* mañana.','venir','tú','sub','past'),
     line('Hope|Esperanza','[Espero que] todo *salga* bien.','salir','todo')],
    'ojala influence'),
  ojala: topic('sub',
    'Que is optional. The tense helps show whether the wish feels possible, remote or already out of reach.|Que es opcional. El tiempo verbal ayuda a distinguir un deseo posible, uno lejano y uno que ya no se puede cumplir.',
    'ojalá pudiera;if only;hopefully;i wish',
    [line('Open possibility|Posibilidad abierta','[Ojalá] *puedas* venir mañana.','poder','tú'),
     line('Remote wish|Deseo difícil','[Ojalá] *pudieras* venir, pero sé que trabajas.','poder','tú','sub','past'),
     line('Regret|Deseo incumplido','[Ojalá] *hubieras venido* ayer.','venir','tú','sub','before')],
    'desires asif'),
  influence: topic('sub',
    'Use the subjunctive to ask, suggest or try to influence what someone does. A verb like decir can also report information.|Usa el subjuntivo para pedir, sugerir o influir en lo que hace alguien. Un verbo como decir también puede comunicar información.',
    'influence;ask;advice;request;recommend;me pidió que;me pidieron que;te sugiero que;me dijo que;le dije que;te aconsejo que',
    [line('Request|Petición','Me [pidió que] *llegara* temprano.','llegar','yo','sub','past'),
     line('Advice|Consejo','Te [recomiendo que] *descanses*.','descansar','tú'),
     line('Insistence|Insistencia','[Insisto en que] lo *intentes*.','intentar','tú')],
    'meaning desires'),
  emotions: topic('sub',
    'React to an event with que and the subjunctive, even when the event is a fact. Use the infinitive for an activity you enjoy doing yourself.|Reacciona ante un hecho con que y subjuntivo, incluso si ya ocurrió. Usa el infinitivo para una actividad que disfrutas hacer tú.',
    'feelings;emotion;happy;worried;me da gusto que;me encanta que',
    [inf('[Me gusta] *cocinar* contigo.','cocinar'),
     line('Someone else’s action|Acción de otra persona','[Me gusta que] *cocines* conmigo.','cocinar','tú'),
     line('Known event|Hecho conocido','[Me alegra que] *hayas venido*.','venir','tú','sub','done')],
    'evaluations meaning'),
  evaluations: topic('context',
    'Distinguish a judgment from a statement of certainty. The adjective alone does not determine the mood.|Distingue una valoración de una afirmación de certeza. La estructura ser + adjetivo + que admite ambos modos.',
    'opinion;judgment;certainty;es bueno que;es una pena que;es evidente que;es cierto que;es verdad que;es claro que;es indudable que',
    [line('Statement|Afirmación','[Es evidente que] *necesitas* ayuda.','necesitar','tú','ind'),
     line('Judgment|Valoración','[Es una pena que] *necesites* ayuda y nadie te escuche.','necesitar','tú'),
     line('Recommendation|Recomendación','[Lo mejor es que] lo *hablemos*.','hablar','nosotros')],
    'emotions doubt'),
  possibility: topic('both',
    'Puede que and es probable que take the subjunctive. With quizá, tal vez or probablemente, both moods occur. The indicative can signal greater commitment.|Puede que y es probable que llevan subjuntivo. Con quizá, tal vez o probablemente caben ambos modos. El indicativo puede mostrar mayor compromiso con la idea.',
    'possibility;maybe;perhaps;probably;might;quizás',
    [line('Tentative|Con reserva','[Quizá] *venga* mañana.','venir','él / ella','sub'),
     line('More confident|Más seguridad','[Quizá] *viene* mañana.','venir','él / ella','ind'),
     line('Fixed construction|Construcción fija','[Puede que] *lleguemos* tarde.','llegar','nosotros')],
    'doubt concession'),
  doubt: topic('context',
    'Use the subjunctive when withholding an assertion. Negating a verb alone is not enough. You can still present the next idea as a fact.|Usa el subjuntivo cuando evitas afirmar algo. La negación por sí sola no basta. Puedes presentar la segunda idea como un hecho.',
    'doubt;negation;believe;creer que;no estoy seguro de que;no me parece que;no sabía que',
    [line('Belief|Creencia','[Creo que] *tiene* razón.','tener','él / ella','ind'),
     line('Doubt|Duda','[No creo que] *tenga* razón.','tener','él / ella'),
     line('Fact despite negation|Hecho pese a la negación','[No sabía que] *vivías* aquí.','vivir','tú','ind','past')],
    'possibility evaluations'),
  purpose: topic('sub',
    'Para + infinitive gives your purpose. Para que introduces the outcome you want someone or something to achieve.|Para + infinitivo expresa tu finalidad. Para que introduce el resultado que buscas conseguir.',
    'purpose;so that;in order to;in order that;para + infinitivo',
    [inf('Lo anoté [para] no *olvidarlo*.','olvidar'),
     line('Another person|Otra persona','Lo anoté [para que] no lo *olvides*.','olvidar','tú'),
     line('Past purpose|Finalidad en el pasado','Lo anoté [para que] no lo *olvidaras*.','olvidar','tú','sub','past')],
    'manner without'),
  time: topic('context',
    'With cuando, use the indicative for habits or completed events and the subjunctive for a pending event. Antes de que always takes the subjunctive.|Con cuando, usa indicativo para hábitos o hechos pasados y subjuntivo para un evento pendiente. Antes de que siempre lleva subjuntivo.',
    'time;when;until;as soon as;while;before;after;whenever;siempre que',
    [line('Habit|Hábito','[Cuando] *llego* a casa, te llamo.','llegar','yo','ind'),
     line('Pending|Pendiente','[Cuando] *llegue* a casa, te llamo.','llegar','yo'),
     line('Completed|Hecho pasado','[Cuando] *llegué* a casa, te llamé.','llegar','yo','ind','simple'),
     inf('[Antes de] *salir*, apaga la luz.','salir'),
     line('Simultaneous habit|Hábito simultáneo','[Mientras] *cocino*, escucho música.','cocinar','yo','ind'),
     line('Before|Antes','[Antes de que] *salgas*, avísame.','salir','tú')],
    'condition purpose'),
  condition: topic('sub',
    'These expressions take the subjunctive when they set a requirement. Siempre que and mientras can also express time. For a real condition with si, use the indicative.|Estas expresiones llevan subjuntivo cuando plantean un requisito. Siempre que y mientras también pueden expresar tiempo. Con si y una condición real, usa indicativo.',
    'condition;as long as;provided that;on condition that;si',
    [line('Requirement|Requisito','Te lo presto [siempre que] lo *cuides*.','cuidar','tú'),
     line('Every time|Cada vez','[Siempre que] *vienes*, salimos a caminar.','venir','tú','ind'),
     line('Provided that|Con tal de que','Puedes quedarte [mientras] *respetes* las reglas.','respetar','tú'),
     line('Open condition|Condición abierta','Te lo presto [si] lo *cuidas*.','cuidar','tú','ind')],
    'time concession'),
  concession: topic('context',
    'Use the indicative to assert the obstacle. Use the subjunctive to consider a possibility or set aside an obstacle already known to both speakers.|El indicativo presenta el obstáculo como un hecho. El subjuntivo permite plantearlo como posibilidad o restarle importancia a un hecho ya conocido.',
    'concession;even if;even though;although;despite',
    [line('Reporting a fact|Informo de un hecho','[Aunque] *está* lloviendo, voy a salir.','estar','impersonal','ind'),
     line('Possibility|Posibilidad','[Aunque] *llueva* mañana, voy a salir.','llover','impersonal'),
     line('Already known|Ya lo sabemos','—Está lloviendo. —Sí, y [aunque] *esté* lloviendo, voy a salir.','estar','impersonal')],
    'condition possibility'),
  antecedents: topic('context',
    'Use the indicative to describe an identified person or thing. Use the subjunctive for a requirement in a search or when denying existence.|Usa el indicativo para describir a alguien o algo identificado. Usa el subjuntivo si buscas algo con cierta característica o si niegas su existencia.',
    'someone;looking for;unknown;relative;busco un;busco una;no existe;nadie que',
    [line('Identified|Identificado','Busco [al guía que] *habla* japonés.','hablar','el guía','ind'),
     line('Requirement|Requisito','Busco [un guía que] *hable* japonés.','hablar','un guía'),
     line('No such person|No existe','[No hay nadie que] *pueda* ayudarme.','poder','nadie')],
    'superlatives doubt'),
  superlatives: topic('context',
    'A superlative alone does not require the subjunctive. Contrast a known example with the best option you can possibly find.|El superlativo por sí solo no exige subjuntivo. Compara un caso conocido con la mejor opción que puedas encontrar.',
    'the best;the only;la única;la mejor;el único que;el mejor que',
    [line('Known experience|Experiencia concreta','Es [el mejor libro que] *he leído* este año.','leer','yo','ind','done'),
     line('Open search|Búsqueda abierta','Buscamos [al mejor especialista que] *podamos* encontrar.','poder','nosotros'),
     line('Known person|Persona identificada','Es [la única que] *tiene* llave.','tener','ella','ind')],
    'antecedents evaluations'),
  without: topic('sub',
    'Use sin + infinitive for an omitted action by the same person. Sin que introduces a clause in the subjunctive.|Usa sin + infinitivo para una acción que la misma persona omite. Sin que introduce una oración en subjuntivo.',
    'without;sin + infinitivo',
    [inf('Se fue [sin] *despedirse*.','despedirse'),
     line('Different people|Distintas personas','Se fue [sin que] nadie lo *viera*.','ver','nadie','sub','past')],
    'purpose time'),
  asif: topic('specific',
    'Use the imperfect subjunctive for a simultaneous comparison and the pluperfect subjunctive for an earlier event.|Usa el imperfecto de subjuntivo para una comparación simultánea y el pluscuamperfecto de subjuntivo para un hecho anterior.',
    'as if;as though;como si fuera',
    [line('Simultaneous|Simultáneo','Habla [como si] lo *supiera* todo.','saber','él / ella','sub','past'),
     line('Earlier|Anterior','Me miró [como si] nunca me *hubiera visto*.','ver','él / ella','sub','before')],
    'ojala meaning'),
  manner: topic('context',
    'Use the subjunctive for an intended result and the indicative to report what actually happened.|Usa el subjuntivo para el resultado que buscas y el indicativo para contar lo que ocurrió.',
    'so that;as a result;de modo que;de manera que;de forma que',
    [line('Goal|Objetivo','Lo explicó [de modo que] todos lo *entendieran*.','entender','todos','sub','past'),
     line('Outcome|Resultado','Lo explicó muy bien, [de modo que] todos lo *entendieron*.','entender','todos','ind','simple')],
    'purpose meaning'),
  meaning: topic('context',
    'Check what the speaker is doing. Decir can report or request. Sentir can express an impression or a reaction.|Fíjate en la intención. Decir sirve para informar o pedir. Sentir puede expresar una impresión o una reacción.',
    'meaning;tell;say;feel;siento que;dice que;me dijo que;le dije que;me parece que;entiendo que',
    [line('Information|Información','Me [dijo que] *venía* temprano.','venir','él / ella','ind','past'),
     line('Instruction|Instrucción','Me [dijo que] *viniera* temprano.','venir','yo','sub','past'),
     line('Impression|Impresión','[Siento que] algo *falta*.','faltar','algo','ind'),
     line('Regret|Lamento','[Siento que] no *puedas* venir.','poder','tú')],
    'influence emotions')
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
    case 'evaluations': return [row('Judgment · subjunctive','Valoración · subjuntivo',t),
      row('Certainty · indicative','Certeza · indicativo',['es evidente que','es verdad que','es cierto que','es indudable que'])];
    case 'meaning': return [row('Report or request','Información o petición',t.slice(0,2)),
      row('Impression or reaction','Impresión o reacción',[t[2]]),
      row('Assertion or evaluation','Afirmación o valoración',t.slice(3))];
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
