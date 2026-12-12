import { createFileRoute } from '@tanstack/react-router';
import { QuizPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/quiz')({ head: () => Meta('Quiz gratuit', 'Préparez votre test de citoyenneté canadienne avec TestYourCitizenship.'), component: QuizPage });
