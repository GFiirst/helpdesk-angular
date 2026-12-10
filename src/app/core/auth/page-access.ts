import { UserRole } from './auth.models';

export const PAGE_ACCESS = {
    overview:['user', 'agent', 'manager', 'admin'],
    ticketList:['user', 'agent', 'manager', 'admin'],
    ticketCreate: ['user', 'agent', 'manager', 'admin'],
    myWork: ['agent', 'manager', 'admin'],
    teams: ['manager', 'admin'],
    categories: ['manager', 'admin'],
    slaPolicies: ['manager', 'admin'],
    users: ['manager', 'admin'],
    branches: ['admin'],
} satisfies Record<string, UserRole[]>;
