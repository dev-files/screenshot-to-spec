import { createFileRoute } from '@tanstack/react-router';
import { TrainingPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/entrainement')({ head: () => Meta('Entraînement Premium', 'Préparez votre test de citoyenneté canadienne avec TestYourCitizenship.'), component: TrainingPage });
