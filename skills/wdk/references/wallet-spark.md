# wallet-spark — Spark (Bitcoin L2 + Lightning)

## Links

| Resource | URL |
|----------|-----|
| **npm** | https://www.npmjs.com/package/@tetherto/wdk-wallet-spark |
| **GitHub** | https://github.com/tetherto/wdk-wallet-spark |
| **Docs — Overview** | https://docs.wallet.tether.io/sdk/wallet-modules/wallet-spark |
| **Docs — Usage** | https://docs.wallet.tether.io/sdk/wallet-modules/wallet-spark/usage |
| **Docs — Configuration** | https://docs.wallet.tether.io/sdk/wallet-modules/wallet-spark/configuration |
| **Docs — API Reference** | https://docs.wallet.tether.io/sdk/wallet-modules/wallet-spark/api-reference |

## Package

```bash
npm install @tetherto/wdk-wallet-spark
```

```javascript
import WalletManagerSpark from '@tetherto/wdk-wallet-spark'
```

Requires peer dependency: `@buildonspark/spark-sdk`

## Key Details

- **Derivation**: BIP-44 (`m/44'/998'/{net}'/0/{index}`)
- **Balance unit**: satoshis (1 BTC = 100,000,000 sats)
- **Zero fees** for Spark-to-Spark transactions
- **Lightning Network** integration for invoices and payments
- **Derivation errors**: In beta.26, HD-key derivation errors retain the `hdkey` field identifier without seed bytes; other validation-error context can still be sensitive.
- **Send recovery (beta.27)**: With `syncAndRetry: true` (default: `false`), sends submit once and reconcile history after a failure. A multi-recipient transfer must contain the requested recipient and amount in the same entry. Identical concurrent sends from one wallet cannot be distinguished by that history match; serialize them and reconcile before retrying at the application layer.
- **Lightning failures (beta.27)**: With `syncAndRetry: true` (default: `false`), only stale-leaf errors trigger an internal payment retry, reusing the transfer ID. The exported `LightningPaymentError.transferId` supports reconciliation on this path; do not blindly send a second payment after an uncertain result.
- **Read client (beta.28)**: A manager shares one `SparkReadonlyClient` across its derived accounts and read-only conversions; every owned account retains its own signing wallet. Optional `client` reuses an existing read client as-is, including its network and logging settings. Import the runtime class from `@buildonspark/spark-sdk@0.15.0`; WDK exports its type only.

### Key Tree

| Purpose | Path Suffix |
|---------|-------------|
| Identity | `/0'` |
| Signing | `/0'/0'` |
| Deposit | `/0'/1'` |
| Static Deposit | `/0'/2'` |
| HTLC Preimage | `/0'/3'` |

## Configuration

```javascript
const wallet = new WalletManagerSpark(seedPhrase, {
  network: 'MAINNET'  // or 'REGTEST' or 'SIGNET'
})
```

## Chain-Specific Methods

### Deposits (L1 → Spark)
- `getSingleUseDepositAddress()` — Generate a Bitcoin L1 address for depositing into Spark
- `claimDeposit(txId)` — Claim a single-use deposit after at least three Bitcoin confirmations
- `getStaticDepositAddress()` — Reusable deposit address
- `getClaimStaticDepositQuote({txId, outputIndex, depositAmountSats})` quotes credit and subtracts it from the Bitcoin output value you supply. Verify the exact output and amount.
- `claimStaticDeposit(txId, {maxFeeSats})` fetches a fresh quote and enforces the approved per-claim fee ceiling. Wait for at least three Bitcoin confirmations before claiming. It returns `{transferId}`. The claim is irreversible and selects the first matching output. Use a transaction with one output paying the account’s static addresses.
- `refundStaticDeposit(options)` returns the signed Bitcoin transaction hex. Review the destination and fee before broadcasting.

### Withdrawals (Spark → L1)
- `withdraw({to, value})` — Withdraw to a Bitcoin L1 address

### Lightning Network
- `createLightningInvoice({value, memo})` — Create a Lightning invoice (receive)
- `payLightningInvoice({invoice, maxFeeSats})` — Pay a Lightning invoice (send)

### Spark Invoices
- `createSparkSatsInvoice({value})` — Invoice for sats on Spark
- `createSparkTokensInvoice({tokenId, amount})` — Invoice for tokens on Spark
- `paySparkInvoice({invoice})` — Pay a Spark invoice

### Token Operations
- `transfer({token, recipient, amount})` — Transfer tokens on Spark
- `getTokenBalance(tokenPublicKey)` — Query token balance

All write methods listed above require explicit human confirmation.
