import React from 'react';

export interface Culture {
  id: number;
  cultureName: string;
  area: number;
  plantingDate: string;
  harvestDays: number;
  estimatedHarvestDate: string | null;
  status: string;
}

export interface DashboardSummary {
  cultures: {
    active: number;
    nextHarvests: Culture[];
  };
  animals: {
    active: number;
    readyForSlaughter: number;
    nearSlaughter: number;
  };
  eggs: {
    today: number;
    averageLast7Days: number;
  };
  machines: {
    active: number;
    maintenance: number;
  };
  losses: {
    total: number;
  }
}

export interface SummaryCardProps {
  icon: React.ReactNode;
  badge: string;
  badgeType: 'green' | 'neutral';
  value: string;
  label: string;
}

export interface ActivityCardProps {
  title: string;
  subtitle: string;
  timeLabel: string;
}
