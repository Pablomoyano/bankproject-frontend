import type { Account } from "../models/Account";

export function renderTransferForm(accounts: Account[]): string {

    const options = accounts
        .map(account => `
            <option value="${account.id}">
                ${account.id} - ${account.owner.name}
            </option>
        `)
        .join("");

    return `
        <form id="transfer-form" class="transfer-form">

            <h3>Realizar transferencia</h3>

            <div class="form-group">
                <label for="origin">
                    Cuenta origen
                </label>

                <select id="origin" required>
                    ${options}
                </select>
            </div>

            <div class="form-group">
                <label for="destination">
                    Cuenta destino
                </label>

                <select id="destination" required>
                    ${options}
                </select>
            </div>

            <div class="form-group">
                <label for="amount">
                    Monto
                </label>

                <input
                    id="amount"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                />
            </div>

            <button type="submit">
                Transferir
            </button>

            <p id="transfer-message"></p>

        </form>
    `;
}