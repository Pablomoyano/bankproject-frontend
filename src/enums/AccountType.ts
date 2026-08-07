export const AccountType = {
    CHECKING: "CHECKING",
    SAVINGS: "SAVINGS"
} as const;

export type AccountType =
    typeof AccountType[keyof typeof AccountType];