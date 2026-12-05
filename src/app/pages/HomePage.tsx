import { Hero } from '../components/Hero';
import { LessonsQuickAccess } from '../components/LessonsQuickAccess';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { CallToAction } from '../components/CallToAction';

export function HomePage() {
  return (
    <>
      <Hero />
      <LessonsQuickAccess />
      <FeaturedProjects />
      <CallToAction />
    </>
  );
}
