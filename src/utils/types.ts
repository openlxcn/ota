export type OtaPlatform = 'ctrip' | 'meituan' | 'fliggy' | 'douyin' | 'xiaohongshu';

export interface PlatformConfig {
  name: OtaPlatform;
  displayName: string;
  icon: string;
  commissionRate: number;
  loginUrl: string;
  description: string;
}

export interface Activity {
  id: string;
  name: string;
  discount: number;
  startDate: string;
  endDate: string;
  eligible: boolean;
  platform: OtaPlatform;
}

export interface PriceCalculation {
  basePrice: number;
  discount: number;
  discountedPrice: number;
  commissionRate: number;
  netPrice: number;
  platform: OtaPlatform;
}

export interface ActionLog {
  timestamp: string;
  platform: OtaPlatform;
  action: string;
  details: any;
  status: 'success' | 'error' | 'pending';
}

export interface OperationReport {
  date: string;
  activities: Activity[];
  priceCalculations: PriceCalculation[];
  logs: ActionLog[];
  suggestions: string[];
  summary: string;
}

export interface VersionInfo {
  version: string;
  date: string;
  features: string[];
  fixes: string[];
  breakingChanges: string[];
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}
