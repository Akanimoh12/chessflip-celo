# GamePlayPage & RegistrationModal Components Documentation

## Overview

These two components handle the core game experience for ChessFlip:

1. **RegistrationModal** - Registration form for new players
2. **GamePlayPage** - Main game interface with card flipping mechanics

---

## RegistrationModal Component

### Location
`frontend/src/components/molecules/RegistrationModal.tsx`

### Purpose
Modal dialog that appears when a user tries to start a game without being registered.

### Props

```typescript
interface RegistrationModalProps {
  isOpen: boolean;                    // Control visibility
  onClose: () => void;                // Called when user clicks Cancel
  onSuccess: (username: string) => void; // Called when registration succeeds
  isLoading?: boolean;                // Show loading state (optional)
}
```

### Features

✅ **Username Validation**
- Real-time validation feedback
- 3-20 characters, alphanumeric + underscore
- Shows "Username looks good!" when valid

✅ **User Feedback**
- Error messages for invalid input
- Disabled submit button until valid
- Loading state during registration

✅ **Modal Behavior**
- Overlay with backdrop
- Close button (X icon)
- Prevents accidental clicks through modal

### Usage Example

```tsx
import { RegistrationModal } from '@/components/molecules';

function MyComponent() {
  const [showModal, setShowModal] = useState(false);

  const handleRegister = async (username: string) => {
    // Call smart contract to register player
    // const tx = await registerPlayer(username);
    
    setShowModal(false);
    // Navigate to game or refresh dashboard
  };

  return (
    <>
      <button onClick={() => setShowModal(true)}>Register</button>
      
      <RegistrationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={handleRegister}
      />
    </>
  );
}
```

### Integration with Smart Contract

When `onSuccess` is called, you should:

1. Call `register_player` function on the Move contract
2. Pass the username to create PlayerProfile
3. Wait for transaction confirmation
4. Close the modal and navigate to game

```tsx
const handleRegister = async (username: string) => {
  // TODO: Replace with actual contract call
  // const result = await suiClient.call({
  //   target: `${PACKAGE_ID}::game::register_player`,
  //   arguments: [username],
  // });
  
  onSuccess(username);
};
```

---

## GamePlayPage Component

### Location
`frontend/src/pages/GamePlayPage.tsx`

### Purpose
Main game interface where players flip cards to match pairs, track lives, and win/lose points.

### Props

```typescript
interface GamePlayPageProps {
  username: string;              // Player's username
  totalPoints: number;           // Current total points
  gameId: string;                // Unique game identifier
  onBack: () => void;            // Navigate back to dashboard
  onGameEnd: (result: 'win' | 'loss', pointsEarned: number) => void;
  onClaimPoints: (pointsEarned: number) => void;
}
```

### Game Mechanics

#### Card Grid
- **Layout**: 3×4 grid (12 cards total)
- **Pairs**: 6 pairs of chess pieces (♔♕♖♗♘♙)
- **Card State**: Not flipped, flipped, or matched

#### Flipping Logic
1. Click a card to flip it
2. Select up to 2 cards at a time
3. If they match → cards stay revealed
4. If they don't match → cards flip back after 800ms delay

#### Lives System
- **Start**: 5 lives per game
- **Cost**: 1 life per mismatch
- **Lose condition**: 0 lives remaining with unmatched pairs

#### Win/Loss Conditions
- **Win**: Match all 6 pairs → +10 points
- **Loss**: Run out of lives → +2 consolation points
- **Surrender**: Explicitly lose the game → +2 points

### Game States

```
Playing
├─ Flip cards
├─ Match pairs
├─ Track lives
└─ Continue until win/loss

Won
├─ Show celebration emoji (🎉)
├─ Display points earned (10)
└─ Options: Claim & Continue, Back to Dashboard

Lost
├─ Show sad emoji (😢)
├─ Display consolation points (2)
└─ Options: Claim & Continue, Back to Dashboard
```

### Features

✅ **Visual Feedback**
- Cards change color when flipped (brand pink)
- Unmatched cards show "?" symbol
- Matched cards show chess piece symbol
- Hearts indicate remaining lives

✅ **Game Information**
- Display player's username
- Show total accumulated points
- Display game ID (first 8 chars)
- Show matched pairs count (e.g., "4/6 Matched")

✅ **Controls**
- Back button to quit to dashboard
- Surrender button to explicitly lose
- Claim Points button on result screen

✅ **Animations**
- Smooth card flip (800ms delay between rounds)
- Button hover effects
- Minimal transitions for mobile performance

### Card Shuffling

Uses Fisher-Yates shuffle algorithm for random card distribution:

```typescript
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
```

### Usage Example

