import { createFileRoute } from '@tanstack/react-router';
import { PremiumPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/premium')({ head: () => Meta('Premium', 'Préparez votre test de citoyenneté canadienne avec TestYourCitizenship.'), component: PremiumPage });
