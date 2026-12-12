import { createFileRoute } from '@tanstack/react-router';
import { ProfilePage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/profil')({ head: () => Meta('Mon profil', 'Préparez votre test de citoyenneté canadienne avec TestYourCitizenship.'), component: ProfilePage });
