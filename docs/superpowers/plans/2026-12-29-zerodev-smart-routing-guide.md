# ZeroDev Smart Routing Guide Implementation Plan

**Goal:** Publish one how-to page that connects ZeroDev's Smart Routing SDK to a WDK EVM wallet.

**Architecture:** One MDX page, a navigation entry, and links from two overview pages. The page's code is run from a scratch project before it goes into the page.

**Tech Stack:** Fumadocs MDX, `@zerodev/smart-routing-address@1.0.4`, `@tetherto/wdk-wallet-evm@1.0.0-beta.27`, `viem`.

**Spec:** `docs/superpowers/specs/2026-12-29-zerodev-smart-routing-guide-design.md`

## Global Constraints

- Use public sources only. Never commit a project ID or seed phrase.
- Do not commit to git until Pete asks.
- Do not add ZeroDev packages to this repo's `package.json`.

## Review Focus

- The route or token is missing from `estimatedFees`: the example throws a clear error.
- `minDeposit` is hex in base units: the example converts it before display.
- A deposit has an `error` as well as a `bridge`: the example reports the error first.
- The withdrawal account is on the wrong chain: the page says to connect it to the source chain.
- A withdrawal transaction reverts: the example stops and throws.

## Task 1: Prove the examples

Files: scratch project only.

- [ ] Create an address for USD₮ from Polygon to Arbitrum, with a throwaway WDK wallet as `owner` and `recipient`.
- [ ] Check that `estimatedFees` has an entry for chain 137 and Polygon USD₮, and that `BigInt(minDeposit) > 0n`.
- [ ] Check that status returns an empty `deposits` array for the new address.
- [ ] Request the withdrawal calls. Check that each has `to`, `data` and a `bigint` `value`. Do not send them.

## Task 2: Write the page and link it

- Create: `content/docs/sdk/sda-modules/zerodev-smart-routing.mdx`
- Modify: `content/docs/sdk/sda-modules/index.mdx`, `content/docs/sdk/swidge-modules/index.mdx`
- Modify: `src/lib/nav/inventory.mjs`, `src/lib/nav/disposition.mjs` (entry `sda-zerodev`)

- [ ] Write the seven sections in the spec, using the code from Task 1.
- [ ] Add the navigation entry after `sda-candide`, and the overview links.
- [ ] Extract the page's code blocks and run them against the live service, without sending the withdrawal.
- [ ] Run `npm run quality`. Expected: exit code 0.
- [ ] Load the page in the dev server and check that it renders.
