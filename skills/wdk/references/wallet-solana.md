# wallet-solana — Solana

## Links

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-wallet-solana |
| **GitHub** | https://github.com/tetherto/wdk-wallet-solana |
| **Docs — Overview** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-solana |
| **Docs — Usage** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-solana/usage |
| **Docs — Configuration** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-solana/configuration |
| **Docs — API Reference** | https://docs.wdk.tether.io/sdk/wallet-modules/wallet-solana/api-reference |

## Package

```bash
npm install @tetherto/wdk-wallet-solana
```

```javascript
import WalletManagerSolana from '@tetherto/wdk-wallet-solana'
```

## Key Details

- Import `SeedSignerSolana` and `PrivateKeySignerSolana` from `@tetherto/wdk-wallet-solana/signers`. Use a derivable signer as the manager’s default, or register a signer and call `getAccount(name)` to use it directly. The caller disposes supplied signers after use.
- **Derivation**: BIP-44 (`m/44'/501'/{index}'/0'`)
- **Key type**: Ed25519
- **Fee unit**: lamports (1 SOL = 1,000,000,000 lamports)
- **Token standards**: SPL Token and supported Token-2022 mints via `transfer()`. Quotes break down network fees, recipient account rent, and any token transfer fee.
- In beta.16, standard SPL `transfer(options, { memo })` and `quoteTransfer(options, { memo })` accept an optional memo string. Use the same memo when quoting and sending. This does not add a native-SOL memo option or memo support to the separate gasless wrapper.
- Beta.16 accepts constructed RPC clients as well as URL strings and mixed provider arrays. Manager accounts and read-only conversions share the initialized provider.
- **Rent-exempt minimum**: ~890,880 lamports for new accounts
- **USD₮ mint**: `Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB`
- `signTransaction()` returns a `FullySignedTransaction` from `@solana/transactions`; WDK does not re-export that type.
- `quoteSendTransaction()` and `sendTransaction()` accept that signed value. Send broadcasts the exact wire bytes and rechecks `transactionMaxFee`.
- ⚠️ Signing seals the recent blockhash or durable nonce. WDK does not refresh or re-sign a supplied signed transaction; submit it before its lifetime becomes invalid.
- The package root re-exports `AssertionError`, `DisposalError`, `InvalidSignerError`, `MaximumFeeExceededError`, `NoSuchElementError`, `ProviderRequiredError`, `TimeoutError`, `ValueError`, and `WdkError`. Branch on those classes for wallet preconditions and keep a fallback for provider-native Solana RPC or program errors.
- A base64 serialized transaction whose required signatures remain incomplete after this account signs throws a Solana error with code `SOLANA_ERROR__TRANSACTION__SIGNATURES_MISSING`; that Solana error class is not re-exported by WDK.

## Configuration

### Solana Gasless

`@tetherto/wdk-wallet-solana-gasless@1.0.0-beta.10` accepts RPC URLs, existing `SolanaRpc` clients, or mixed provider lists. Its `paymasterUrl` accepts a URL, `KoraClientOptions`, an existing `KoraClient`, or a mixed list. The manager shares these initialized clients with its derived accounts and their read-only conversions; existing clients retain their settings. An empty paymaster list can fail during manager construction. See https://docs.wdk.tether.io/sdk/wallet-modules/wallet-solana-gasless/configuration.

Use a Solana signer with the capabilities required for the operation. Gasless token transfers use the classic SPL Token program. The gasless wrapper does not forward the SPL memo option. `paymentBufferBps` can pad unsigned Kora payments within the applicable fee cap. Signed transactions retain the embedded payment and must use the same payment token when quoted or submitted.

### Standard Solana

```javascript
const wallet = new WalletManagerSolana(seedPhrase, {
  provider: 'https://api.mainnet-beta.solana.com',
  transferMaxFee: 10000000n,   // Optional max SPL transfer fee in lamports
  transactionMaxFee: 10000000n // Optional max send/sign fee in lamports
})
```

> **Derivation path change in v1.0.0-beta.4+**: Previous default was `m/44'/501'/0'/0/{index}`, updated to match ecosystem conventions. Use `getAccountByPath` for legacy wallet recovery.

## Chain-Specific Behavior

- Solana accounts require a minimum balance (rent-exempt) to stay alive.
- SPL token transfers may require creating an Associated Token Account (ATA) for the recipient if one doesn't exist.
- Transaction fees are typically very low (~5,000 lamports) but priority fees can increase during congestion.
