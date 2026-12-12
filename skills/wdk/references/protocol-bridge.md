# protocol-bridge — USD₮0 Cross-Chain Bridge

## Links

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-protocol-bridge-usdt0-evm |
| **GitHub** | https://github.com/tetherto/wdk-protocol-bridge-usdt0-evm |
| **Docs — Overview** | https://docs.wallet.tether.io/sdk/bridge-modules/bridge-usdt0-evm |
| **Docs — Usage** | https://docs.wallet.tether.io/sdk/bridge-modules/bridge-usdt0-evm/usage |
| **Docs — Configuration** | https://docs.wallet.tether.io/sdk/bridge-modules/bridge-usdt0-evm/configuration |
| **Docs — API Reference** | https://docs.wallet.tether.io/sdk/bridge-modules/bridge-usdt0-evm/api-reference |
| **USD₮0 Docs** | https://docs.usdt0.to |
| **USD₮0 Deployments** | https://docs.usdt0.to/technical-documentation/deployments |

## Package

```bash
npm install @tetherto/wdk-protocol-bridge-usdt0-evm @tetherto/wdk-wallet-evm
```

```javascript
import Usdt0ProtocolEvm from '@tetherto/wdk-protocol-bridge-usdt0-evm'
import { WalletAccountEvm } from '@tetherto/wdk-wallet-evm'
```

## Choose the account flow

From `1.0.0-beta.9`, the constructor accepts shared `IWalletAccountReadOnly` and `IWalletAccount` interfaces. Runtime use still requires EVM-compatible account operations and the account's internal `_config.provider`; implementing the shared interface alone is insufficient. Read-only accounts can quote. Execution additionally requires a callable `sendTransaction()`.

⚠️ The bridge is incompatible with manager-derived accounts that retain a shared ethers `Provider` in their configuration. Those accounts contain an ethers `Provider`, while the bridge treats every non-string value as EIP-1193 and rejects it during construction. Use a directly constructed `WalletAccountEvm` with its original URL or EIP-1193 input. Do not mutate `_config`. This direct account is outside WDK Core's policy and middleware decoration, so retain any required application checks and account-level fee caps explicitly.

| Account | Approval behavior | Submission |
|---|---|---|
| Standard `WalletAccountEvm` | Call `account.approve()` for the source-chain OFT or bridge spender before `bridge()`. | Approval and bridge are separate EVM transactions. |
| `WalletAccountEvmErc4337` | Do not call `account.approve()` separately. The protocol builds an approval to the transaction-value helper. | Approval and helper bridge call are submitted in one UserOperation. |

ERC-4337 helper bridging is available from Ethereum, Arbitrum, Plasma, and Polygon. Other supported EVM source chains require a standard account.

Helper selection and batching use the bridge package's concrete ERC-4337 classes. Bridge beta.14 pins `@tetherto/wdk-wallet-evm-erc-4337` to beta.11. An account from a separate package copy or version takes the standard path and skips the helper and per-call ERC-4337 configuration. Use the exact isolated pair below.

## Standard account quick reference

