# ChessFlip on Celo — Project Structure & Implementation Guide

## 1. Product Overview
- **Platform**: Celo blockchain (Alfajores testnet → Celo mainnet)
- **Currency**: cUSD stablecoin
- **Entry Fee**: 0.001 cUSD per game (collected via ERC-20 transfer)
- **Wallets**: MiniPay (WalletConnect v2), Valora, Celo Wallet, MetaMask, Coinbase Wallet
- **Objective**: Flip chess-themed cards to match 6 pairs before losing 5 lives. Earn on-chain points recorded in the ChessFlip smart contract.

---

## 2. Core Game Mechanics
| Item | Description |
|------|-------------|
| Cards | 12 cards (6 matching pairs), shuffled locally per session |
| Lives | 5 attempts; mismatch costs 1 life |
| Win Condition | Match all pairs before lives reach 0 |
| Loss Condition | Lives reach 0 before all pairs are matched |
| Points | Win = +10, Loss/Surrender = +2 |
| Entry Fee | 0.001 cUSD transferred via `IERC20.transferFrom` |
| Game Flow | Connect wallet → Register username → Pay entry fee → Play → Submit result → Claim points |

---

## 3. High-Level Architecture
```
┌──────────────────────────────┐
│          Frontend            │
│  React + Vite + TypeScript   │
│  wagmi + RainbowKit (Celo)   │
│  Tailwind Brutalist UI       │
└──────────────┬──────────────┘
               │ WalletConnect v2
┌──────────────▼──────────────┐
│    Wallet Layer (MiniPay,   │
│    Valora, MetaMask, etc.)  │
└──────────────┬──────────────┘
               │ JSON-RPC (cUSD transfers, contract calls)
┌──────────────▼──────────────┐
│ ChessFlip Solidity Contract │
│  - Player registry          │
│  - Game lifecycle           │
│  - Points accounting        │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│    Celo Blockchain          │
│  (Alfajores / Mainnet)      │
└─────────────────────────────┘
```

---

## 4. Repository Layout
```
chessflip-celo/
├─ contract/                # Hardhat + Solidity
│  ├─ contracts/
│  │  └─ ChessFlip.sol      # Main game logic contract
│  ├─ scripts/
│  │  └─ deploy.ts          # Deploy helper (selects testnet/mainnet cUSD)
│  ├─ package.json          # Hardhat tooling deps
│  └─ hardhat.config.ts     # Network + compiler setup
│
└─ frontend/                # React dApp
   ├─ src/
   │  ├─ config/
   │  │  └─ celo.ts         # wagmi + RainbowKit config for MiniPay & cUSD
   │  ├─ components/
   │  │  ├─ atoms/          # Button, Card, Badge, etc.
   │  │  ├─ molecules/      # WalletConnectButton, RegistrationModal
   │  │  └─ organisms/      # Navbar, Dashboard layout primitives
   │  ├─ pages/
   │  │  ├─ LandingPage.tsx
   │  │  ├─ GamePlayPage.tsx
   │  │  └─ ComponentShowcase.tsx (UI reference)
   │  └─ utils/
   │     └─ cn.ts           # className helper
   ├─ .env.example
   └─ package.json
```

---

## 5. Smart Contract Design (`contracts/ChessFlip.sol`)
### 5.1 Constants & External Contracts
- `IERC20 public immutable cUsd` — cUSD token interface
- `uint64 constant ENTRY_FEE = 1_000_000_000_000_000` (0.001 cUSD)
- `uint64 constant WIN_POINTS = 10`
- `uint64 constant LOSS_POINTS = 2`

### 5.2 Data Structures
```solidity
struct Player {
    string username;
    uint64 totalPoints;
    uint32 totalGames;
    uint32 wins;
    uint32 losses;
    uint64 unclaimedPoints;
    bool registered;
}

enum GameOutcome { Pending, Win, Loss, Surrender }

struct Game {
    uint256 id;
    address player;
    GameOutcome outcome;
    uint8 matchedPairs;
    uint8 livesRemaining;
    uint64 createdAt;
    uint64 updatedAt;
    uint64 pointsAwarded;
    bool claimed;
}
```

### 5.3 Public Functions
| Function | Purpose |
|----------|---------|
| `registerPlayer(string username)` | Validates uniqueness + format (3-20 chars, alphanumeric + `_`) |
| `startGame()` | `transferFrom` 0.001 cUSD → contract, create pending game |
| `submitGameResult(uint256 gameId, GameOutcome outcome, uint8 pairs, uint8 lives)` | Persist outcome + points, update player stats, store unclaimed points |
| `claimPoints(uint256 gameId)` | Transfer unclaimed points to `totalPoints`, mark game claimed |
| `getPlayer(address)` | View helper for frontend queries |
| `getGame(uint256)` | View helper for UI state |
| `withdraw(address to, uint256 amount)` | Owner treasury sweep of accumulated cUSD |
| `pause()` / `unpause()` | Emergency stop for gameplay |

### 5.4 Events
- `PlayerRegistered(address indexed player, string username)`
- `GameStarted(uint256 indexed gameId, address indexed player)`
- `GameResultSubmitted(uint256 indexed gameId, address indexed player, GameOutcome outcome, uint8 matchedPairs, uint8 livesRemaining, uint64 points)`
- `PointsClaimed(uint256 indexed gameId, address indexed player, uint64 points)`
- `Withdraw(address indexed to, uint256 amount)`

### 5.5 Admin Controls
- Contract owner (deploying address) can pause/unpause and withdraw collected cUSD.
- No ability to modify player scores or override game outcomes; all state changes originate from the player wallet that started the game.

