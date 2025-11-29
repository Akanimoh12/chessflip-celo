import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import {
  coinbaseWallet,
  metaMaskWallet,
  valoraWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { celo, celoAlfajores } from "viem/chains";
import { createConfig, http } from "wagmi";

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID ?? "";

if (!projectId && import.meta.env.DEV) {
  console.warn("⚠️ WalletConnect project ID is not configured. MiniPay will not connect without it.");
}

export const celoChains = [celoAlfajores, celo] as const;

const miniPayWallet = (options: Parameters<typeof walletConnectWallet>[0]) => {
  const wallet = walletConnectWallet(options);
  return {
    ...wallet,
    id: "miniPay",
    name: "MiniPay",
    iconUrl: "https://minipay.opera.com/img/minipay-icon.png",
    iconBackground: "#111111",
    downloadUrls: {
      android: "https://play.google.com/store/apps/details?id=com.opera.browser",
      ios: "https://apps.apple.com/app/opera-mini-web-browser/id363729560",
      mobile: "https://minipay.opera.com",
    },
  };
};

const walletGroups = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [
        miniPayWallet,
        valoraWallet,
        metaMaskWallet,
        coinbaseWallet,
      ],
    },
  ],
  {
    appName: "ChessFlip",
    projectId,
  }
);

export const wagmiConfig = createConfig({
  chains: celoChains,
  transports: {
    [celo.id]: http(
      import.meta.env.VITE_CELO_MAINNET_RPC_URL ?? celo.rpcUrls.default.http[0]
    ),
    [celoAlfajores.id]: http(
      import.meta.env.VITE_CELO_ALFAJORES_RPC_URL ??
        celoAlfajores.rpcUrls.default.http[0]
    ),
  },
  connectors: walletGroups,
  ssr: false,
});

export const CUSD_ADDRESSES = {
  celo: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
  alfajores: "0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1",
};

export const ENTRY_FEE_CUSD = "0.001";
