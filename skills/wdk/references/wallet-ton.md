# wallet-ton & wallet-ton-gasless — TON

## Links — wallet-ton

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-wallet-ton |
| **GitHub** | https://github.com/tetherto/wdk-wallet-ton |
| **Docs — Overview** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton |
| **Docs — Usage** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton/usage |
| **Docs — Configuration** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton/configuration |
| **Docs — API Reference** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton/api-reference |

## Links — wallet-ton-gasless

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-wallet-ton-gasless |
| **GitHub** | https://github.com/tetherto/wdk-wallet-ton-gasless |
| **Docs — Overview** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton-gasless |
| **Docs — Usage** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton-gasless/usage |
| **Docs — Configuration** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton-gasless/configuration |
| **Docs — API Reference** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-ton-gasless/api-reference |

## Packages

```bash
npm install @tetherto/wdk-wallet-ton
npm install @tetherto/wdk-wallet-ton-gasless@1.0.0-beta.19  # for gasless variant
```

```javascript
import WalletManagerTon from '@tetherto/wdk-wallet-ton'
import WalletManagerTonGasless from '@tetherto/wdk-wallet-ton-gasless'
```

## Key Details — wallet-ton

- **Derivation**: BIP-44 (`m/44'/607'/{index}'` in v1.0.0-beta.6+)
- **Key type**: Ed25519
- **Wallet contract**: V5R1
- **Fee unit**: nanotons (1 TON = 1,000,000,000 nanotons)
- **Token standard**: Jettons via `transfer()`
- **USD₮ Jetton master**: `EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs`
- `sendTransaction` accepts a `body` field for arbitrary contract calls — treat with caution.
- `signTransaction()` returns a signed transfer-body `Cell` from `@ton/core`, not a complete external-message BOC.
- `quoteSendTransaction()` and `sendTransaction()` accept that `Cell`; send passes the exact body to the matching `WalletContractV5R1.send()` call and rechecks `transactionMaxFee`.
- ⚠️ The signed body contains the current wallet sequence number. Submit it through the same account before the sequence number changes; WDK does not rebuild or re-sign it.
- The returned send hash is the signed transfer-body hash, not a network transaction hash.
- In standard TON beta.15, `sign()` and `verify()` use domain-separated TON safe-sign hashing. Raw-byte signatures from older versions do not pass the new verifier; align external signers and verifiers before upgrading.
- Standard TON beta.15 uses `globalThis.crypto.getRandomValues()` for Jetton query IDs. Ensure that runtime API is available. Manager-derived accounts and read-only conversions share the TON client.

> **Derivation path change in v1.0.0-beta.6+**: Previous default was `m/44'/607'/0'/0/{index}`, updated to match ecosystem conventions. Existing wallets created with old path will generate different addresses. Use `getAccountByPath` for legacy wallet recovery.

## Configuration — wallet-ton

```javascript
const wallet = new WalletManagerTon(seedPhrase, {
  tonClient: {
    url: 'https://toncenter.com/api/v2/jsonRPC',
    secretKey: 'your-api-key'            // Optional but recommended for production
  },
  transferMaxFee: 1000000000n            // Optional: max fee in nanotons
})
```

## Key Details — wallet-ton-gasless

- Same default derivation and key type as wallet-ton in gasless v1.0.0-beta.5+
- **Gasless Jetton transfers**: fees are paid in a supported paymaster Jetton instead of native TON
- Requires a `tonApiClient` base URL and `paymasterToken.address` configuration
- **Jetton transfers only**: `sendTransaction()`, `quoteSendTransaction()`, and `signTransaction()` are unsupported — use `transfer()` and `quoteTransfer()`
- Transfer fees are returned in paymaster Jetton base units. The account pays them from its configured paymaster Jetton balance; if that Jetton is also being transferred, the same balance must cover both the transfer amount and the final fee.
- Gasless beta.13 depends on standard TON beta.15 and inherits its domain-separated message signing. Older raw-byte signatures fail the new verifier; align external signers and verifiers before upgrading.
- Gasless beta.13 requires `globalThis.crypto.getRandomValues()` for owned and read-only Jetton transfer quotes as well as execution. Random 64-bit query IDs are not application idempotency keys.
- The gasless manager shares TON RPC and TON API clients across derived accounts and their read-only conversions. Gasless beta.18 builds a separate client for a `tonApiClient` failover list, using the supplied clients' HTTP transports without modifying the clients themselves.

## Configuration — wallet-ton-gasless

```javascript
const wallet = new WalletManagerTonGasless(seedPhrase, {
  tonClient: {
    url: 'https://toncenter.com/api/v2/jsonRPC',
    secretKey: 'your-api-key'
  },
  tonApiClient: {
    url: 'https://tonapi.io',
    secretKey: 'your-ton-api-key'
  },
  paymasterToken: {
    address: 'EQ...'                     // Paymaster token contract address
  },
  transferMaxFee: 1000000000n
})
```
