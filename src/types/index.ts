export interface Substraction {
    reason: string;
    amount: number;
    type?: TransactionTypes
}
export type TransactionTypes = "deposit" | "withdraw";

export interface StateType {
    salary: number;
    name: string;
}