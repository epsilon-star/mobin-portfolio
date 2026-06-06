import { Project, HardwareDevice, Milestone, OrbitSkill, DesktopFile } from './types';

export const SKILL_ITEMS: OrbitSkill[] = [
  { id: 'python', name: 'Python', category: 'software', level: 95, orbitRadius: 110, speed: 0.9, color: '#00E5FF' },
  { id: 'cpp', name: 'C++', category: 'software', level: 90, orbitRadius: 135, speed: 0.7, color: '#3B82F6' },
  { id: 'react-native', name: 'React Native', category: 'software', level: 88, orbitRadius: 160, speed: 0.8, color: '#8B5CF6' },
  { id: 'django', name: 'Django', category: 'software', level: 85, orbitRadius: 185, speed: 0.6, color: '#00E5FF' },
  { id: 'linux', name: 'Linux OS', category: 'systems', level: 92, orbitRadius: 210, speed: 0.5, color: '#3B82F6' },
  { id: 'networking', name: 'Networking', category: 'systems', level: 85, orbitRadius: 235, speed: 0.45, color: '#8B5CF6' },
  { id: 'arduino', name: 'Arduino', category: 'hardware', level: 90, orbitRadius: 260, speed: 0.4, color: '#00E5FF' },
  { id: 'raspberry', name: 'Raspberry Pi', category: 'hardware', level: 88, orbitRadius: 285, speed: 0.35, color: '#3B82F6' },
  { id: 'android', name: 'Android Dev', category: 'software', level: 82, orbitRadius: 310, speed: 0.3, color: '#8B5CF6' }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'cyber-link',
    title: 'Aether Network Analyzer',
    description: 'High-performance packet telemetry and Linux socket monitoring suite.',
    longDescription: 'A modular network inspector and packet telemetry controller running natively on Linux. Designed to intercept network routing topologies, analyze live stream data, and output responsive terminal dashboard layouts with extremely low latency. Built using Python and C++ structures.',
    type: 'software',
    tags: ['Linux', 'Python', 'C++', 'Networking'],
    links: { github: 'https://github.com/mobinbaratian' },
    coordinates: { x: 25, y: 30 },
    status: 'deployed',
    techStack: ['Python', 'C++', 'Linux Sockets', 'PyQt HUD'],
    systemSpecs: 'Linux Core kernel 6.1+, socket access, CPU utilization: ~1.2%',
    readingTime: 4
  },
  {
    id: 'apex-os',
    title: 'Apex Android Workspace',
    description: 'Dual-surface React Native OS interface bridging hardware sensors to android layouts.',
    longDescription: 'An atmospheric Android launcher framework utilizing React Native and backend Android system bridges. Pulls live telemetry metrics directly from embedded device chips and transforms them into interactive glassmorphism user experiences.',
    type: 'software',
    tags: ['React Native', 'Android Dev', 'TypeScript', 'Java Bridge'],
    links: { github: 'https://github.com/mobinbaratian' },
    coordinates: { x: 45, y: 55 },
    status: 'active',
    techStack: ['React Native', 'Android SDK', 'Native Bindings', 'motion'],
    systemSpecs: 'Android SDK API 33+, 120Hz display compliance, thread-isolated sensory loops',
    readingTime: 5
  },
  {
    id: 'smart-grid',
    title: 'Django Grid controller',
    description: 'Autonomous micro-grid hardware aggregator and control panel dashboards.',
    longDescription: 'A full-stack control grid leveraging Django rest layers to orchestrate Arduino micro-grid systems. Connects physical voltage sensor arrays directly to intuitive responsive cyber-graphs using real-time polling mechanisms.',
    type: 'fullstack',
    tags: ['Django', 'Python', 'Arduino', 'WebSockets'],
    links: { github: 'https://github.com/mobinbaratian' },
    coordinates: { x: 75, y: 35 },
    status: 'deployed',
    techStack: ['Django REST Framework', 'Tailwind CSS', 'Arduino', 'PostgreSQL'],
    systemSpecs: 'Django 4.2+, SQLite/Postgres backend, typical ping: <15ms',
    readingTime: 6
  },
  {
    id: 'fusion-core',
    title: 'Fusion Core Smart Hub',
    description: 'Full-duplex sensory supervisor for hardware laboratory microservices.',
    longDescription: 'An automation terminal capturing data from physical lab apparatus arrays and feeding telemetry into Linux containers. Employs hardware-level serial communication and Django microservices to expose REST endpoints securely.',
    type: 'hardware',
    tags: ['Arduino', 'Raspberry Pi', 'Linux', 'Python'],
    links: { github: 'https://github.com/mobinbaratian' },
    coordinates: { x: 60, y: 75 },
    status: 'prototype',
    techStack: ['Raspberry Pi SBC', 'Arduino Wiring', 'Serial Port API', 'Linux Bash'],
    systemSpecs: 'SBC 4-core Cortex-A72, 8GB RAM, custom physical shield v2.4',
    readingTime: 8
  }
];

