import { createFileRoute } from '@tanstack/react-router';
import { TopicPage } from '../features/citizenship/screens';
import { Meta } from '../features/citizenship/shared';
export const Route = createFileRoute('/themes/$slug')({ head: () => Meta('Réviser par thème', 'Comprenez les notions du test de citoyenneté canadienne, une question à la fois.'), component: Page });
function Page() { const { slug } = Route.useParams(); return <TopicPage slug={slug} />; }
