import { createFileRoute } from '@tanstack/react-router';
import { HomeController } from '../features/citizenship/home';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/')({ head: () => Meta('Préparez votre citoyenneté canadienne', 'Quiz gratuit et entraînement au test de citoyenneté canadienne en français et en anglais.'), component: HomeController });