export const HARDWARE_DEVICES: HardwareDevice[] = [
  {
    id: 'dev-rpi',
    name: 'Lab Supervisor SBC-04',
    category: 'SBC',
    description: 'Centrally coordinates network data and manages laboratory telemetry hooks.',
    specs: ['Broadcom BCM2711 @ 1.8GHz', '8GB LPDDR4-3200 SDRAM', 'Ubuntu Server 22.04 LTS'],
    firmwareLanguage: 'Linux Shell / Python',
    telemetryKeys: ['Core Temp', 'RAM Load', 'Active Threads', 'Node Ping'],
    status: 'online',
    voltage: '5.1V',
    lastSync: '0 SECS AGO'
  },
  {
    id: 'dev-mcu',
    name: 'Sensor Network Node-08',
    category: 'MCU',
    description: 'Low-latency board capturing micro-grid voltage and mechanical telemetry.',
    specs: ['ATmega2560 @ 16MHz', '256KB Flash ROM', 'Direct ADC Hardware registers'],
    firmwareLanguage: 'C++ / Embedded Wiring',
    telemetryKeys: ['Input Voltage', 'Frequency Hz', 'Relay State', 'Thermal State'],
    status: 'online',
    voltage: '3.3V / 5V',
    lastSync: '2 SECS AGO'
  },
  {
    id: 'dev-net',
    name: 'Aether VPN Router Core',
    category: 'Automation',
    description: 'Hardware encapsulation layer and active proxy routing custom virtual topologies.',
    specs: ['Quad-core ARM @ 1.2GHz', '2GB Cache RAM', 'Cyber Mesh v1.0 custom firmware'],
    firmwareLanguage: 'Python / iptables',
    telemetryKeys: ['Incoming Packets', 'Route Entropy', 'Active Sockets', 'Bandwidth'],
    status: 'standby',
    voltage: '12V',
    lastSync: '12 SECS AGO'
  }
];

export const TIMELINE_MILESTONES: Milestone[] = [
  {
    id: 't-commence',
    date: '2024 - PRESENT',
    title: 'Electrical Engineering Student',
    type: 'education',
    organization: 'Technical University Spec',
    description: 'Investigating core electrical systems, circuitry modeling, custom microarchitectures, and hardware interfaces.',
    details: [
      'Mastered signal processing, transistor theory, and semiconductor layout principles',
      'Engineered smart laboratory components syncing sensory telemetry directly with terminal hubs',
      'Maintained consistent excellence in embedded research and hardware prototypes'
    ],
    achievementMetric: '94% Lab Rating'
  },
  {
    id: 't-software',
    date: '2023 - PRESENT',
    title: 'Software Engineer & Builder',
    type: 'engineering',
    organization: 'Digital Space Laboratory',
    description: 'Writing fast, responsive web systems, high-speed multi-threaded scripts, and systems bridges.',
    details: [
      'Developed native bridges in React Native to route sensory arrays into clean mobile interfaces',
      'Configured Django backends optimizing REST APIs and socket listeners for fast metrics display',
      'Wrote high-performance algorithms in Python and C++ to supervise complex concurrent queues'
    ],
    achievementMetric: '15+ Projects Built'
  },
  {
    id: 't-lab',
    date: '2025',
    title: 'Hardware Innovation Frameworks',
    type: 'project',
    organization: 'Open Source Embedded Group',
    description: 'Integrated Arduino arrays and Raspberry Pi supervisors for autonomous laboratory routing.',
    details: [
      'Engineered a complete network mesh topology connecting edge modules with zero-loss telemetry',
      'Designed a custom command parsing architecture mapping microcontrollers over standard serial lines'
    ],
    achievementMetric: 'Sub-10ms Telemetry Sync'
  }
];

export const INITIAL_FILES: DesktopFile[] = [
  {
    id: 'f-readme',
    name: 'README_CORE.txt',
    type: 'file',
    content: `========================================================
MOBIN BARATIAN // VIRTUAL PORTFOLIO CODENAME: "AETHER"
========================================================

ROLE: Software Engineer & Electrical Engineering Student
LOCATION: Embedded Laboratory / Cyber Grid
TACTICAL FOCUS: Software + Hardware Synthesized Futures

This environment houses active project networks, interactive laboratory
simulators, neural skill vectors, and spatial hardware diagrams.

[ACTIONS ALLOWED]:
- Drag windows across the virtual glass deck.
- Open/Minimize/Maximize terminal interfaces.
- Try the secret terminal system via "/" command trigger.
  (Type /help to query system indices)

"The future is built at the interface of software
 and copper wires."`,
    icon: 'FileText',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    position: { x: 40, y: 140 },
    size: { width: 420, height: 320 }
  },
  {
    id: 'f-terminal',
    name: 'Cyber_Shell.exe',
    type: 'terminal',
    icon: 'Terminal',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 300, y: 120 },
    size: { width: 550, height: 380 }
  },
  {
    id: 'f-lab',
    name: 'Hardware_Lab.sys',
    type: 'lab',
    icon: 'Cpu',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 180, y: 80 },
    size: { width: 620, height: 440 }
  }
];
