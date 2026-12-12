import type { Exam, Feedback, Language, Offer, Question, Review, Summary } from './types';

export const topics = [
  { domain: 'Citoyenneté', slug: 'citoyennete', icon: 'citizenship' },
  { domain: 'Culture', slug: 'culture', icon: 'culture' },
  { domain: 'Économie', slug: 'economie', icon: 'economy' },
  { domain: 'Élections', slug: 'elections', icon: 'elections' },
  { domain: 'Géographie', slug: 'geographie', icon: 'geography' },
  { domain: 'Gouvernement', slug: 'gouvernement', icon: 'government' },
  { domain: 'Histoire', slug: 'histoire', icon: 'history' },
  { domain: 'Institutions', slug: 'institutions', icon: 'institutions' },
  { domain: 'Justice et lois', slug: 'justice-et-lois', icon: 'justice' },
  { domain: 'Politique', slug: 'politique', icon: 'politics' },
  { domain: 'Symboles', slug: 'symboles', icon: 'symbols' },
];
const rows = [
  ['Histoire', 'Qui étaient les premiers habitants du Canada ?', 'Les peuples autochtones', 'Les explorateurs français', 'Les colons britanniques', 'Les Vikings', 'Les Premières Nations, les Inuits et les Métis sont les peuples autochtones du Canada.', 'Discover Canada — Les peuples autochtones'],
  ['Symboles', 'Quel symbole figure sur le drapeau canadien ?', 'Une feuille d’érable', 'Un castor', 'Une étoile', 'Une fleur de lys', 'La feuille d’érable figure au centre du drapeau national.', 'Discover Canada — Les symboles canadiens'],
  ['Géographie', 'Quelle est la capitale du Canada ?', 'Ottawa', 'Toronto', 'Montréal', 'Vancouver', 'Ottawa est la capitale fédérale du Canada.', 'Discover Canada — Les régions du Canada'],
  ['Élections', 'À quel âge peut-on voter à une élection fédérale ?', '18 ans', '16 ans', '19 ans', '21 ans', 'Les citoyens canadiens âgés de 18 ans ou plus peuvent voter aux élections fédérales.', 'Discover Canada — Les élections fédérales'],
  ['Gouvernement', 'Quel est le système de gouvernement du Canada ?', 'Une démocratie parlementaire', 'Une république présidentielle', 'Une monarchie absolue', 'Une confédération sans Parlement', 'Le Canada est une démocratie parlementaire, une monarchie constitutionnelle et un État fédéral.', 'Discover Canada — Le gouvernement canadien'],
  ['Citoyenneté', 'Quelle est une responsabilité des citoyens canadiens ?', 'Respecter les lois', 'Posséder une maison', 'Parler trois langues', 'Travailler au Parlement', 'Respecter les lois est une responsabilité de tous les citoyens.', 'Discover Canada — Droits et responsabilités'],
  ['Justice et lois', 'Que signifie la primauté du droit ?', 'Personne n’est au-dessus de la loi', 'Seul le gouvernement respecte la loi', 'Les lois sont facultatives', 'Les juges créent toutes les lois', 'La primauté du droit signifie que tous, y compris le gouvernement, doivent respecter la loi.', 'Discover Canada — Le système de justice'],
  ['Institutions', 'Quels sont les trois éléments du Parlement ?', 'Le souverain, le Sénat et la Chambre des communes', 'Les provinces, les villes et les territoires', 'La police, les tribunaux et l’armée', 'Le premier ministre et deux maires', 'Le Parlement comprend le souverain, le Sénat et la Chambre des communes.', 'Discover Canada — Le gouvernement canadien'],
  ['Culture', 'Quelles sont les deux langues officielles du Canada ?', 'Le français et l’anglais', 'Le français et l’espagnol', 'L’anglais et l’italien', 'L’anglais et l’allemand', 'Le français et l’anglais sont les deux langues officielles du Canada.', 'Discover Canada — Qui sommes-nous ?'],
  ['Histoire', 'En quelle année la Confédération canadienne a-t-elle été créée ?', '1867', '1812', '1905', '1982', 'La Confédération a été créée le 1er juillet 1867.', 'Discover Canada — L’histoire du Canada'],
];
const englishRows = [
  ['History', 'Who were the first inhabitants of Canada?', 'Indigenous peoples', 'French explorers', 'British settlers', 'The Vikings', 'First Nations, Inuit and Métis are the Indigenous peoples of Canada.'],
  ['Symbols', 'Which symbol appears on the Canadian flag?', 'A maple leaf', 'A beaver', 'A star', 'A fleur-de-lis', 'A maple leaf appears in the centre of the national flag.'],
  ['Geography', 'What is the capital of Canada?', 'Ottawa', 'Toronto', 'Montreal', 'Vancouver', 'Ottawa is the federal capital of Canada.'],
  ['Elections', 'At what age can you vote in a federal election?', '18', '16', '19', '21', 'Canadian citizens aged 18 or older can vote in federal elections.'],
  ['Government', 'What is Canada’s system of government?', 'A parliamentary democracy', 'A presidential republic', 'An absolute monarchy', 'A confederation without Parliament', 'Canada is a parliamentary democracy, a constitutional monarchy and a federal state.'],
  ['Citizenship', 'What is a responsibility of Canadian citizens?', 'Obeying the law', 'Owning a home', 'Speaking three languages', 'Working in Parliament', 'Obeying the law is a responsibility of all citizens.'],
  ['Justice and laws', 'What does the rule of law mean?', 'No one is above the law', 'Only the government obeys the law', 'Laws are optional', 'Judges make all laws', 'Everyone, including the government, must obey the law.'],
  ['Institutions', 'What are the three parts of Parliament?', 'The Sovereign, Senate and House of Commons', 'Provinces, cities and territories', 'Police, courts and armed forces', 'The Prime Minister and two mayors', 'Parliament consists of the Sovereign, Senate and House of Commons.'],
  ['Culture', 'What are Canada’s two official languages?', 'French and English', 'French and Spanish', 'English and Italian', 'English and German', 'French and English are Canada’s official languages.'],
  ['History', 'In what year was Canadian Confederation established?', '1867', '1812', '1905', '1982', 'Confederation was established on July 1, 1867.'],
];
function makeQuestions(source: string[][]): Question[] {
  return source.map((r, i) => ({ id: `q${i + 1}`, domain: r[0] ?? '', text: r[1] ?? '', choices: [r[3] ?? '', r[2] ?? '', r[4] ?? '', r[5] ?? ''] }));
}
export const questions: Record<Language, Question[]> = { fr: makeQuestions(rows), en: makeQuestions(englishRows) };
export const feedbacks: Record<Language, Record<string, Feedback>> = {
  fr: Object.fromEntries(rows.map((r, i) => [`q${i + 1}`, { answer: r[2] ?? '', explanation: r[6] ?? '', guideRef: r[7] ?? null }])),
  en: Object.fromEntries(englishRows.map((r, i) => [`q${i + 1}`, { answer: r[2] ?? '', explanation: r[6] ?? '', guideRef: 'Discover Canada' }])),
};
export function mockExam(lang: Language, kind: 'free' | 'mock' = 'free'): Exam {
  const qs = kind === 'free' ? questions[lang] : [...questions[lang], ...questions[lang].map(q => ({ ...q, id: `${q.id}-2` }))];
  return { id: `demo-${kind}`, kind, total: qs.length, timeLimitSec: kind === 'free' ? null : 2700, startedAt: '2026-12-12T12:00:00Z', questions: qs };
}
export const offer: Offer = { price: '19,99 $ CA', durationDays: 90, refundDays: 14 };
export const summary: Summary = { readiness: 72, exams: 3, dueCount: 8, chapters: topics.map((t, i) => ({ domain: t.domain, mastered: [8, 6, 4, 7, 9, 5, 6, 7, 4, 5, 8][i] ?? 0, seen: 10 })) };
export const reviews: Review[] = [];
export const faqs = [
  { question: 'Comment se déroule le test de citoyenneté ?', answer: 'Le test comprend 20 questions à choix multiples ou vrai/faux. Vous avez 45 minutes pour répondre et devez obtenir au moins 15 bonnes réponses (75 %).' },
  { question: 'Le quiz gratuit est-il vraiment gratuit ?', answer: 'Oui. Vous pouvez vous entraîner avec 10 questions et consulter une correction immédiate, sans paiement.' },
  { question: 'Que comprend l’accès Premium ?', answer: 'Les examens blancs chronométrés, la révision des erreurs, les explications audio et un PDF de révision personnalisé, pendant 90 jours.' },
  { question: 'Puis-je me préparer en anglais ?', answer: 'Oui, les quiz et les examens blancs sont disponibles en français et en anglais.' },
  { question: 'Ce site est-il affilié au gouvernement du Canada ?', answer: 'Non. TestYourCitizenship est un service indépendant. Consultez le guide officiel Discover Canada pour votre préparation.' },
];
export const dictionary = {
  fr: { quiz: 'Quiz gratuit', intro: 'Un premier pas vers votre citoyenneté.', description: '10 questions pour tester vos connaissances, à votre rythme. Une correction après chaque réponse.', start: 'Commencer le quiz', question: 'QUESTION', of: 'SUR', next: 'Question suivante', finish: 'Voir mon résultat', correct: 'Bonne réponse !', incorrect: 'Pas tout à fait.', correctAnswer: 'Bonne réponse :', source: 'Source', result: 'Votre résultat', restart: 'Recommencer', detail: 'Votre progression par thème', locked: 'Découvrez votre score par thème avec Premium.', passed: 'Bravo, objectif atteint !', failed: 'Continuez, vous êtes sur la bonne voie.', select: 'Choisissez une réponse pour voir la correction.', mock: 'Examen blanc', remaining: 'Temps restant', submit: 'Terminer l’examen', noCorrection: 'Vos réponses seront corrigées à la fin de l’examen.', listen: 'Écouter la question', quit: 'Quitter', review: 'Révision des erreurs', empty: 'Aucune question disponible.' },
  en: { quiz: 'Free quiz', intro: 'Your first step towards citizenship.', description: '10 questions to test your knowledge, at your own pace. Instant feedback after every answer.', start: 'Start the quiz', question: 'QUESTION', of: 'OF', next: 'Next question', finish: 'See my result', correct: 'Correct answer!', incorrect: 'Not quite.', correctAnswer: 'Correct answer:', source: 'Source', result: 'Your result', restart: 'Try again', detail: 'Your progress by topic', locked: 'Unlock your score by topic with Premium.', passed: 'Well done, goal reached!', failed: 'Keep going, you’re making progress.', select: 'Choose an answer to see the explanation.', mock: 'Mock exam', remaining: 'Time remaining', submit: 'Finish exam', noCorrection: 'Your answers will be marked at the end of the exam.', listen: 'Listen to the question', quit: 'Exit', review: 'Review mistakes', empty: 'No questions available.' },
};
