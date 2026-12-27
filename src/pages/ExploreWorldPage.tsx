import React from 'react';
import { PanoramicWorldHero } from '../components/world/PanoramicWorldHero';
import { LifeQuestWorldMap } from '../components/game/LifeQuestWorldMap';

export const ExploreWorldPage: React.FC = () => {
  const scrollToMap = () => {
    document.getElementById('world-map-details')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-12">
      <PanoramicWorldHero onExploreJourney={scrollToMap} />
      <div id="world-map-details" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LifeQuestWorldMap />
      </div>
    </div>
  );
};
