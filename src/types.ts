export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  type: 'software' | 'hardware' | 'fullstack';
  tags: string[];
  links: {
    github?: string;
    demo?: string;
  };
  coordinates: {
    x: number; // For rendering on neural network canvas (0 to 100 percentages)
    y: number;
  };
  status: 'active' | 'deployed' | 'development' | 'prototype';
  techStack: string[];
  systemSpecs?: string;
  readingTime?: number;
}

export interface HardwareDevice {
  id: string;
  name: string;
  category: 'MCU' | 'SBC' | 'Sensor Network' | 'Automation';
  description: string;
  specs: string[];
  firmwareLanguage: string;
  telemetryKeys: string[];
  status: 'online' | 'standby' | 'diagnosing' | 'offline';
  voltage: string;
  lastSync: string;
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  type: 'education' | 'engineering' | 'project' | 'milestone';
  organization: string;
  description: string;
  details: string[];
  achievementMetric?: string;
}

export interface OrbitSkill {
  id: string;
  name: string;
  category: 'software' | 'hardware' | 'systems';
  level: number; // 0-100
  orbitRadius: number; // Base orbital radius
  speed: number; // Speed multiplier
  color: string; // Tailwind cyan/blue/purple color mapping
}

export interface DesktopFile {
  id: string;
  name: string;
  type: 'file' | 'app' | 'terminal' | 'network' | 'lab';
  content?: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
}
