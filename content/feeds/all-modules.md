## All Modules
URL: https://wdk.tether.io/developers/blocks
Description: Complete list of available WDK wallet, backup, pricing, swidge, smart deposit address, swap, bridge, lending, and fiat interfaces and modules.

A comprehensive list of all available WDK modules. Each module is designed to be modular and can be used independently or combined with others.

## Core Module

The orchestrator that manages all WDK modules.

| Module | Description | Documentation |
|--------|-------------|---------------|
| [`@tetherto/wdk`](https://github.com/tetherto/wdk) | Central orchestrator for all WDK modules | [Docs](/sdk/core-module/) |
| [`@tetherto/wdk-policies`](https://github.com/tetherto/wdk-policies) | Opt-in, in-process transaction rules for accounts obtained through Core | [Docs](/sdk/core-module/guides/transaction-policies/) |

## Backup and Recovery Tools

Tools for storing and recovering caller-protected wallet material.

| Package | Storage | Description | Documentation |
|--------|---------|-------------|---------------|
| [`@tetherto/wdk-backup-cloud`](https://github.com/tetherto/wdk-backup-cloud) | Google Drive `appDataFolder` or CloudKit private database | Stores an application-encrypted wallet master key through caller-supplied cloud credentials; it does not perform encryption or OAuth | [Docs](/tools/backup-cloud/) |

## Wallet Modules

Wallet modules provide blockchain-specific wallet functionality for managing addresses, balances, and transactions.

| Module | Blockchain | Description | Documentation |
|--------|------------|-------------|---------------|
| [`@tetherto/wdk-wallet-btc`](https://github.com/tetherto/wdk-wallet-btc) | Bitcoin | Bitcoin SegWit wallet with BIP-39/BIP-44 support | [Docs](/sdk/wallet-modules/wallet-btc/) |
| [`@tetherto/wdk-wallet-evm`](https://github.com/tetherto/wdk-wallet-evm) | EVM | Ethereum and EVM-compatible chains wallet | [Docs](/sdk/wallet-modules/wallet-evm/) |
| [`@hinkal/wdk-wallet-evm-hinkal`](https://www.npmjs.com/package/@hinkal/wdk-wallet-evm-hinkal) | EVM | Community module for seed-derived Hinkal private sends and shielded-fund recovery; Node bundling required | [Docs](/sdk/wallet-modules/wallet-evm-hinkal/) |
| [`@bermuda/wdk-wallet-evm-bermuda`](https://github.com/BermudaBay/wdk-wallet-evm-bermuda) | Plasma testnet | Community beta for Bermuda shielded deposits, pool transfers, and withdrawals; GitHub installation | [Docs](/sdk/wallet-modules/wallet-evm-bermuda/) |
| [`@tetherto/wdk-wallet-evm-erc-4337`](https://github.com/tetherto/wdk-wallet-evm-erc-4337) | EVM | ERC-4337 Account Abstraction for EVM chains | [Docs](/sdk/wallet-modules/wallet-evm-erc-4337/) |
| [`@tetherto/wdk-wallet-evm-7702-gasless`](https://github.com/tetherto/wdk-wallet-evm-7702-gasless) | EVM | EIP-7702 gasless account abstraction for EVM chains | [Docs](/sdk/wallet-modules/wallet-evm-7702-gasless/) |
| [`@tetherto/wdk-wallet-multisig-safe`](https://github.com/tetherto/wdk-wallet-multisig-safe) | EVM | Safe multisig proposals, owner approvals, and ERC-4337 execution | [Docs](/sdk/wallet-modules/wallet-multisig-safe/) |
| [`@tetherto/wdk-wallet-ton`](https://github.com/tetherto/wdk-wallet-ton) | TON | TON blockchain wallet | [Docs](/sdk/wallet-modules/wallet-ton/) |
| [`@tetherto/wdk-wallet-ton-gasless`](https://github.com/tetherto/wdk-wallet-ton-gasless) | TON | Gasless Jetton transfers on TON | [Docs](/sdk/wallet-modules/wallet-ton-gasless/) |
| [`@tetherto/wdk-wallet-tron`](https://github.com/tetherto/wdk-wallet-tron) | TRON | TRON blockchain wallet | [Docs](/sdk/wallet-modules/wallet-tron/) |
| [`@tetherto/wdk-wallet-tron-gasfree`](https://github.com/tetherto/wdk-wallet-tron-gasfree) | TRON | Gas-free transactions on TRON | [Docs](/sdk/wallet-modules/wallet-tron-gasfree/) |
| [`@tetherto/wdk-wallet-solana`](https://github.com/tetherto/wdk-wallet-solana) | Solana | Solana blockchain wallet | [Docs](/sdk/wallet-modules/wallet-solana/) |
| [`@tetherto/wdk-wallet-solana-gasless`](https://github.com/tetherto/wdk-wallet-solana-gasless) | Solana | Gasless Solana transactions through a Kora-compatible paymaster | [Docs](/sdk/wallet-modules/wallet-solana-gasless/) |
| [`@tetherto/wdk-wallet-multisig-squads`](https://github.com/tetherto/wdk-wallet-multisig-squads) | Solana | Squads multisig vaults with proposal, approval, and execution flows | [Docs](/sdk/wallet-modules/wallet-multisig-squads/) |
| [`@tetherto/wdk-wallet-aptos`](https://github.com/tetherto/wdk-wallet-aptos) | Aptos | Aptos blockchain wallet with native APT and fungible asset support | [Docs](/sdk/wallet-modules/wallet-aptos/) |
| [`@tetherto/wdk-wallet-spark`](https://github.com/tetherto/wdk-wallet-spark) | Spark | Spark/Lightning Bitcoin L2 wallet | [Docs](/sdk/wallet-modules/wallet-spark/) |

## Swidge Modules

Swidge providers can quote and execute asset routes. A route can be swap-only, bridge-only, or a combined swap and bridge route.

<Callout type="warn">
Rows marked Community are developed and maintained independently by third-party contributors.

Tether and the WDK Team do not endorse or assume responsibility for their code, security, or maintenance. Use your own judgment and proceed at your own risk.
</Callout>

| Module | Provider | Ownership | Description | Documentation |
|--------|----------|-----------|-------------|---------------|
| [`wdk-protocol-swidge-orchestra`](https://www.npmjs.com/package/wdk-protocol-swidge-orchestra) | Flashnet Orchestra | Community | Swidge provider for BTC and stablecoin routes returned by Orchestra. Treat the live [Orchestra route matrix](https://orchestration.flashnet.xyz/v1/orchestration/routes) as provider-level data and filter through package discovery before exposing routes. | [Docs](/sdk/swidge-modules/swidge-orchestra/) |
| [`@rhino.fi/wdk-protocol-swidge-rhinofi`](https://www.npmjs.com/package/@rhino.fi/wdk-protocol-swidge-rhinofi) | Rhino.fi | Community | Swidge routes for Rhino.fi cross-chain swap and bridge operations | [Docs](/sdk/swidge-modules/swidge-rhinofi/) |
| [`@symbiosis-finance/wdk-protocol-swidge-symbiosis`](https://www.npmjs.com/package/@symbiosis-finance/wdk-protocol-swidge-symbiosis) | Symbiosis | Community | Runtime-discovered exact-input quotes with EVM, Bitcoin, and capability-gated TON, Tron, and Solana source execution through the Symbiosis API | [Docs](/sdk/swidge-modules/swidge-symbiosis/) |
| [`@lifi/wdk-protocol-swidge-lifi`](https://www.npmjs.com/package/@lifi/wdk-protocol-swidge-lifi) | LI.FI | Community | Swidge routes for LI.FI swap, bridge, and combined swap-plus-bridge operations | [Docs](/sdk/swidge-modules/swidge-lifi/) |
| [`@0x/wdk-protocol-swidge-0x`](https://www.npmjs.com/package/@0x/wdk-protocol-swidge-0x) | 0x | Community | Same-chain EVM token swaps through the 0x Swap API v2 | [Docs](/sdk/swidge-modules/swidge-0x/) |
| [`@moonpay/wdk-protocol-swidge-moonpay-trade`](https://www.npmjs.com/package/@moonpay/wdk-protocol-swidge-moonpay-trade) | MoonPay Trade | Community | Provider route discovery, indicative quotes, and source-deposit execution through writable WDK accounts | [Docs](/sdk/swidge-modules/swidge-moonpay-trade/) |
| [`@butternetwork/wdk-protocol-swidge-butter`](https://www.npmjs.com/package/@butternetwork/wdk-protocol-swidge-butter) | Butter Network | Community | Exact-input quotes and capability-dependent execution through Butter | [Docs](/sdk/swidge-modules/swidge-butter/) |
| [`@gobob/wdk-protocol-swidge-gateway`](https://www.npmjs.com/package/@gobob/wdk-protocol-swidge-gateway) | BOB Gateway | Community | Exact-input quotes, Bitcoin/EVM/TRON source execution and order tracking through BOB Gateway | [Docs](/sdk/swidge-modules/swidge-bob/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-evm`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-evm) | Layerswap (EVM source) | Community | EVM source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-solana`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-solana) | Layerswap (Solana source) | Community | Solana source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-bitcoin`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-bitcoin) | Layerswap (Bitcoin source) | Community | Bitcoin source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-ton`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-ton) | Layerswap (TON source) | Community | TON source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@propellerheads/wdk-protocol-swidge-fynd`](https://github.com/propeller-heads/fynd-tether-wdk/tree/73dd8326ee4b8354d31fe12859b55a9056ebe4f1) | Fynd | Community | Same-chain, exact-input EVM swaps with Fynd (unpublished alpha) | [Draft docs](/sdk/swidge-modules/swidge-fynd/) |

## Smart Deposit Address Modules

SDA modules discover provider deposit routes, issue deposit addresses, and expose provider-specific tracking operations. Check each provider's custody model and limitations.

<Callout type="warn">
Rows marked Community are developed and maintained independently by third-party contributors.

Tether and the WDK Team do not endorse or assume responsibility for their code, security, or maintenance. Use your own judgment and proceed at your own risk.
</Callout>

| Module | Provider | Ownership | Description | Documentation |
|--------|----------|-----------|-------------|---------------|
| [`@rhino.fi/wdk-protocol-sda-rhinofi`](https://www.npmjs.com/package/@rhino.fi/wdk-protocol-sda-rhinofi) | Rhino.fi | Community | Provider-issued deposit addresses with trusted-operator routing and deposit-history access | [Docs](/sdk/sda-modules/sda-rhinofi/) |
| [`@candidelabs/wdk-protocol-sda-candide`](https://www.npmjs.com/package/@candidelabs/wdk-protocol-sda-candide/v/1.0.0-beta.1) | Candide | Community | Deterministic EVM forwarding addresses with expiring monitoring and recovery permissions | [Docs](/sdk/sda-modules/sda-candide/) |

## Pricing Modules

Pricing modules provide a shared provider wrapper and `PricingClient` implementations for market data sources.

| Module | Provider | Description | Documentation |
|--------|----------|-------------|---------------|
| [`@tetherto/wdk-pricing-provider`](https://github.com/tetherto/wdk-pricing-provider) | Caller-selected clients | Shared market-data interface with caching, batching, and optional failover | [Docs](/tools/price-rates/api-reference#class-pricingprovider) |
| [`@tetherto/wdk-pricing-coingecko-http`](https://github.com/tetherto/wdk-pricing-coingecko-http) | CoinGecko | CoinGecko HTTP pricing client for current prices, price data, and historical series | [Docs](/sdk/pricing-modules/pricing-coingecko-http/) |
| [`@tetherto/wdk-pricing-bitfinex-http`](https://github.com/tetherto/wdk-pricing-bitfinex-http) | Bitfinex | Bitfinex HTTP pricing client for current prices, batched price data, and historical series | [Docs](/tools/price-rates/) |

## Swap Modules

DEX swap functionality for token exchanges.

| Module | Blockchain | Description | Documentation |
|--------|------------|-------------|---------------|
| [`@tetherto/wdk-protocol-swap-velora-evm`](https://github.com/tetherto/wdk-protocol-swap-velora-evm) | EVM | DEX aggregator swap on EVM chains | [Docs](/sdk/swap-modules/swap-velora-evm/) |

## Bridge Modules

Cross-chain bridge functionality for token transfers between blockchains.

| Module | Route | Description | Documentation |
|--------|-------|-------------|---------------|
| [`@tetherto/wdk-protocol-bridge-usdt0-evm`](https://github.com/tetherto/wdk-protocol-bridge-usdt0-evm) | EVM → EVM + Non-EVM | USD₮0 bridging from EVM source chains to EVM and non-EVM destinations | [Docs](/sdk/bridge-modules/bridge-usdt0-evm/) |
| [`@tetherto/wdk-protocol-bridge-usdt0-solana`](https://github.com/tetherto/wdk-protocol-bridge-usdt0-solana) | Solana → EVM + Non-EVM | Native USD₮ bridging from Solana to Ethereum, Arbitrum, Celo, TON, and TRON | [Docs](/sdk/bridge-modules/bridge-usdt0-solana/) |

## Lending Modules

DeFi lending and borrowing functionality.

<Callout type="warn">
Rows marked Community are developed and maintained independently by third-party contributors.

Tether and the WDK Team do not endorse or assume responsibility for their code, security, or maintenance. Use your own judgment and proceed at your own risk.
</Callout>

| Module | Blockchain | Ownership | Description | Documentation |
|--------|------------|-----------|-------------|---------------|
| [`@tetherto/wdk-protocol-lending-aave-evm`](https://github.com/tetherto/wdk-protocol-lending-aave-evm) | EVM | Tether | Aave protocol integration for EVM | [Docs](/sdk/lending-modules/lending-aave-evm/) |
| [`@morpho-org/wdk-protocol-lending-morpho-evm`](https://www.npmjs.com/package/@morpho-org/wdk-protocol-lending-morpho-evm) | EVM | Community | Morpho Vault V2 and Morpho Blue lending integration for EVM | [Docs](/sdk/lending-modules/lending-morpho-evm/) |

## Fiat Modules

On-ramp and off-ramp functionality for fiat currency integration.

| Module | Provider | Description | Documentation |
|--------|----------|-------------|---------------|
| [`@tetherto/wdk-protocol-fiat-moonpay`](https://github.com/tetherto/wdk-protocol-fiat-moonpay) | MoonPay | MoonPay integration for fiat on-ramp | [Docs](/sdk/fiat-modules/fiat-moonpay/) |
| [`@transak/wdk-protocol-fiat-transak`](https://github.com/Transak/wdk-protocol-fiat-transak) | Transak | Transak integration for fiat on-ramp and off-ramp | [Docs](/sdk/fiat-modules/fiat-transak/) |
| [`@onramper/wdk-protocol-fiat-onramper`](https://www.npmjs.com/package/@onramper/wdk-protocol-fiat-onramper) | Onramper | Quotes, hosted on-ramp and off-ramp widgets, and transaction-status lookup | [Docs](/sdk/fiat-modules/fiat-onramper/) |

## Community Modules

Modules built and maintained by the WDK community.

<Callout type="warn">
Community modules are developed and maintained independently by third-party contributors.

Tether and the WDK Team do not endorse or assume responsibility for their code, security, or maintenance. Use your own judgment and proceed at your own risk.
</Callout>

| Module | Category | Description | Documentation |
|--------|----------|-------------|---------------|
| [`@bermuda/wdk-wallet-evm-bermuda`](https://github.com/BermudaBay/wdk-wallet-evm-bermuda) | Wallet | Bermuda shielded-account beta on Plasma testnet; GitHub installation | [Docs](/sdk/wallet-modules/wallet-evm-bermuda/) |
| [`@utexo/wdk-wallet-rgb`](https://github.com/UTEXO-Protocol/wdk-wallet-rgb) | Wallet | RGB protocol wallet integration | [Docs](/sdk/community-modules/wdk-wallet-rgb/) |
| [`@utexo/wdk-rgb-lightning`](https://www.npmjs.com/package/@utexo/wdk-rgb-lightning) | Wallet | RGB Lightning node and wallet integration | [Docs](/sdk/community-modules/wdk-rgb-lightning/) |
| [`@arkade-os/wdk`](https://www.npmjs.com/package/@arkade-os/wdk) | Wallet | Bitcoin wallet module built on the Arkade SDK | [README](https://github.com/arkade-os/arkade-wdk#readme) |
| [`@base58-io/wdk-wallet-cosmos`](https://github.com/base58-io/wdk-wallet-cosmos) | Wallet | Cosmos-compatible wallet integration | [Docs](/sdk/community-modules/wdk-wallet-cosmos/) |
| [`@morpho-org/wdk-protocol-lending-morpho-evm`](https://www.npmjs.com/package/@morpho-org/wdk-protocol-lending-morpho-evm) | Lending | Morpho Vault V2 and Morpho Blue lending integration | [Docs](/sdk/lending-modules/lending-morpho-evm/) |
| [`wdk-protocol-swidge-orchestra`](https://github.com/flashnetxyz/wdk-protocol-swidge-orchestra) | Swidge | Flashnet Orchestra BTC and stablecoin route integration | [Docs](/sdk/swidge-modules/swidge-orchestra/) |
| [`@rhino.fi/wdk-protocol-swidge-rhinofi`](https://www.npmjs.com/package/@rhino.fi/wdk-protocol-swidge-rhinofi) | Swidge | Rhino.fi cross-chain route integration | [Docs](/sdk/swidge-modules/swidge-rhinofi/) |
| [`@rhino.fi/wdk-protocol-sda-rhinofi`](https://www.npmjs.com/package/@rhino.fi/wdk-protocol-sda-rhinofi) | SDA | Provider-issued deposit addresses with trusted-operator routing and deposit-history access | [Docs](/sdk/sda-modules/sda-rhinofi/) |
| [`@candidelabs/wdk-protocol-sda-candide`](https://www.npmjs.com/package/@candidelabs/wdk-protocol-sda-candide/v/1.0.0-beta.1) | SDA | Deterministic EVM forwarding addresses | [Docs](/sdk/sda-modules/sda-candide/) |
| [`@symbiosis-finance/wdk-protocol-swidge-symbiosis`](https://www.npmjs.com/package/@symbiosis-finance/wdk-protocol-swidge-symbiosis) | Swidge | Same-chain and cross-chain exact-input routes through Symbiosis | [Docs](/sdk/swidge-modules/swidge-symbiosis/) |
| [`@lifi/wdk-protocol-swidge-lifi`](https://www.npmjs.com/package/@lifi/wdk-protocol-swidge-lifi) | Swidge | LI.FI swap and bridge route integration | [Docs](/sdk/swidge-modules/swidge-lifi/) |
| [`@0x/wdk-protocol-swidge-0x`](https://www.npmjs.com/package/@0x/wdk-protocol-swidge-0x) | Swidge | 0x same-chain EVM route integration | [Docs](/sdk/swidge-modules/swidge-0x/) |
| [`@moonpay/wdk-protocol-swidge-moonpay-trade`](https://www.npmjs.com/package/@moonpay/wdk-protocol-swidge-moonpay-trade) | Swidge | Provider route discovery, indicative quotes, and source-deposit execution | [Docs](/sdk/swidge-modules/swidge-moonpay-trade/) |
| [`@butternetwork/wdk-protocol-swidge-butter`](https://www.npmjs.com/package/@butternetwork/wdk-protocol-swidge-butter) | Swidge | Exact-input quotes and capability-dependent execution through Butter | [Docs](/sdk/swidge-modules/swidge-butter/) |
| [`@swapdk/wdk-protocol-swidge-swapdk`](https://www.npmjs.com/package/@swapdk/wdk-protocol-swidge-swapdk) | Swidge | Routes through SwapDK | [README](https://github.com/Swap-DK/wdk-protocol-bridges-swapdk#readme) |
| [`@gobob/wdk-protocol-swidge-gateway`](https://www.npmjs.com/package/@gobob/wdk-protocol-swidge-gateway) | Swidge | Exact-input quotes, Bitcoin/EVM/TRON source execution and order tracking through BOB Gateway | [Docs](/sdk/swidge-modules/swidge-bob/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-evm`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-evm) | Swidge | EVM source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-solana`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-solana) | Swidge | Solana source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-bitcoin`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-bitcoin) | Swidge | Bitcoin source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@layerswap/wdk-protocol-swidge-layerswap-ton`](https://www.npmjs.com/package/@layerswap/wdk-protocol-swidge-layerswap-ton) | Swidge | TON source deposits and provider-managed settlement | [Docs](/sdk/swidge-modules/swidge-layerswap/) |
| [`@propellerheads/wdk-protocol-swidge-fynd`](https://github.com/propeller-heads/fynd-tether-wdk/tree/73dd8326ee4b8354d31fe12859b55a9056ebe4f1) | Swidge | Same-chain, exact-input EVM swaps with Fynd (unpublished alpha) | [Draft docs](/sdk/swidge-modules/swidge-fynd/) |
| [`@transak/wdk-protocol-fiat-transak`](https://github.com/Transak/wdk-protocol-fiat-transak) | Fiat | Transak integration for fiat on-ramp and off-ramp | [Docs](/sdk/fiat-modules/fiat-transak/) |
| [`@onramper/wdk-protocol-fiat-onramper`](https://www.npmjs.com/package/@onramper/wdk-protocol-fiat-onramper) | Fiat | Quotes, hosted on-ramp and off-ramp widgets, and transaction-status lookup | [Docs](/sdk/fiat-modules/fiat-onramper/) |
