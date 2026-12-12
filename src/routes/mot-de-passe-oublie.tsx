import { createFileRoute } from '@tanstack/react-router';
import { AccountPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/mot-de-passe-oublie')({ head: () => Meta('Votre compte', 'Votre espace de préparation à la citoyenneté canadienne.'), component: Page });
function Page() { return <AccountPage mode="mot-de-passe-oublie" />; }
