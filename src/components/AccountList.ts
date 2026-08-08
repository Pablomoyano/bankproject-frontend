import type { Account } from "../models/Account";

export function renderAccountList(accounts: Account[]): string {

    if (accounts.length === 0) {
        return `
            <p class="empty-message">
                No existen cuentas registradas.
            </p>
        `;
    }

    return `
        <div class="account-list">
            ${accounts.map(account => `
                <article class="account-card">
                    <h3>Cuenta ${account.id}</h3>

                    <p>
                        <strong>Titular:</strong>
                        ${account.owner.name}
                    </p>

                    <p>
                        <strong>Saldo:</strong>
                        $${account.balance.toFixed(2)}
                    </p>

                    <p>
                        <strong>Estado:</strong>
                        ${account.active ? "Activa" : "Inactiva"}
                    </p>
                </article>
            `).join("")}
        </div>
    `;
}