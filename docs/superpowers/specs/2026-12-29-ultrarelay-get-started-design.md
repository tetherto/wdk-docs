# UltraRelay on the ERC-4337 Get Started page

Status: approved

## Intent

A developer who picks UltraRelay leaves the page with a wallet whose gas the app pays, not the user.

## Goals

- Add "ZeroDev UltraRelay" as a third choice in the "Bundler and paymaster" dropdown.
- Keep the Candide and Pimlico paths unchanged for their readers.

## Non-goals

- USD₮ gas payment through ZeroDev.
- UltraRelay on the EIP-7702 page, or in the configuration reference.
- Self-hosting UltraRelay.

## Constraints

- Use public sources only: `zerodevapp/ultra-relay`, `tetherto/wdk-wallet-evm-erc-4337`, npm packages and docs.zerodev.app.
- Keep the page's pinned package version, `1.0.0-beta.26`.
- A reader must not be able to charge their user by mistake.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. Third dropdown option (chosen)** | Easiest to find. Shared Ethereum and USD₮ text must become provider-specific. |
| B. Separate section on the page | Smallest edit, but readers may set up USD₮ payment before they find it. |
| C. New guide | Most room, but UltraRelay is not on the requested page. |

Pete chose A because the page should show an app that covers gas for its users.

## Design

### Page: `wallet-evm-erc-4337/guides/get-started.mdx`

1. **Intro:** describe both models. Candide and Pimlico take gas fees in USD₮. UltraRelay lets the app cover gas.
2. **Step 2, shared text:** keep Safe modules `0.3.0` and EntryPoint v0.7. Move the Ethereum and USD₮ checks into the Candide and Pimlico content.
3. **Step 2, UltraRelay content:**
   - Create a ZeroDev project, enable Arbitrum One, and set a gas policy. ZeroDev sponsors nothing without a policy.
   - Set `ZERODEV_PROJECT_ID`.
   - Explain that one URL serves both roles, so there is no `paymasterUrl` or `paymasterAddress`.
   - Link to ZeroDev's supported networks.
4. **Step 3, UltraRelay content:** a complete wallet example:
   - `chainId: 42161` and an Arbitrum One RPC
   - bundler URL ending in `?provider=ULTRA_RELAY`
   - `useNativeCoins: true`, explained as "do not call a paymaster"
   - `transactionMaxFee: 0n` and `transferMaxFee: 0n`
5. **Step 3, shared text:** move the USD₮ funding, paymaster allowance and testnet notes into the Candide and Pimlico content. Keep the chain validation note shared.
6. **After step 4, UltraRelay content only:** a short send example with `maxFeePerGas: 0n` and `maxPriorityFeePerGas: 0n`. State that:
   - every send and transfer needs both fields
   - without them, the zero caps make the module throw `MaximumFeeExceededError` before it submits
   - in a batch, the module reads the fields from the first transaction only
   - the account still needs any tokens or ETH that the transaction itself moves

### Component: `src/components/provider-selector.tsx`

The EIP-7702 page uses the same dropdown. A global third option would show that page's readers empty content.

- Add the provider value `ultrarelay`.
- Add an optional `providers` prop to `ProviderSelector`. It defaults to Candide and Pimlico.
- Only the ERC-4337 page passes all three values.
- Change the helper text on the ERC-4337 page, because the chain RPC no longer stays the same for every choice.

### Test: `scripts/test/provider-markdown.test.mjs`

Check that the ERC-4337 page's Markdown export includes the UltraRelay label and code.

## Verification

- Run `npm run quality`, which includes the tests, link checks and build.
- View both pages in a browser and switch between all options.
- **Live run, still open:** send one transaction on Arbitrum One with a ZeroDev project ID and an active gas policy. The design rests on reading code, so do not publish before this passes.

## Left to the builder

Exact wording, and whether the page's `sendTransaction` example sends an empty call or a contract call.
