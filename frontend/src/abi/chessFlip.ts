import type { Abi } from 'viem';

export const chessFlipAbi = [
  {
    type: 'function',
    stateMutability: 'view',
    name: 'getPlayer',
    inputs: [{ name: 'account', internalType: 'address', type: 'address' }],
    outputs: [
      {
        internalType: 'struct ChessFlip.Player',
        type: 'tuple',
        components: [
          { name: 'username', internalType: 'string', type: 'string' },
          { name: 'totalPoints', internalType: 'uint64', type: 'uint64' },
          { name: 'totalGames', internalType: 'uint32', type: 'uint32' },
          { name: 'wins', internalType: 'uint32', type: 'uint32' },
          { name: 'losses', internalType: 'uint32', type: 'uint32' },
          { name: 'unclaimedPoints', internalType: 'uint64', type: 'uint64' },
          { name: 'registered', internalType: 'bool', type: 'bool' },
        ],
      },
    ],
  },
  {
    type: 'function',
    stateMutability: 'nonpayable',
    name: 'registerPlayer',
    inputs: [{ name: 'username', internalType: 'string', type: 'string' }],
    outputs: [],
  },
  {
    type: 'event',
    name: 'PlayerRegistered',
    inputs: [
      { name: 'player', internalType: 'address', type: 'address', indexed: true },
      { name: 'username', internalType: 'string', type: 'string', indexed: false },
    ],
  },
] as const satisfies Abi;
