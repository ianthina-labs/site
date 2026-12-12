/** Minimal stub so @ianthina/ui optional WalletButton resolves without RainbowKit. */
function ConnectButtonCustom({ children }) {
  return children({
    mounted: true,
    openAccountModal: () => undefined,
    openChainModal: () => undefined,
    openConnectModal: () => undefined,
  });
}

export function ConnectButton() {
  return null;
}
ConnectButton.Custom = ConnectButtonCustom;
