
export enum Role {
  AdminGeral = 'Admingeral',
  Reparador = 'Reparador',
  GroupLeaderReparo = 'Group Leader Reparo',
  LiderReparo = 'Lider Reparo',
  AnalistaLogistica = 'Analista de Logistica',
  LiderLogisticaI = 'Lider de Logistica I',
  LiderLogisticaII = 'Lider de Logistica II',
  LiderLogistica = 'Lider de Logistica',
  OperadorLogistica = 'Operador de Logistica',
  CoordenadorLogistica = 'Coordenador de Logistica',
  SupervisorLogistica = 'Supervisor de Logistica',
  SupervisorAssembly = 'Supervisor Assembly',
  Viewer = 'Viewer',
}

export const SHOPS = [
  'Body Shop',
  'Paint Shop',
  'General Assembly',
  'Quality Technology',
  'R&D'
];

export const SCREEN_IDS = {
  BOX_REPAIR: 'BOX_REPAIR',
  PARKING: 'PARKING',
  REWORKERS: 'REWORKERS',
  SUPPLY_PARTS: 'SUPPLY_PARTS',
  KPI: 'KPI',
  USERS: 'USERS'
};

export const SCREEN_LABELS = {
  [SCREEN_IDS.BOX_REPAIR]: 'Box Repair',
  [SCREEN_IDS.PARKING]: 'Parking',
  [SCREEN_IDS.REWORKERS]: 'Reworkers',
  [SCREEN_IDS.SUPPLY_PARTS]: 'Supply Parts',
  [SCREEN_IDS.KPI]: 'KPI',
  [SCREEN_IDS.USERS]: 'User Mgmt'
};

export interface User {
  id: string;
  username: string;
  role: Role;
  status: 'pending' | 'approved' | 'rejected';
  permissions: string[]; // List of SCREEN_IDS allowed
}

export interface Vehicle {
  vin: string;
  lane: string;
  spot: number;
  area: 'BOX_REPAIR' | 'PARKING';
  responsible: string[];
  allocatedAt: string; // ISO date
  allocatedBy: string;
  waitingForParts: boolean;
  priority: boolean;
  priorityComment?: string;
  observations?: string;
  relocationReason?: string;
  status: 'active' | 'completed';
}

export interface PartRequest {
  id: string;
  vin?: string;
  line?: string;
  partNumber: string;
  partName: string;
  quantity: number;
  reason: string;
  requester: string;
  color: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  type: 'REPAIR_ROBBERY' | 'LINE_ROBBERY';
  requestDate: string;
  approvalDate?: string; // Timer start
  completionDate?: string; // Timer end
  rejectionReason?: string;
}

export interface BOMItem {
  partNumber: string;
  partName: string;
  line: string; // Column C
}

export interface ReworkRecord {
  id: string;
  vin: string;
  shop: string;
  durationSeconds: number;
  date: string;
  technician: string;
  status: 'completed' | 'cancelled';
}

export const COLOR_CODES: Record<string, string> = {
  '8T': 'Sun Gold Black',
  '9C': 'Hamilton White',
  'DX': 'Nebula Grey',
  'F3': 'Ayers Grey',
  'H4': 'Atlantis Blue',
  'KU': 'KU Grey'
};

export const determineColor = (partNumber: string): string => {
  if (!partNumber) return 'Incolor';
  const suffix = partNumber.slice(-2).toUpperCase();
  return COLOR_CODES[suffix] || 'Incolor';
};
