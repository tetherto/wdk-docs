"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

type Provider = "candide" | "pimlico" | "ultrarelay";

const PROVIDER_LABELS: Record<Provider, string> = {
  candide: "Candide",
  pimlico: "Pimlico",
  ultrarelay: "ZeroDev UltraRelay",
};

function isProvider(value: string): value is Provider {
  return Object.hasOwn(PROVIDER_LABELS, value);
}

function parseProviders(value: string): Provider[] {
  return value.split(" ").map((item) => {
    if (!isProvider(item)) throw new Error(`Unknown provider: ${item}`);
    return item;
  });
}

const ProviderContext = React.createContext<Provider | undefined>(undefined);

export function ProviderSelector({
  providers: providerList = "candide pimlico",
  children,
}: {
  /** Space-separated providers this page has content for. The first is the default. */
  providers?: string;
  children: React.ReactNode;
}) {
  const providers = parseProviders(providerList);
  const [provider, setProvider] = React.useState<Provider>(providers[0]);
  const id = React.useId();
  const descriptionId = `${id}-description`;

  return (
    <ProviderContext.Provider value={provider}>
      <div className="not-prose my-4 rounded-lg border border-fd-border p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <label htmlFor={id} className="text-sm font-medium">
            Bundler and paymaster
          </label>
          <div className="relative w-full sm:w-auto">
            <select
              id={id}
              value={provider}
              aria-describedby={descriptionId}
              onChange={(event) => {
                const value = event.target.value;
                if (isProvider(value)) setProvider(value);
              }}
              className="min-h-10 w-full appearance-none rounded-md border border-fd-border bg-fd-background py-2 pl-3 pr-10 text-sm text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring sm:min-w-40 forced-colors:appearance-auto forced-colors:focus-visible:[outline:auto]"
            >
              {providers.map((value) => (
                <option key={value} value={value}>
                  {PROVIDER_LABELS[value]}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 forced-colors:hidden"
            />
          </div>
        </div>
        <p id={descriptionId} className="mt-2 text-sm text-fd-muted-foreground">
          This selection updates the setup and examples throughout this guide.{" "}
          {providers.includes("ultrarelay") ? (
            <>
              ZeroDev UltraRelay uses an Arbitrum One chain RPC
              (<code>provider</code>). The other options use Ethereum.
            </>
          ) : (
            <>
              Your chain RPC (<code>provider</code>) stays the same.
            </>
          )}
        </p>
      </div>
      {children}
    </ProviderContext.Provider>
  );
}

export function ProviderContent({
  value,
  children,
}: {
  /** One provider, or a space-separated list of providers that share the content. */
  value: string;
  children: React.ReactNode;
}) {
  const provider = React.useContext(ProviderContext);
  if (provider === undefined) {
    throw new Error("ProviderContent must be inside ProviderSelector.");
  }
  const values = parseProviders(value);

  // Unmount inactive examples so their copy buttons cannot copy another provider.
  return values.includes(provider) ? <>{children}</> : null;
}
