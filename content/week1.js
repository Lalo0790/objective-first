// Week 1 · B1 → B1+  ·  weak points (tenses, quantity, wish, vocabulary, reading)
export default {
  week:1, theme:'Getting the past, and the details, right', level:'B1 → B1+',
  focus:'Esta semana repasamos justo lo que más se te resistió en el diagnóstico: tiempos narrativos, cantidades e incontables, past perfect y wish, phrasal verbs y colocaciones, y un texto de opinión (idea principal y postura del autor).',
  tasks:{
    a:{ skill:'reading', skills:['reading', 'use'], label:'Grammar & Reading', title:'Narrative tenses: a meeting I almost missed', mins:18, sections:[
      { type:'mcq', part_label:'Grammar in context', title:'Read the story and choose the correct option',
        es:'Lee el relato una vez. Luego elige la opción correcta. En varios ítems se trata del tiempo verbal; en otros, de lo que ocurrió.',
        textTitle:'Thursday morning',
        text:`Last Thursday I almost missed the most important meeting of the year. While I was having breakfast, my phone rang. It was Marta, my project lead. She said the client had brought the meeting forward to nine o'clock. I looked at the clock: it was already eight fifteen.

I left the apartment, ran down the stairs and caught a taxi. The driver didn't say much. We were going well until we reached Reforma, where a protest was blocking two lanes. I thought about getting out and walking, but then the traffic started to move again.

When I finally arrived at the office, the client had already gone into the meeting room. Marta was waiting by the door with a coffee and my notes. "I put them together when I heard you were stuck in traffic," she said. I thanked her, took a deep breath and walked in. The presentation went better than I expected. Afterwards I realised I had forgotten my laptop at home — but Marta had already opened the file on hers.`,
        items:[
          { q:'While I ___ breakfast, my phone rang.', o:['had','was having','have','have been having'], a:1 },
          { q:'Marta said the client ___ the meeting forward to nine.', o:['bring','was bringing','had brought','has brought'], a:2 },
          { q:'I left the apartment and ___ a taxi.', o:['catched','was catching','had catch','caught'], a:3 },
          { q:'When I arrived, the client ___ into the meeting room.', o:['already went','had already gone','has already gone','already goes'], a:1 },
          { q:'The presentation ___ better than I expected.', o:['goes','gone','went','was going'], a:2 },
          { q:'Afterwards I realised I ___ my laptop at home.', o:['forget','was forgetting','had forgotten','have forgotten'], a:2 },
          { q:'Why was the writer in a hurry?', o:['The taxi driver got lost.','The meeting had been moved to an earlier time.','Marta had forgotten the notes.','There was no traffic on Reforma.'], a:1 },
          { q:'How did Marta help the writer?', o:['She cancelled the meeting.','She collected the writer from the taxi.','She prepared the notes and later opened the presentation file.','She went back home to get the laptop.'], a:2 },
        ] },
      { type:'quiz', title:'Tenses and irregular forms',
        es:'Elige la forma correcta. Lee toda la frase; a veces el contexto (by the time, still, yesterday) cambia la respuesta.',
        items:[
          { q:'She ___ the email before she left the office.', o:['sended','sent','was sent','has send'], a:1 },
          { q:'We ___ about the problem when the director suddenly walked in and interrupted us.', o:['talked','were talking','had talk','talks'], a:1 },
          { q:'By the time the train arrived, I ___ my ticket.', o:['already lose','had already lost','was already losing','have already lose'], a:1 },
          { q:'He ___ to Mexico City in 2019.', o:['goed','went','had gone','has gone'], a:1 },
          { q:'After they had discussed the terms, they ___ the contract.', o:['signed','had signed','were signing','sign'], a:0 },
          { q:'I had an accident yesterday. I wish I ___ more carefully.', o:['drive','drove','had driven','was driving'], a:2 },
        ] },
    ] },
    b:{ skill:'use', skills:['use'], label:'Use of English', title:'There is / there are, uncountables and comparatives', mins:18, sections:[
      { type:'quiz', title:'Quantity: there is / there are and uncountables',
        es:'Con incontables (traffic, information, advice, luggage, news, furniture, equipment, time) usamos is, much, little y less, no are / many / fewer.',
        items:[
          { q:'There ___ too much traffic on the way to work.', o:['is','are','have','were'], a:0 },
          { q:'There ___ a lot of useful information on their website.', o:['are','is','have','has'], a:1 },
          { q:"We don't have ___ time to rewrite the report.", o:['many','a few','much','several'], a:2 },
          { q:"There aren't ___ chairs for everyone in the meeting room.", o:['much','enough','little','a little'], a:1 },
          { q:'She gave me some very useful ___.', o:['advice','advices','advise','advises'], a:0 },
          { q:'How ___ luggage are you taking?', o:['many','much','few','a lot'], a:1 },
          { q:'There is ___ news about the strike this morning.', o:['too many','several','little','few'], a:2 },
          { q:'There ___ some equipment in the cupboard, but it is out of date.', o:['are','is','have','were'], a:1 },
        ] },
      { type:'quiz', title:'Comparatives and superlatives',
        es:'Compara con cuidado: fewer + plural (meetings), less + incontable (furniture). as + adjective + as. Superlativo: the most / the -est.',
        items:[
          { q:'This apartment is ___ than the one we saw yesterday.', o:['more spacious','spacierer','most spacious','as spacious'], a:0 },
          { q:'The new office is not ___ the old one.', o:['convenient as','as convenient as','more convenient that','so convenient than'], a:1 },
          { q:'I have ___ meetings this week than last week.', o:['little','less','fewer','least'], a:2 },
          { q:'Living in the centre is ___ than living in the suburbs.', o:['more expensive','expensiver','most expensive','as expensive'], a:0 },
          { q:'There is ___ furniture in this flat than I expected.', o:['fewer','less','as little','not many'], a:1 },
          { q:'Of the three proposals, this one is ___.', o:['the more practical','the most practical','more practical','practicaler'], a:1 },
        ] },
    ] },
    c:{ skill:'use', skills:['use'], label:'Use of English', title:'Past perfect and wish', mins:18, sections:[
      { type:'quiz', title:'Past perfect: earlier in the past',
        es:'Usa past perfect (had + participio) para una acción anterior a otra en el pasado, y con by the time, already, it was the first time.',
        items:[
          { q:'By the time we got to the cinema, the film ___.', o:['already started','had already started','has already started','was already start'], a:1 },
          { q:"She didn't want lunch because she ___ at the office.", o:['already eats','had already eaten','has already eaten','was already eaten'], a:1 },
          { q:'After he ___ the document, he sent it to the client.', o:['had reviewed','has reviewed','was reviewed','reviews'], a:0 },
          { q:'It was the first time I ___ in that building.', o:['am','have been','had been','were'], a:2 },
          { q:'They were late because their flight ___.', o:['delayed','had been delayed','has been delayed','was being delay'], a:1 },
          { q:'By 2019 she ___ in three different countries.', o:['lived','has lived','had lived','was lived'], a:2 },
        ] },
      { type:'quiz', title:'Wish + past / wish + past perfect',
        es:'I wish + pasado = un deseo sobre el presente (I wish I spoke French). I wish + past perfect = arrepentimiento sobre el pasado (I wish I had taken the job).',
        items:[
          { q:"The deadline is tomorrow and I'm not ready. I wish I ___ more time.", o:['have','had','would have','had had'], a:1 },
          { q:'I wish I ___ the job when they offered it to me.', o:['took','had taken','have taken','would take'], a:1 },
          { q:"I wish I ___ so much coffee this morning; I can't sleep.", o:["didn't drink","wouldn't drink","hadn't drunk","haven't drunk"], a:2 },
          { q:"If only we ___ the earlier train. We wouldn't be waiting now.", o:['took','had taken','have taken','take'], a:1 },
          { q:'I wish I ___ French. It would help in this job.', o:['speak','spoke','had spoken','would spoken'], a:1 },
          { q:'If only I ___ her phone number. I would call her now.', o:['have','had','had had','would have'], a:1 },
        ] },
    ] },
    d:{ skill:'use', skills:['use'], label:'Vocabulary', title:'Phrasal verbs and collocations', mins:17, sections:[
      { type:'quiz', title:'Phrasal verbs',
        es:'Elige el phrasal verb que completa bien la frase. Fíjate en la preposición: un cambio pequeño cambia el significado.',
        items:[
          { q:'We had to ___ the meeting until Friday.', o:['put off','put on','put up','put in'], a:0 },
          { q:"I'm really ___ seeing you next week.", o:['looking for','looking after','looking forward to','looking up to'], a:2 },
          { q:'She ___ a great idea during the workshop.', o:['came up with','came out of','came down with','came across as'], a:0 },
          { q:'He ___ the job offer because the salary was too low.', o:['turned up','turned down','turned on','turned out'], a:1 },
          { q:"We've ___ time. We need to finish now.", o:['run out of','run into','run over','run after'], a:0 },
          { q:'They decided to ___ their own company.', o:['set up','set off','set down','set in'], a:0 },
          { q:'I need to ___ this contract carefully before I sign it.', o:['go out','go through','go down','go away'], a:1 },
          { q:'He ___ running to switch off after work.', o:['took up','took off','took over','took in'], a:0 },
        ] },
      { type:'quiz', title:'Collocations',
        es:'Algunas palabras "van juntas". Elige el verbo o la preposición habitual, no una traducción literal.',
        items:[
          { q:'Can I ___ a word with you after the call?', o:['make','have','do','take'], a:1 },
          { q:'Please take my experience ___ when you make your decision.', o:['into account','into place','in charge','in mind'], a:0 },
          { q:'The conference will ___ in Puebla in May.', o:['take place','take part','take care','take off'], a:0 },
          { q:'She has ___ a lot of progress since January.', o:['done','made','had','got'], a:1 },
          { q:"I'll ___ in touch as soon as I have news.", o:['get','have','make','go'], a:0 },
          { q:'She is ___ some research on the competitors.', o:['making','doing','taking','having'], a:1 },
          { q:'Please ___ attention to the last slide.', o:['put','make','pay','give'], a:2 },
        ] },
    ] },
    e:{ skill:'reading', skills:['reading'], label:'Reading', title:'Reading: main idea and the writer’s opinion', mins:20, sections:[
      { type:'mcq', title:'Read the article and answer the questions',
        es:'Lee el artículo completo primero. Luego contesta. En First es habitual que te pregunten la idea principal y la opinión del autor, no solo un dato suelto.',
        textTitle:'The quiet cost of being always available',
        text:`A decade ago, leaving the office usually meant leaving work behind. Today, for many professionals, the working day fades into the evening through a stream of emails, pings and "quick questions" that are never quite as quick as they sound. Some managers call this flexibility. I would call it a habit we have not yet learned to control.

There is no doubt that being reachable can be useful. A doctor on call, a journalist covering a breaking story or a technician keeping a system online may need to respond at unusual hours. The problem is that this logic has spread to jobs where almost nothing is that urgent. When every message is treated as a priority, real priorities disappear.

Supporters of the always-on style argue that it helps teams move faster and that ambitious people should expect it. They also point out that many employees like answering a message from the sofa rather than staying late at a desk. That may be true for some. But speed is not the same as quality, and a message sent at 10 p.m. often creates another one at 10.15. The work is not finished; it is simply moved into hours that used to belong to rest, family or the kind of quiet thinking that good work actually needs.

I am not suggesting that we go back to a world without laptops, or that people should ignore a genuine crisis. I am suggesting that companies should be honest about what they are asking for. If evening work is regularly required, it should be planned, limited and recognised — not hidden inside a culture of smiles and "just one more thing". A short agreement about response times, a rule against non-urgent messages after a certain hour, or a manager who waits until morning before hitting send can change the tone of a whole team.

Technology will not make this decision for us. We will. And if we do not, we may keep gaining minutes while we lose the attention, and the energy, that those minutes were supposed to protect.`,
        items:[
          { q:'What is the main idea of the article?', o:['Technology has made it impossible to do good work during the day.','Being constantly reachable has become a workplace habit that needs clearer limits.','Employees should never answer messages after they leave the office.','Managers who send evening emails are usually dealing with a crisis.'], a:1 },
          { q:"What is the writer's opinion about evening work messages?", o:['They are acceptable only for doctors and journalists.','They help ambitious people move ahead and should be encouraged.','They should be unusual, and if they are regular they ought to be recognised and limited.','They are fine as long as people answer them from home rather than the office.'], a:2 },
          { q:'What does the writer say about speed?', o:['It is the most reliable sign of a strong team.','It often comes from working on the sofa.','It is not automatically the same as doing better work.','It disappears when people think quietly.'], a:2 },
          { q:'Why does the writer mention a message sent at 10 p.m.?', o:['To show that evening work usually ends quickly.','To illustrate how one late message can generate more work at night.','To criticise people who relax on the sofa.','To argue that all meetings should take place in the morning.'], a:1 },
          { q:'In paragraph 2, "this logic" refers to:', o:['The idea that some roles genuinely require a response at unusual hours.','The belief that every professional should become a journalist or a doctor.','A rule against sending emails in the evening.','The habit of leaving work at the office.'], a:0 },
          { q:'Which statement would the writer most likely agree with?', o:['Companies should ban laptops so that people can rest.','Flexible working is a myth and everyone should return to the office.','Clear expectations about response times can improve the way a team works.','Ambitious staff should expect to be available at all hours.'], a:2 },
          { q:"The writer's tone is best described as:", o:['Humorous and light.','Critical but practical.','Angry and personal.','Neutral and undecided.'], a:1 },
        ] },
    ] },
  }
};
