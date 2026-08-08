import type { Account } from "../models/Account";
import { renderAccountList } from "../components/AccountList";

export function renderDashboard(accounts: Account[]): string {

    return `
        <section class="dashboard">

            <div class="dashboard-header">
                <h2>Panel principal</h2>
                <p>Gestión de cuentas bancarias</p>
            </div>

            <section class="accounts-section">
                <h3>Cuentas</h3>

                ${renderAccountList(accounts)}
            </section>

        </section>
    `;
}