---

## 6. Frontend Application Flow
### 6.1 Landing Page (`LandingPage.tsx`)
- Hero headline emphasises manual control and cUSD rewards.
- Pink brutalist buttons for both the primary CTA and RainbowKit’s connect button wrapper.
- Shows truncated wallet badge + entry fee line only after a user connects (no layout swap).
- “How it works” card outlines the click-by-click flow (connect → register/pay → play → claim).
- Secondary section reinforces “no forced pop-ups” promise and reuses the brand CTA.

### 6.2 Game Lobby / Dashboard (to be implemented)
- Routed screen users reach after clicking the hero CTA.
- Requires wallet connection but never auto-opens modals; prompts via explicit buttons.
- Responsibilities:
   - Fetch player profile via `getPlayer` and prompt registration if missing.
   - Surface stats (points, wins, losses) and highlight unclaimed rewards.
   - Provide pink CTAs for `startGame`, `submitGameResult`, and `claimPoints` that only fire on click.

### 6.3 Registration Modal (`RegistrationModal.tsx`)
- Triggered from the lobby by a “Register to play” button.
- Username input with real-time validation (length, regex, availability via contract read).
- Calls `registerPlayer` and closes only when the user confirms the transaction.

### 6.4 GamePlay Page (`GamePlayPage.tsx`)
- Props: `username`, `totalPoints`, `gameId`, callbacks for `onBack`, `onGameEnd`, `onClaimPoints`.
- Local state:
   - `cards`: array of 12 card objects `{ id, symbol, isFlipped, isMatched }`
   - `flippedCards`: indexes of cards currently revealed
   - `matchedPairs`, `livesRemaining`, `gameStatus`
- Flow:
   1. Shuffle deck (Fisher–Yates) when component mounts
   2. On card click: flip, compare with previously flipped card
   3. Mismatch → decrement lives after delay
   4. All pairs matched → show win overlay and surface `onGameEnd('win', points)`
   5. Lives reach 0 → show loss overlay
- Buttons (all manual triggers):
   - `Claim Win` → call `submitGameResult` then `claimPoints`
   - `Surrender` → mark loss (still earns 2 points)
   - `Quit Game` → return to lobby without state mutation

### 6.5 Contract Integration Hooks (to build)
- `useChessFlipContract()` returning viem contract instance (address from env)
- Mutations: `useRegisterPlayer()`, `useStartGame()`, `useSubmitGameResult()`, `useClaimPoints()`
- Queries: `usePlayer(address)`, `usePlayerGames(address)` (temporary client-side aggregation until indexer exists)

---

## 7. Environment Configuration
### 7.1 Contract (`contract/.env`)
```
DEPLOYER_PRIVATE_KEY=
CELO_ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org
CELO_MAINNET_RPC_URL=https://forno.celo.org
CELO_EXPLORER_API_KEY=
CELO_EXPLORER_API_URL=https://api.celoscan.io/api
CELO_TESTNET_EXPLORER_API_URL=https://api-alfajores.celoscan.io/api
```

### 7.2 Frontend (`frontend/.env`)
```
VITE_WALLETCONNECT_PROJECT_ID=<WalletConnect v2 project ID for MiniPay>
VITE_CELO_ALFAJORES_RPC_URL=https://alfajores-forno.celo-testnet.org
VITE_CELO_MAINNET_RPC_URL=https://forno.celo.org
VITE_CHESSFLIP_CONTRACT_ADDRESS=<deployed-contract-address>
VITE_DEFAULT_NETWORK=alfajores | celo
```

---

## 8. Planned Tasks & Backlog
1. **Smart Contract**
   - [ ] Unit tests covering registration, entry fee, result submission, claims
   - [ ] Event indexer or The Graph subgraph for leaderboard queries

2. **Frontend**
   - [ ] Dashboard page with stats + game list integration
   - [ ] Hook up wagmi contract writes/reads to real transactions
   - [ ] Integrate cUSD approval flow prior to `startGame`
   - [ ] Leaderboard view (pull aggregated stats via API/Indexer)

3. **DevOps**
   - [ ] Continuous deployment pipeline for frontend (Vercel / Netlify)
   - [ ] Contract verification scripts (CeloScan API)
   - [ ] Monitoring/alerts for contract balance + paused state

4. **UX Enhancements**
   - [ ] Visual feedback for approvals vs. gameplay costs
   - [ ] Tutorial overlay for first-time players (explain cUSD approval)
   - [ ] Responsive tuning for ultra-low bandwidth connections (MiniPay focus)

---

## 9. Integration Notes for MiniPay
- MiniPay relies on WalletConnect v2; without a project ID the connection modal will not appear.
- Use `miniPayWallet` connector from `@celo/rainbowkit-celo` to ensure correct metadata & deep linking.
- Gas fees are paid in CELO; remind users to maintain a small CELO balance even when paying entry fees in cUSD.
- For Alfajores testing, fund accounts with faucet CELO and cUSD before attempting to start games.

---

## 10. Migration Acceptance Criteria
- [ ] All Sui/Move assets removed from the repository
- [ ] Hardhat project compiles with `npm run build`
- [ ] Frontend builds without `@mysten/*` imports
- [ ] `.env.example` files reference Celo + cUSD configuration
- [ ] Documentation (README + this file) reflects MiniPay and cUSD 
- [ ] Frontend components map to Solidity contract endpoints

Ready to proceed: deploy `ChessFlip.sol` to Alfajores, wire frontend contract hooks, and test MiniPay entry fee flow end-to-end.