```tsx
import { GamePlayPage } from '@/pages/GamePlayPage';

function Dashboard() {
  const [isGameActive, setIsGameActive] = useState(false);
  const [gameId, setGameId] = useState('');

  const handleStartGame = async () => {
    // Call contract to start game
    // const result = await suiClient.call({
    //   target: `${PACKAGE_ID}::game::start_game`,
    //   arguments: [0.001 SUI],
    // });
    // setGameId(result.gameId);
    
    setGameId(`game_${Date.now()}`);
    setIsGameActive(true);
  };

  const handleGameEnd = async (result: 'win' | 'loss', points: number) => {
    // Call contract to submit game result
    // const tx = await suiClient.call({
    //   target: `${PACKAGE_ID}::game::submit_game_result`,
    //   arguments: [gameId, result, points],
    // });
    
    console.log(`Game ${result}! Points: ${points}`);
  };

  const handleClaimPoints = async (points: number) => {
    // Call contract to claim points
    // const tx = await suiClient.call({
    //   target: `${PACKAGE_ID}::game::claim_points`,
    //   arguments: [points],
    // });
    
    setIsGameActive(false);
    // Refresh dashboard data
  };

  if (isGameActive) {
    return (
      <GamePlayPage
        username="player_name"
        totalPoints={50}
        gameId={gameId}
        onBack={() => setIsGameActive(false)}
        onGameEnd={handleGameEnd}
        onClaimPoints={handleClaimPoints}
      />
    );
  }

  return (
    <button onClick={handleStartGame}>Start Game</button>
  );
}
```

---

## Integration with Smart Contracts

### Required Contract Functions

1. **register_player(username: string) → PlayerProfile**
   - Called from RegistrationModal.onSuccess
   - Creates PlayerProfile with username
   - Returns unique player ID

2. **start_game(cost: u64) → GameId**
   - Called when user clicks "Start New Game"
   - Takes 0.001 SUI (1,000,000 MIST)
   - Creates ChessFlipGame object
   - Returns game ID

3. **submit_game_result(gameId: string, result: string, points: u64)**
   - Called from GamePlayPage.onGameEnd
   - Updates game status
   - Stores final points

4. **claim_points(points: u64)**
   - Called from GamePlayPage.onClaimPoints
   - Adds points to PlayerProfile
   - Updates total points and games count

---

## State Management

Both components use React `useState` for local state:

### RegistrationModal State
- `username` - Current input value
- `error` - Validation error message
- `touched` - Whether user has interacted with field

### GamePlayPage State
- `cards` - Array of GameCard objects
- `lives` - Remaining lives (0-5)
- `matchedPairs` - Count of matched pairs (0-6)
- `selectedCards` - Currently flipped card IDs
- `gameStatus` - 'playing' | 'won' | 'lost'
- `pointsEarned` - Points from current game
- `isProcessing` - Whether game is processing a match
- `isGameInitialized` - Whether cards are shuffled

---

## Styling & Design System

Both components use the Brutalist design system:

### Colors
- **Primary**: Dark text/borders
- **Secondary**: Cream/light background
- **Brand**: Pink/magenta (CTAs)
- **Accent**: Light yellow background

### Spacing Scale
- `xs`, `sm`, `md`, `lg` for consistent spacing
- 3px borders for bold look
- Rounded corners with `rounded-brutalist`

### Shadows
- `shadow-brutalist` - Small offset shadow
- `shadow-brutalist-lg` - Larger shadow for emphasis
- Active state removes shadow (pressed effect)

---

## Accessibility

✅ Features included:
- Semantic HTML (`<button>`, `<form>`, `<input>`)
- `aria-label` on close button
- Disabled states for invalid input
- Keyboard navigation (Tab, Enter)
- Focus states for button interactions
- Error messages associated with inputs

---

## Mobile Responsive

✅ Responsive Design:
- 3×4 card grid scales down on small screens
- Buttons stack on mobile
- Touch-friendly hit targets (48px minimum)
- Readable font sizes on all devices
- Proper spacing and padding

---

## Performance Considerations

✅ Optimizations:
- Uses local state (no unnecessary re-renders)
- Card shuffling happens once on mount
- Minimal animations (800ms delays)
- No heavy libraries (React only)
- Efficient grid layout (CSS Grid)

---

## Example: Complete Dashboard Integration

See `GameIntegrationExample.tsx` for a full example showing:
- State management across components
- Registration flow
- Game flow
- Points tracking
- Navigation between screens

```tsx
// Import
import { GameIntegrationExample } from '@/pages/GameIntegrationExample';

// Use in routing
<Route path="/dashboard" element={<GameIntegrationExample />} />
```

---

## Troubleshooting

### Modal not appearing
- Check `isOpen` prop is `true`
- Verify `onSuccess` callback is defined

### Cards not flipping
- Ensure game is not in processing state
- Check that card isn't already matched
- Verify game status is 'playing'

### Points not updating
- Check `onGameEnd` is called correctly
- Verify `onClaimPoints` callback updates parent state
- Ensure contract transaction succeeds

### Lives not decrementing
- Only decrement on mismatches, not flips
- Check mismatch detection logic (pairId comparison)

---

## Future Enhancements

🔮 Potential improvements:
- Sound effects for card flips and matches
- Difficulty levels (more pairs)
- Multiplayer mode
- Tournament leaderboard
- Seasonal rankings
- Custom card themes
- Animations with Framer Motion
