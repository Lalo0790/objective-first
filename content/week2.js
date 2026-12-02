// Week 2 · B1+  ·  listening (main idea / opinion) + First-format tasks
export default {
  week:2, theme:'Opinions at work, and First-style practice', level:'B1+',
  focus:'Escuchar la idea principal y la opinión de cada persona; luego un primer acercamiento al formato First: Use of English (opción múltiple y cloze), transformaciones, y un email que Lalo te revisa.',
  tasks:{
    a:{ skill:'listening', skills:['listening'], label:'Listening', title:'Listening: a four-day week', mins:18, sections:[
      { type:'lmcq', title:'Listen and answer',
        audio:'audio/w2-a1.mp3', audioTitle:'A conversation at work',
        es:'Vas a escuchar una conversación entre dos colegas, Ana y David, sobre un cambio en su empresa. Escucha primero para la idea general y la opinión de cada uno. El audio se repite. Luego elige la opción correcta.',
        speakers:{ Ana:'F', David:'M' },
        script:[{ lines:[
          ['Ana','David, have you got a minute? I wanted to ask how the four-day week is going in your team.'],
          ['David',"Sure. Well, it's only been six weeks, so I wouldn't call it a success yet, but I wouldn't go back to the old timetable either. Most people in my team are finishing their work by Thursday afternoon. The problem is Friday. A couple of our main clients still expect someone to pick up the phone."],
          ['Ana',"That's exactly what I was going to say. In marketing we agreed to check email for an hour on Friday morning, just in case. It isn't a full day, and nobody is coming into the office, but it means we're not completely offline."],
          ['David','I might suggest the same. Did the company say how long the trial will last?'],
          ['Ana',"Until the end of February. Then they'll look at the figures: output, sick days, and whether we kept our clients. I like having a proper break. I used to spend Sunday evening already thinking about Monday. I don't do that now. But I have to be honest — our meetings during the week have become much tighter. People talk faster, and there's less time to think."],
          ['David',"I noticed that too. I'm in favour of keeping the four-day week, provided we plan the client work better. If we just squeeze five days into four and then answer emails on Friday anyway, we haven't really changed anything."],
          ['Ana',"I agree. The idea isn't to work the same hours in fewer days. It's to work more reasonably. I'll mention the Friday hour and the meeting length at the next review. Are you happy for me to say your team has the same concern about clients?"],
          ['David',"Yes, please. And I'll talk to my manager tomorrow, so it doesn't come as a surprise."],
        ] }],
        items:[
          { q:'What is the conversation mainly about?', o:['A plan to close the office on Fridays permanently.','How a trial of a four-day working week is going.','A disagreement about holiday dates.','Whether to hire more people for the marketing team.'], a:1 },
          { q:"What is David's overall view of the change?", o:['He wants to return to the previous timetable immediately.','He thinks it is too early to judge, but he would not go back, with one reservation about clients.','He is against it because staff finish too early on Thursday.','He believes it has already been a complete success.'], a:1 },
          { q:'What does Ana say she does on Friday?', o:['She goes into the office for a full day.','She refuses to look at any work messages.','She checks email for a short time, without going into the office.','She spends the morning in client meetings.'], a:2 },
          { q:'How long will the trial continue?', o:['For another six weeks only.','Until the end of February, when the company will review the results.','Until the clients agree to it.','Until Sunday evenings feel more relaxed.'], a:1 },
          { q:'What do both speakers agree on?', o:['Meetings have become more rushed, and a four-day week should not mean doing five days of work in four.','Friday should remain a normal working day for everyone.','Output is more important than the number of sick days.','David should cancel the trial in his team.'], a:0 },
          { q:'What will happen next?', o:['Ana will end the trial in marketing.','David will email the clients on Friday.','Ana will raise their shared concerns at the next review, and David will speak to his manager.','The company will make a final decision tomorrow.'], a:2 },
        ] },
    ] },
    b:{ skill:'use', skills:['use'], label:'Use of English · Part 1', title:'Use of English: multiple-choice cloze', mins:16, sections:[
      { type:'cloze', title:'A new city',
        es:'First, Reading and Use of English Part 1: lee el texto y elige la palabra correcta para cada hueco. Fíjate en colocaciones y preposiciones, no solo en el significado general.',
        textTitle:'Starting again in a new city',
        text:`When I first moved here for work, I was surprised [[1]] how long it took me to feel at home. Friends had warned me that people would be distant, but that was not the [[2]]. The real difficulty was practical: I hardly [[3]] anyone, and I was working long hours, so I had little energy left in the evenings.

After a few weeks I decided to [[4]] a pottery class, mainly to get out of the flat. I nearly didn't go. I had had a tiring day and I was [[5]] to cancel, but I went anyway. The class was mixed in age and experience, and nobody seemed to [[6]] if my first bowl looked rather strange.

Looking back, that small decision [[7]] more of a difference than I expected. I still work hard during the week, but I have a group of people I am glad to [[8]], and the city finally feels like a place I have chosen, not just a place I was sent.`,
        items:[
          { o:['of','by','for','with'], a:1 },
          { o:['truth','case','fact','point'], a:1 },
          { o:['knew','understood','recognised','realised'], a:0 },
          { o:['take off','take up','take over','take in'], a:1 },
          { o:['tempted','attracted','interested','enjoyed'], a:0 },
          { o:['mind','matter','disturb','annoy'], a:0 },
          { o:['did','made','had','put'], a:1 },
          { o:['see','look','watch','regard'], a:0 },
        ] },
    ] },
    c:{ skill:'writing', skills:['writing'], label:'Writing · Email', title:'Writing: an email of advice', mins:20, sections:[
      { type:'write', title:'Email to a friend', min:140,
        es:'First, Writing Part 2: escribe un email de 140 a 190 palabras. Lalo lo lee y te deja comentarios. No hace falta que sea perfecto; sí que cubras todos los puntos y suene natural.',
        prompt:'You have received this email from your English-speaking friend Alex:\n\n“I’ve been offered a good job in another city. The salary is higher and the work looks interesting, but I would be far from my family and I don’t know anyone there. Would you take it? What would you think about before deciding? Any advice for the first few weeks if I go?”\n\nWrite your email to Alex. You should cover all three questions. Write 140–190 words.',
        example:`Hi Alex,

Thanks for writing — that's not an easy decision, and I can see why you're unsure.

If I were you, I would take it, provided the contract is clear and you can visit home a few times a year. A higher salary matters, but I would also look at the cost of rent, how long the contract is, and whether the company would help you move. I would also ask myself if the work will still interest you in a year, not just in the first month.

If you do go, give yourself time in the first few weeks. Find a neighbourhood you like, keep regular calls with your family, and join something simple — a class or a walking group — so you meet people who are not from the office. It will feel strange at first, but that doesn't mean you've made a mistake.

Let me know what you decide. I'm happy to talk it through if you want.

Best,
Jenny`,
        starter:'Hi Alex,\n\n',
        tips:['Cubre las tres preguntas del email de Alex.','140–190 palabras (el recuento aparece debajo).','Tono de amigo: natural, claro, no demasiado formal ni demasiado informal.','Puedes usar if I were you, I would…, provided, look at, give yourself time.'] },
    ] },
    d:{ skill:'use', skills:['use'], label:'Use of English · Part 4', title:'Use of English: key word transformations', mins:16, sections:[
      { type:'quiz', part_label:'Use of English Part 4', title:'Complete the second sentence',
        es:'First, Part 4: completa la segunda frase para que signifique lo mismo. Usa entre 2 y 5 palabras, incluida la palabra en MAYÚSCULAS, sin cambiarla. Las contracciones cuentan como dos palabras (hadn\'t = had not).',
        items:[
          { q:'The meeting was postponed until Friday.  PUT\nThey ___ until Friday.', g:['put off the meeting','put the meeting off'] },
          { q:'I started yoga in March.  TOOK\nI ___ in March.', g:['took up yoga'] },
          { q:'I don\'t have enough time to finish this.  WISH\nI ___ more time to finish this.', g:['wish I had'] },
          { q:'I didn\'t accept the job, and I regret it.  TAKEN\nI wish I ___ the job.', g:['had taken'] },
          { q:'This office is less noisy than the old one.  AS\nThis office is ___ the old one.', g:['not as noisy as'] },
          { q:'There are not many parking spaces here.  MUCH\nThere ___ parking here.', g:['is not much','isn\'t much'] },
          { q:'She invented a very simple solution.  CAME\nShe ___ a very simple solution.', g:['came up with'] },
          { q:'The last time I saw Luis was in 2022.  NOT\nI ___ Luis since 2022.', g:['have not seen','haven\'t seen'] },
        ] },
    ] },
    e:{ skill:'use', skills:['use'], label:'Use of English · Part 2', title:'Use of English: open cloze', mins:16, sections:[
      { type:'open', title:'One word in each gap',
        es:'First, Part 2: una sola palabra en cada hueco (a menudo un auxiliar, preposición, artículo, pronombre o conector). No uses contracciones en el hueco.',
        textTitle:'Learning later in life',
        text:`Many adults say they would like to learn a new language, but few of them actually [[1]] so. The usual explanation is a lack [[2]] time, and that is often true. After a long day it is easier to sit on the sofa [[3]] to open a textbook.

There is another reason, though. People who did badly at languages at school may still believe they are "not good [[4]] languages", even twenty years later. In fact, adults often learn in a more focused way [[5]] children, because they know why they are doing it. Someone who needs English for work, or who would like to travel more confidently, has a clear purpose.

The most helpful approach is usually a little practice, done regularly, instead [[6]] a long session once a month. Talking, even with mistakes, matters [[7]] much as grammar exercises. And it is worth remembering [[8]] progress in a language is often slow at first, and then suddenly becomes easier to notice.`,
        answers:[
          ['do'],
          ['of'],
          ['than'],
          ['at'],
          ['than'],
          ['of'],
          ['as'],
          ['that'],
        ] },
    ] },
  }
};
