export const AccountStatus = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE"
} as const;

export type AccountStatus =
    typeof AccountStatus[keyof typeof AccountStatus];