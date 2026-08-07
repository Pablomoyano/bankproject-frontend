import type { Customer } from "./Customer";

export interface Account {
    id: string;
    owner: Customer;
    balance: number;
    active: boolean;
}