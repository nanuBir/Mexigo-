// Plans are configuration. Later this file is replaced by Firebase Remote Config / Admin.
export interface Plan { id: string; name: string; priceInr: number; devices: number; features: string[] }
export const plans: Plan[] = [
  { id: 'starter', name: 'Starter', priceInr: 0, devices: 1, features: ['Ready-made templates', 'PDF and PNG export', 'Works offline'] },
  { id: 'basic', name: 'Basic', priceInr: 49, devices: 1, features: ['Full template catalog', '10 custom formats', 'Cloud backup'] },
  { id: 'plus', name: 'Plus', priceInr: 99, devices: 2, features: ['Unlimited custom formats', 'Advanced designer', 'Google Sheets import'] },
  { id: 'pro', name: 'Pro', priceInr: 199, devices: 3, features: ['Inventory and scanning', 'Data export', 'Priority support'] },
];
