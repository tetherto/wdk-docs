# Multisig Wallet Modules

These notes cover Safe `1.0.0-beta.4` and Squads `1.0.0-beta.5`. Verify the installed version and read its concrete module documentation before constructing transactions.

| Module | Chain | Documentation |
| --- | --- | --- |
| `@tetherto/wdk-wallet-multisig-safe` | EVM | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-multisig-safe |
| `@tetherto/wdk-wallet-multisig-squads` | Solana | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-multisig-squads |

## Safe

- Configure the chain RPC, bundler, and coordinator for the same network. For proposal/message coordination, provide a custom `coordinator`, a hosted `safeApiKey` on an API Kit 4.0.1-supported chain, or a self-hosted/proxy `txServiceUrl`. The default coordinator does not forward the key when a URL is set; a proxy must add required credentials. Keep owner keys separate and require the configured approval threshold.
- The default hosted coordinator rejects unknown proposal/message IDs with plain errors, including bulk and readiness lookups. Nullable missing-item results require a coordinator that returns null.
- Review the complete proposal before approving it. Proposal submission, sufficient signatures, bundler acceptance, and on-chain confirmation are distinct states.
- `sign(message)` proposes a message through the coordinator. It is not a local owner-signature helper.
- `executeProposal()` returns a UserOperation hash and a maximum fee in the operation’s payment asset. Confirm a receipt before reporting execution success.
- `rejectProposal()` verifies the stored operation hash before reusing its nonce. The replacement proposal needs approvals and execution.
- For token payment, the final paymaster must match the generated ERC-20 approval spender and a configured `paymasterAddress` when supplied. Remove `amountToApprove` from upgraded configs.
- The published TypeScript declarations do not accept the exported Safe transaction-service coordinator as the declared coordinator interface. Use the documented default `txServiceUrl` or `safeApiKey` configuration path for TypeScript.

## Squads

- Distinguish the member signer, multisig account, and vault address. The member needs SOL for transaction fees and account rent; vault balances do not pay those costs automatically.
- Check member permission masks, threshold, proposal state, and any timelock before approving or executing.
- Review proposals again after owner or configuration changes. Reconcile partial coordinator operations before retrying.
- Standard SPL token transfers are supported; do not assume Token-2022 support. The quote helpers estimate against vault index zero.
- A coordinator approval whose transaction bundle is not yet fully signed returns `transaction: undefined`. Pending coordinator confirmations are held off-chain, and on-chain confirmations do not increase until a transaction is submitted. A fully signed approval-only bundle can broadcast before the proposal threshold is reached; check for an actual transaction and inspect proposal state before reporting a broadcast or execution.
- Coordinator bundles must keep instruction programs, the multisig, the proposal, and each approving member in the static message accounts. Other accounts can use address lookup tables.
- A custom backend must verify each base58 signature against the supplied `signerAddress` and the exact held `messageBytes` before merging approvals. Reject invalid signatures without changing the held proposal. The SDK interface does not implement this backend validation automatically.

Both modules have chain-specific deployment and recovery prerequisites. Follow their get-started, proposal, owner-management, and error-handling guides rather than assuming the standard wallet transaction flow applies unchanged.
