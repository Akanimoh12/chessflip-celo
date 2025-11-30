# ChessFlip on Celo 🎮

**Play chess-themed memory games on-chain, pay in cUSD, and climb the global leaderboard.**

ChessFlip is a fast, skill-based card matching game that runs on the **Celo blockchain**. Players connect with MiniPay or any Celo-compatible wallet, pay a **0.001 cUSD** entry fee, and earn points that are tracked on-chain through Solidity smart contracts.

---

## � Quick Links

- **[🚀 Quick Start Guide](QUICKSTART.md)** - Get up and running in 15 minutes
- **[📖 Deployment Guide](DEPLOYMENT_GUIDE.md)** - Complete deployment instructions
- **[🎮 Try it Live](#)** - Coming soon!

---

## �🚀 Feature Highlights

### Frictionless Onboarding
- MiniPay-ready wallet flow optimised for Opera Mini
- Works with Valora, MetaMask, Celo Wallet, Coinbase Wallet, and any WalletConnect v2 wallet
- One-step username registration, no email or KYC required

### Competitive Gameplay
- Match 6 chess piece pairs using 5 lives in a 3×4 grid
- +10 points for a win, +2 points for a loss or surrender
- Instant match summary with lives remaining and pairs matched
- Global leaderboard surfaced from on-chain player stats

### Web3 Foundations
- Powered by Celo for low fees and mobile-first UX
- Entry fee collected in cUSD via ERC-20 `transferFrom`
- Transparent, auditable Solidity contracts deployed with Hardhat

---

## 🎯 Gameplay Loop

1. **Connect Wallet** – Launch MiniPay (WalletConnect), Valora, or desktop wallets
2. **Register Username** – 3-20 characters, alphanumeric + underscore, enforced on-chain
3. **Start Match** – Approve & pay **0.001 cUSD**, cards shuffle locally in the browser
4. **Play** – Flip to reveal, track pairs & remaining lives in real time
5. **Submit Result** – Mark Win/Loss/Surrender with matched pairs & lives remaining
6. **Claim Points** – Move unclaimed points into your profile score and leaderboard tally

➡️ Entry fee constant: `1_000_000_000_000_000` wei of cUSD (0.001 cUSD, 18 decimals)

---

## 💰 Cost Breakdown (cUSD)

| Action | Cost |
|--------|------|
| Registration | Free |
| Start Game | 0.001 |
| Claim Points | Free |
| View Leaderboard | Free |

---

## 🛠️ Tech Stack

**Frontend**
- React 19 + TypeScript + Vite
- Tailwind CSS brutalist design system
- wagmi v2 + RainbowKit for wallet state
- `@celo/rainbowkit-celo` connectors (MiniPay, Valora, Celo Wallet)
- TanStack Query for remote contract data caching

**Smart Contracts**
- Solidity 0.8.24 (Hardhat + TypeChain)
- OpenZeppelin Ownable, Pausable, ReentrancyGuard security primitives
- cUSD ERC-20 integration (Alfajores + Mainnet addresses baked in)

**Infrastructure**
- WalletConnect v2 (required for MiniPay)
- Celo Alfajores Testnet and Celo Mainnet RPC endpoints

---

## 🧠 Contract Overview (`contract/contracts/ChessFlip.sol`)

| Element | Description |
|---------|-------------|
| `Player` struct | Stores username, total points, wins, losses, unclaimed points |
| `Game` struct | Tracks per-match stats, outcome, matched pairs, lives remaining |
| `registerPlayer` | Validates username uniqueness & saves player profile |
| `startGame` | Transfers 0.001 cUSD entry fee and creates a new pending game |
| `submitGameResult` | Records win/loss, matched pairs, lives, and pending points |
| `claimPoints` | Moves pending points into player totals, marks game as claimed |
| `withdraw` | Owner-only treasury function to sweep collected cUSD |

**cUSD Addresses**
- Alfajores Testnet: `0x874069Fa1Eb16D44d622F2e0Ca25eeA172369bC1`
- Celo Mainnet: `0x765DE816845861e75A25fCA122bb6898B8B1282a`

---

## 🖥️ Frontend Architecture

```
Landing Page (Celo narrative, wallet CTA)
  ↓
Dashboard (requires wallet connection)
  ├─ RegistrationModal (username capture & validation)
  ├─ GamePlayPage (3×4 card grid, local shuffle/matching)
  ├─ Result overlay (win/loss summary, points earned)
  └─ Claim flow (submit result → claim points → update stats)
```

Key components:
- `RegistrationModal`: username entry, validation feedback, contract trigger hooks
- `GamePlayPage`: card state machine, lives tracker, claim/surrender buttons
- `WalletConnectButton`: RainbowKit connect/disconnect with ChessFlip styling

---

## ⚙️ Local Development

### Smart Contracts
```bash
cd contract
cp .env.example .env    # fill DEPLOYER_PRIVATE_KEY & custom RPCs if needed
npm install
npm run build
npm run test
npm run deploy:testnet  # deploys to Alfajores using configured key
```

### Frontend
```bash
cd frontend
cp .env.example .env    # add WalletConnect ID, RPC URLs, contract address
npm install
npm run dev
```

**Frontend environment variables**
```
VITE_WALLETCONNECT_PROJECT_ID=
VITE_CELO_ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org
VITE_CELO_MAINNET_RPC_URL=https://forno.celo.org
VITE_CHESSFLIP_CONTRACT_ADDRESS=
VITE_DEFAULT_NETWORK=alfajores
```

---

## 🔐 Security & Fair Play
- Every game session is linked to the initiating wallet address
- Entry fees remain in the contract until withdrawn by the owner/treasury
- `pause()`/`unpause()` guards available for emergency response
- Username normalization prevents case-based impersonation attempts
- ReentrancyGuard ensures claim logic is safe against callback exploits

---

## 🌍 Wallet Compatibility
- **MiniPay** – lightweight wallet embedded in Opera Mini (WalletConnect v2)
- **Valora** – mobile-first Celo wallet with native cUSD support
- **Celo Wallet** – official browser extension
- **MetaMask / Coinbase** – via WalletConnect or direct EVM connection

Ensure your WalletConnect project ID is configured; MiniPay will not surface the pairing modal without it.

---

## 🧭 Roadmap
- [ ] Wire frontend contract hooks (register, startGame, submitGameResult, claimPoints)
- [ ] Implement Alfajores leaderboard indexer (The Graph or Subsquid)
- [ ] Add achievement badges for finishing streaks
- [ ] Launch seasonal tournaments with cUSD prize pools

---

## 🤝 Contributing
1. Fork the repo
2. `git checkout -b feature/awesome`
3. Commit with context-rich messages
4. Open a PR and describe the change + testing strategy

Please lint (`npm run lint`) and include tests where relevant before submitting.

---

## 📬 Support
Questions or ideas? Open an issue or reach the team on Discord. Let’s build the go-to Celo memory game together! ♞
