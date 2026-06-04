export interface HistoricalEvent {
  id: string;
  era: string;
  dynasty: string;
  year: string;
  title: string;
  description: string;
  keyFigures: string[];
  achievements: string[];
  category: 'political' | 'cultural' | 'scientific' | 'military';
  timelinePosition: number;
}

export interface Dynasty {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  description: string;
  notableEvents: string[];
  color: string;
}

export interface Era {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  dynasties: string[];
  characteristics: string[];
}
