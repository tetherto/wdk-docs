# ZeroDev Smart Routing guide

Status: approved

## Intent

A developer with a WDK EVM wallet can give their user one deposit address. The address accepts USD₮ on another chain and delivers it to the user's WDK wallet. The guide explains the part ZeroDev's quickstart leaves out: how its SDK connects to a WDK account.

## Goals

- Show the full path: create an address, check the minimum deposit, track a deposit, and withdraw stuck tokens.
- Run every example against the live service, or say plainly which ones were not run.

## Non-goals

- The React widget, `@zerodev/smart-routing-address-react-ui`.
- A WDK module, or any use of `registerProtocol()`.
- Custom `actions` on arrival, and a walkthrough of fee sponsorship. The guide links to ZeroDev for both.
- A copy of ZeroDev's chain and token list, which would go stale.

## Constraints

- Use public sources only: the npm packages and docs.zerodev.app.
- Never commit the project ID. Read it from `ZERODEV_PROJECT_ID`.
- Pin `@zerodev/smart-routing-address@1.0.4` and `@tetherto/wdk-wallet-evm@1.0.0-beta.27`, the wallet version these docs already use.
- SDK 1.0.4 lists no testnets, so the guide must warn that deposits use real funds.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. New guide in the Smart Deposit Address section (chosen)** | Has room for tracking and withdrawal. Adds a page to maintain. |
| B. Expand the section in the swap and bridge overview | Smallest change, but puts a tutorial on a comparison page. |
| C. Build a WDK module | Best developer experience, but needs a separate package and a maintainer. |

Pete chose the SDK over the React widget, then chose A.

## Design

### New page: `content/docs/sdk/sda-modules/zerodev-smart-routing.mdx`

One how-to page, with a `service` legal note like the one on the swap and bridge overview. The example routes USD₮ from Polygon to Arbitrum, because withdrawal gas on Polygon is cheap. If the live service has no such route, use another supported source chain.

1. **Before you start:** this is ZeroDev's own SDK, not a WDK module. List the project ID, the packages, and the mainnet-only warning.
2. **Get the user's address:** call `getAddress()` on a `WalletAccountEvm`.
3. **Create the deposit address:** set `owner` and `recipient` to that address, `slippage: 100`, and the v1.0.0 version constant. Explain what each role controls.
4. **Show the minimum:** find the token in `estimatedFees`, then convert `minDeposit` from hex with `BigInt()`. Tell the reader to show the source chain, token and minimum beside the address.
5. **Track the deposit:** call `getSmartRoutingAddressStatus()`. Check `error` first, then `execution`, then `bridge`.
6. **Withdraw stuck tokens:** call `getWithdrawTokensCalls()`. Send each call with a WDK account connected to the source chain, and wait for each transaction. The account needs that chain's native token for gas.
7. **Limits:**
   - Tokens you did not list, and deposits below the minimum, are not routed.
   - A smart account can own the address only if it can send transactions on every source chain. The guide uses a standard EVM account for this reason.
   - ZeroDev operates the routing service. Link to the trust notes on the overview page.

### Changes to existing files

- `sda-modules/index.mdx`: add a short "Routing without a WDK module" section and a card. Keep ZeroDev out of the module table.
- `swidge-modules/index.mdx`: point the last line of the ZeroDev section to the new guide. Keep the rest.
- `src/lib/nav/inventory.mjs` and `disposition.mjs`: add "ZeroDev Smart Routing" after Candide, without the Community label.

## Verification

- Run the create, minimum and status examples with Pete's project ID. This moves no funds.
- Request the withdrawal calls, but do not send them.
- Run `npm run quality`, then view the page in a browser.
- **Needs Pete:** send one small real deposit to confirm delivery. Until then, report delivery and the sent withdrawal as untested.

## Left to the builder

Exact wording, and whether the token lookup is a small helper or inline code.