Use the [allowance preparation helper](https://docs.wdk.tether.io/sdk/bridge-modules/bridge-usdt0-evm/guides/bridge-tokens#confirm-the-source-token-allowance) to confirm any required approval before quoting.

```javascript
const evmAccount = new WalletAccountEvm(seedPhrase, "0'/0/0", {
  provider: 'https://eth.drpc.org',
  transactionMaxFee: 5000000000000000n
})

const bridge = new Usdt0ProtocolEvm(evmAccount, {
  bridgeMaxFee: 1000000000000000n
})

const options = {
  targetChain: 'arbitrum',
  recipient: '0x...',
  token: '0x...',
  amount: 1000000n,
  oftContractAddress: process.env.USDT0_OFT_ADDRESS
}

try {
  await approveBridgeAmount(evmAccount, options.token, options.oftContractAddress, options.amount)

  const quote = await bridge.quoteBridge(options)

  const result = await bridge.bridge(options)
} finally {
  evmAccount.dispose()
}
```

For a standard account, `fee` and `bridgeFee` are in source-chain native base units. `bridge()` rejects when `fee + bridgeFee` is equal to or greater than `bridgeMaxFee`.

## ERC-4337 quick reference

```bash
npm install --save-exact @tetherto/wdk-protocol-bridge-usdt0-evm@1.0.0-beta.14 @tetherto/wdk-wallet-evm-erc-4337@1.0.0-beta.11
npm ls @tetherto/wdk-wallet-evm-erc-4337 --all
```

Proceed only when every listed copy is beta.11 and the bridge's entry is `deduped`. If a separate wallet copy is listed, keep that application on the standard account flow or isolate the bridge beta.14 and wallet beta.11 pair in a separate package.

```javascript
const bridge = new Usdt0ProtocolEvm(erc4337Account)

const result = await bridge.bridge(
  {
    targetChain: 'polygon',
    recipient: '0x...',
    token: process.env.USDT_SOURCE_TOKEN_ADDRESS,
    amount: 1000000n,
    oftContractAddress: process.env.USDT0_OFT_ADDRESS
  },
  {
    paymasterToken: {
      address: process.env.PAYMASTER_TOKEN_ADDRESS
    },
    bridgeMaxTokenFee: maxHelperFeeInBaseUnits
  }
)
```

Supply `maxHelperFeeInBaseUnits` in the bridged token's base units. The returned hash identifies the single UserOperation containing the approval, helper bridge call, and final allowance revocation. A custom OFT must report the requested source token.

### ERC-4337 fee units

Starting in `1.0.0-beta.10`:

- `bridgeFee` is in source-native base units.
- `fee` is in source-native base units for native gas, paymaster-token base units for token-paid gas, or zero for sponsored gas.
- The protocol numerically adds `fee + bridgeFee` when enforcing `bridgeMaxFee`.

From beta.13, `tokenFee` reports the quoted helper surcharge in source-token base units, before the approval tolerance. Standard accounts report `0n`.

From beta.14, `bridgeMaxTokenFee` applies to the refreshed ERC-4337 helper quote during execution. It rejects a surcharge above the cap before submission. Equality passes. Quotes alone do not apply the cap.

Native-gas and sponsored flows use compatible units. Token-paid gas mixes paymaster-token and source-native units, so the bridge cannot provide a meaningful single-currency `bridgeMaxFee` spending cap for that mode. A separate quote cannot bind a converted cap because `bridge()` requotes during execution. Equality with the cap is rejected.

## Supported routes

**EVM source and destination keys:** `ethereum`, `arbitrum`, `optimism`, `polygon`, `berachain`, `ink`, `plasma`, `conflux`, `corn`, `avalanche`, `celo`, `flare`, `hyperevm`, `mantle`, `megaeth`, `monad`, `morph`, `rootstock`, `sei`, `stable`, `unichain`, `xlayer`

**Additional destination keys:** `solana`, `ton`, `tron`

For Solana, TON, and TRON targets, beta.10 skips a source chain's ordinary `oftContract` during auto-resolution. The bundled source-side candidates are:

- USD₮0 legacy mesh: Ethereum, Arbitrum, Celo.
- XAU₮0 OFT: Ethereum, Arbitrum, Avalanche, Celo, HyperEVM, Ink, Monad, Plasma, Polygon, Stable.

These are candidate source contracts, not a Cartesian route guarantee. A contract must have the selected destination peer configured on-chain. `getSupportedChains()` and `getSupportedTokens()` expose static configuration and do not prove a source-token-destination pair. Verify the exact route with `quoteBridge()`, or supply a verified route-specific `oftContractAddress` and optional `dstEid`.

Route availability also depends on a matching USD₮0 or XAU₮0 deployment. Verify current contract addresses against the USD₮0 deployment documentation.

## Common interface

| Method | Description |
|--------|-------------|
| `bridge({ targetChain, recipient, token, amount, oftContractAddress?, dstEid? }, config?)` | Execute a bridge operation. Requires human confirmation before the write. |
| `quoteBridge({ targetChain, recipient, token, amount, oftContractAddress?, dstEid? }, config?)` | Estimate account and bridge fee fields without submitting. |
| `getSupportedChains()` | Return the configured chain descriptors. |
| `getSupportedTokens(options?)` | Return configured USD₮0 or XAU₮0 token descriptors, optionally filtered by chain or token symbol. |

Beta.10 validates EVM, Solana, TON, and TRON recipients during quote and execution. It rejects zero destinations, the TRON zero/burn address, and TON workchains other than `0`. Keep application validation before the write, verify route contracts and endpoint overrides, and keep approvals bounded to the intended standard-account transfer.

## Bridging from Solana

A separate package, with its own class and options. Do not reuse the EVM steps: there is no `approve()`, no `oftContractAddress` and no `dstEid`.

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-protocol-bridge-usdt0-solana |
| **GitHub** | https://github.com/tetherto/wdk-protocol-bridge-usdt0-solana |
| **Docs** | https://docs.wdk.tether.io/sdk/bridge-modules/bridge-usdt0-solana |

```javascript
import Usdt0ProtocolSolana from '@tetherto/wdk-protocol-bridge-usdt0-solana'
import { WalletAccountSolana } from '@tetherto/wdk-wallet-solana'

const account = new WalletAccountSolana(process.env.SEED_PHRASE, "0'/0'", {
  provider: 'https://api.mainnet-beta.solana.com'
})
const bridge = new Usdt0ProtocolSolana(account, { bridgeMaxFee: 10_000_000n })

const options = {
  targetChain: 'arbitrum', // ethereum, arbitrum, celo, ton, tron. Keys only, no chain IDs
  recipient: '0x...',
  token: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // Native SPL USDt, the only accepted mint
  amount: 1000000n
}

const quote = await bridge.quoteBridge(options)
const { hash, fee, bridgeFee, oftFee, toTokenAmount } = await bridge.bridge(options)
```

- Mainnet only. There is no devnet deployment.
- `fee` and `bridgeFee` are lamports on a standard account. `bridgeMaxFee` caps their sum and allows a total equal to the cap.
- `bridgeFee` differs widely by destination. TRON is far above the other routes, so size the cap per route.
- Bridge beta.2 reports the Legacy Mesh deduction as `oftFee`, and the calculated net as `toTokenAmount = amount - oftFee`. Both fields use source-token base units. Check destination settlement separately.
- On `WalletAccountSolanaGasless`, `fee` is in paymaster token units and includes the LayerZero fee. `bridgeFee` stays in lamports. Do not add them. `transactionMaxFee` caps `fee` and `bridgeMaxFee` caps `bridgeFee`.
- To use `wdk.registerProtocol()`, install `@tetherto/wdk-wallet@1.0.0-beta.22` at the project root. Otherwise `getBridgeProtocol()` throws `No bridge protocol registered`.
