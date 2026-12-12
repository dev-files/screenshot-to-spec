import { createFileRoute } from '@tanstack/react-router';
import { ThanksPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/merci')({ head: () => Meta('Merci', 'Préparez votre test de citoyenneté canadienne avec TestYourCitizenship.'), component: ThanksPage });
