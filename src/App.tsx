import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Elementary';
const TEST_UNIT = '8';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. There aren’t _____ stairs.'], options: ['any', 'some', 'one'], correct: 0, explanation: '"Any" is used in negative sentences with plural countable nouns ("stairs"). "Some" is used in positive sentences.' },
        { id: 'g2', text: ['2. Hugo _____ to school last week.'], options: ['didn’t come', 'didn’t came', 'no came'], correct: 0, explanation: '"Didn\'t come" uses the correct past simple negative auxiliary ("didn\'t") followed by the base verb ("come"). "Didn\'t came" incorrectly uses the past tense of the main verb.' },
        { id: 'g3', text: ['3. _____ a school near here?'], options: ['There is', 'Is there', 'There are'], correct: 1, explanation: '"Is there" is the correct inverted word order for asking a question about the existence of a singular noun ("a school").' },
        { id: 'g4', text: ['4. _____ central heating in your flat?'], options: ['Are there', 'Is it', 'Is there'], correct: 2, explanation: '"Is there" is correct because "central heating" is an uncountable noun, which takes a singular verb. "Are there" is for plural nouns.' },
        { id: 'g5', text: ['5. How many bedrooms _____ in her new house?'], options: ['is there', 'are there', 'there are'], correct: 1, explanation: '"Are there" is correct because "bedrooms" is a plural noun, and the sentence is a question, requiring the verb before "there".' },
        { id: 'g6', text: ['6. Daniela and Martina _____ to Dublin last weekend.'], options: ['were', 'go', 'went'], correct: 2, explanation: '"Went" is the correct past simple affirmative form of the verb "go", matching the past time expression "last weekend".' },
        { id: 'g7', text: ['7. There are _____ glasses in the kitchen.'], options: ['any', 'a', 'some'], correct: 2, explanation: '"Some" is used in positive sentences with plural countable nouns ("glasses") to indicate an unspecified quantity.' },
        { id: 'g8', text: ['8. I listened but I _____ any noise.'], options: ['can’t heard', 'couldn’t hear', 'couldn’t heard'], correct: 1, explanation: '"Couldn\'t hear" uses the correct past negative modal ("couldn\'t") followed by the bare infinitive ("hear").' },
        { id: 'g9', text: ['9. _____ a very noisy party in our neighbour’s house last weekend.'], options: ['There is', 'There was', 'There were'], correct: 1, explanation: '"There was" is the correct past simple affirmative for a singular noun ("a party").' },
        { id: 'g10', text: ['10. We _____ a good time at your party yesterday.'], options: ['haved', 'did had', 'had'], correct: 2, explanation: '"Had" is the correct irregular past simple form of the verb "have". "Haved" is not a word.' },
        { id: 'g11', text: ['11. _____ some shelves in the study.'], options: ['They are', 'There are', 'There is'], correct: 1, explanation: '"There are" correctly introduces the existence of a plural noun ("shelves"). "They are" would be used to describe shelves already mentioned.' },
        { id: 'g12', text: ['12. Petra _____ the film was awful.'], options: ['thought', 'thinked', 'thank'], correct: 0, explanation: '"Thought" is the correct irregular past tense of the verb "think". "Thinked" is not a word.' },
        { id: 'g13', text: ['13. They _____ the bank manager yesterday.'], options: ['don’t meet', 'didn’t meet', 'didn’t met'], correct: 1, explanation: '"Didn\'t meet" uses the correct past simple negative auxiliary ("didn\'t") followed by the base verb ("meet").' },
        { id: 'g14', text: ['14. There’s _____ comfortable sofa in the living room.'], options: ['an', 'a', 'some'], correct: 1, explanation: '"A" is the correct singular indefinite article to use before a consonant sound ("comfortable").' },
        { id: 'g15', text: ['15. How many students _____ there in class on Monday?'], options: ['was', 'are', 'were'], correct: 2, explanation: '"Were" is the correct past tense form of "to be" used with the plural noun "students".' },
        { id: 'g16', text: ['16. _____ isn’t a garage. We park on the street.'], options: ['Where', 'There', 'Their'], correct: 1, explanation: '"There" is the correct dummy subject used to state the non-existence of something ("isn\'t a garage").' },
        { id: 'g17', text: ['17. A Did you see your friend who works at the hospital?', 'B Yes, I _____.'], options: ['saw', 'did', 'do'], correct: 1, explanation: 'In a short answer to a "Did you...?" question, we use the auxiliary verb "did" ("Yes, I did"), not the main verb.' },
        { id: 'g18', text: ['18. _____ any good programmes on TV last night?'], options: ['Was there', 'Are there', 'Were there'], correct: 2, explanation: '"Were there" is the correct past simple question form for a plural noun ("programmes").' },
        { id: 'g19', text: ['19. When I was young I _____ in the same bedroom as my sister.'], options: ['slept', 'did slept', 'sleep'], correct: 0, explanation: '"Slept" is the correct irregular past simple affirmative form of the verb "sleep", matching the past context "When I was young".' },
        { id: 'g20', text: ['20. Where _____ for lunch with Anna?'], options: ['did you went', 'you go', 'did you go'], correct: 2, explanation: '"Did you go" follows the correct past simple question word order: auxiliary "did" + subject + base verb.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the past simple verb.\nb Tick (✓) the correct part of the house A, B, or C.\nc Tick (✓) the correct word A, B, or C.\nd Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. fall'], options: ['felled', 'fell', 'falled'], correct: 1, explanation: 'The irregular past simple form of "fall" is "fell".' },
        { id: 'v2', text: ['2. can'], options: ['can', 'could', 'canned'], correct: 1, explanation: 'The irregular past simple form of "can" is "could".' },
        { id: 'v3', text: ['3. catch'], options: ['cought', 'catched', 'caught'], correct: 2, explanation: 'The irregular past simple form of "catch" is "caught".' },
        { id: 'v4', text: ['4. pay'], options: ['paid', 'payed', 'payd'], correct: 0, explanation: 'The irregular past simple form of "pay" is "paid".' },
        { id: 'v5', text: ['5. find'], options: ['finded', 'found', 'founded'], correct: 1, explanation: 'The irregular past simple form of "find" is "found". ("Founded" is the past tense of a different verb, "to found".)' },
        { id: 'v6', text: ['6. You eat lunch and dinner in_____.'], options: ['the dining room', 'the bathroom', 'the bedroom'], correct: 0, explanation: 'The "dining room" is the room in a house specifically designated for eating meals.' },
        { id: 'v7', text: ['7. You relax and watch TV in _____.'], options: ['the garage', 'the living room', 'the kitchen'], correct: 1, explanation: 'The "living room" is the room in a house used for general relaxing and entertaining.' },
        { id: 'v8', text: ['8. You read and do homework in _____.'], options: ['the bathroom', 'the study', 'the garage'], correct: 1, explanation: 'The "study" is a room in a house used for paperwork, reading, or computer work.' },
        { id: 'v9', text: ['9. You leave your car in_____.'], options: ['the kitchen', 'the living room', 'the garage'], correct: 2, explanation: 'A "garage" is a building or indoor space used to store vehicles.' },
        { id: 'v10', text: ['10. You sleep in _____.'], options: ['the bedroom', 'the bathroom', 'the kitchen'], correct: 0, explanation: 'The "bedroom" is the room in a house containing a bed and used for sleeping.' },
        { id: 'v11', text: ['11. Two people can sit here.'], options: ['a sofa', 'a fridge', 'a fireplace'], correct: 0, explanation: 'A "sofa" is a long upholstered seat designed to seat two or more people.' },
        { id: 'v12', text: ['12. You cook food in this.'], options: ['a cupboard', 'a microwave', 'a fridge'], correct: 1, explanation: 'A "microwave" is an appliance used for cooking or heating food.' },
        { id: 'v13', text: ['13. You wash clothes in this.'], options: ['a dishwasher', 'a fridge', 'a washing machine'], correct: 2, explanation: 'A "washing machine" is the appliance used to wash clothes. A dishwasher washes plates.' },
        { id: 'v14', text: ['14. You put books on this.'], options: ['a shelf', 'a garage', 'a cooker'], correct: 0, explanation: 'A "shelf" is a flat length of wood or other material attached to a wall or in a unit, used to hold objects like books.' },
        { id: 'v15', text: ['15. This is on the floor in the house.'], options: ['a bathroom', 'a ceiling', 'a carpet'], correct: 2, explanation: 'A "carpet" is a soft floor covering. A ceiling is above you.' },
        { id: 'v16', text: ['16. She drove the car _____ the garage.'], options: ['between', 'on', 'out of'], correct: 2, explanation: '"Out of" expresses movement from the inside of a space (the garage) to the outside. "Between" and "on" do not fit.' },
        { id: 'v17', text: ['17. Our cat is _____ my desk.'], options: ['up', 'under', 'down'], correct: 1, explanation: '"Under" is a preposition of place meaning directly below something. Cats often sit under desks.' },
        { id: 'v18', text: ['18. The chair is _____ the table.'], options: ['between', 'in front', 'behind'], correct: 2, explanation: '"Behind" is a valid preposition of place on its own. "In front" requires "of" to be grammatically complete.' },
        { id: 'v19', text: ['19. There’s a mirror _____ the fireplace.'], options: ['above', 'next', 'into'], correct: 0, explanation: '"Above" is the correct preposition for something located higher than something else, without touching it. "Next" requires "to".' },
        { id: 'v20', text: ['20. There’s a sofa in _____ of the window.'], options: ['front', 'behind', 'between'], correct: 0, explanation: '"In front of" is the correct fixed prepositional phrase. We do not say "in behind of" or "in between of".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['n<b>ear</b>', 'h<b>ere</b>', 'wh<b>ere</b>'], correct: 2, explanation: '"Where" has the /eə/ (air) diphthong. "Near" and "here" both share the /ɪə/ (ear) diphthong.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['h<b>ere</b>', 'w<b>ear</b>', 'st<b>air</b>s'], correct: 0, explanation: '"Here" has the /ɪə/ (ear) diphthong. "Wear" and "stairs" both share the /eə/ (air) diphthong.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['t<b>augh</b>t', 'th<b>ough</b>t', 'f<b>ou</b>nd'], correct: 2, explanation: '"Found" has the /aʊ/ (ow) diphthong. "Taught" and "thought" both share the long /ɔː/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['watch<b>ed</b>', 'kill<b>ed</b>', 'liv<b>ed</b>'], correct: 0, explanation: '"Watched" ends with an unvoiced /t/ sound. "Killed" and "lived" both end with a voiced /d/ sound.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['hat<b>ed</b>', 'want<b>ed</b>', 'ask<b>ed</b>'], correct: 2, explanation: '"Asked" ends with a /t/ sound. "Hated" and "wanted" both add the extra /ɪd/ syllable because their base verbs end in "t" or "d".' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>MI</b>|cro|wave', 'mi|<b>CRO</b>|wave', 'mi|cro|<b>WAVE</b>'], correct: 0, explanation: 'The word "microwave" is stressed on the first syllable (MI-cro-wave). The other options place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>IN</b>|front|of', 'in|<b>FRONT</b>|of', 'in|front|<b>OF</b>'], correct: 1, explanation: 'In the phrase "in front of", the stress falls naturally on the main noun "front" (in-FRONT-of).' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>DI</b>|ning|room', 'di|<b>NING</b>|room', 'di|ning|<b>ROOM</b>'], correct: 0, explanation: 'In compound nouns like "dining room", the stress falls on the first word (DI-ning-room).' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>BAL</b>|co|ny', 'bal|<b>CO</b>|ny', 'bal|co|<b>NY</b>'], correct: 0, explanation: 'The word "balcony" is stressed on the first syllable (BAL-co-ny). The other options are incorrect.' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>FUR</b>|ni|ture', 'fur|<b>NI</b>|ture', 'fur|ni|<b>TURE</b>'], correct: 0, explanation: 'The word "furniture" is stressed on the first syllable (FUR-ni-ture). The other options place the stress on the wrong syllables.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}