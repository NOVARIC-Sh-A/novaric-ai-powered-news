import React from 'react';
import { HabitatModelCCardsGrid } from './HabitatModelCCardsGrid';

interface Section01Level1HabitatProps {
  onOpenH01Detail?: () => void;
}

export const Section01Level1Habitat: React.FC<Section01Level1HabitatProps> = ({
  onOpenH01Detail,
}) => {
  return (
    <HabitatModelCCardsGrid
      onOpenH01Detail={onOpenH01Detail}
      showStatusBanner
      headingSq="Seksioni 02 › Niveli I — Habitati: Dhjetë Fushat H01–H10 (Modeli C)"
      headingEn="Section 02 › Level I — Habitat: Ten Domains H01–H10 (Model C)"
    />
  );
};

export default Section01Level1Habitat;
