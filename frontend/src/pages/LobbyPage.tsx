import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Navbar, Footer } from '@/components/organisms';
import { WalletConnectButton, RegistrationModal } from '@/components/molecules';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@/components/atoms';
import { Icon } from '@/components/atoms/Icon';
import { ArrowRightCircle, Coins, RefreshCcw } from 'lucide-react';
import { usePlayer } from '@/hooks/usePlayer';

export const LobbyPage = () => {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const { isConnected } = useAccount();

  const {
    player,
    isLoading,
    isRegistered,
    hasUnclaimedPoints,
    unclaimedPointsFormatted,
    totalPointsFormatted,
    winRate,
    refetch,
  } = usePlayer();

  const getStatusLabel = () => {
    if (!isConnected) return 'Connect wallet to continue';
    if (isLoading) return 'Loading your profile...';
    if (isRegistered) return 'Ready to play';
    return 'Create your username';
  };

  const statusLabel = getStatusLabel();
  
  // Show simple message when wallet not connected
  if (!isConnected) {
    return (
      <>
        <Navbar>
          <WalletConnectButton />
        </Navbar>
        <main className="min-h-screen bg-secondary text-primary flex items-center justify-center px-4">
          <Card variant="default" className="max-w-md w-full border-primary text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Welcome to ChessFlip</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-primary/70">
                Connect your wallet to start playing and earning cUSD rewards.
              </p>
              <WalletConnectButton />
            </CardContent>
          </Card>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar>
        <WalletConnectButton />
      </Navbar>

      <main className="min-h-screen bg-secondary text-primary">
        <section className="px-4 py-12">
          <div className="max-w-5xl mx-auto space-y-10">
            <header className="space-y-4 text-center md:text-left">
              <Badge variant="brand" size="sm" className="mx-auto md:mx-0 w-fit">
                Game Lobby
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold">
                {isRegistered ? 'Ready to play!' : 'Get started with ChessFlip'}
              </h1>
              <p className="text-base md:text-lg text-primary/70">
                {isRegistered 
                  ? 'Start a new match or claim your rewards below.'
                  : 'Create your username to unlock matches and rewards.'}
              </p>
            </header>

            <Card variant="default" className="border-primary">
              <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <CardTitle className="text-2xl md:text-3xl">
                      {isRegistered ? `Welcome back, ${player?.username}!` : 'Your Profile'}
                    </CardTitle>
                  </div>
                  <p className="text-sm md:text-base text-primary/70">{statusLabel}</p>
                </div>
                <div className="flex items-center gap-2">
                  {isRegistered && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => refetch()}
                      className="flex items-center gap-2"
                      type="button"
                    >
                      <Icon icon={RefreshCcw} size="sm" variant="primary" />
                      Refresh
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {isRegistered && player && (
                  <>
                    <div className="space-y-2">
                      <p className="text-xs text-primary/60 uppercase tracking-wide font-semibold">Total Games</p>
                      <p className="text-2xl md:text-3xl font-bold">{Number(player.totalGames)}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-primary/60 uppercase tracking-wide font-semibold">Win Rate</p>
                      <p className="text-2xl md:text-3xl font-bold text-green-600">{winRate}%</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-primary/60 uppercase tracking-wide font-semibold">Total Points</p>
                      <p className="text-2xl md:text-3xl font-bold">{totalPointsFormatted}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-primary/60 uppercase tracking-wide font-semibold">Unclaimed</p>
                      <p className="text-2xl md:text-3xl font-bold text-brand">
                        {unclaimedPointsFormatted}
                        {hasUnclaimedPoints && <span className="ml-2 text-lg">💰</span>}
                      </p>
                    </div>
                  </>
                )}
                {!isRegistered && (
                  <div className="sm:col-span-2 lg:col-span-4 text-center py-8 space-y-3">
                    <p className="text-lg text-primary/70">Create your username to start tracking your stats and earning rewards!</p>
                    <Badge variant="brand" size="sm">Entry fee: 0.001 cUSD per match</Badge>
                  </div>
                )}
              </CardContent>
            </Card>



            {!isRegistered ? (
              // Registration CTA for new users
              <Card variant="default" className="border-brand bg-brand/5">
                <CardContent className="py-12 text-center space-y-6">
                  <div className="space-y-3">
                    <div className="w-16 h-16 mx-auto bg-brand/20 border-4 border-brand rounded-brutalist flex items-center justify-center">
                      <Icon icon={ArrowRightCircle} size="lg" variant="brand" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold">Create Your Username</h2>
                    <p className="text-base md:text-lg text-primary/70 max-w-md mx-auto">
                      Choose a unique username to unlock matches and start earning cUSD rewards.
                    </p>
                  </div>
                  <Button
                    variant="brand"
                    size="lg"
                    onClick={() => setShowRegistrationModal(true)}
                    type="button"
                    className="text-lg px-8"
                  >
                    Create Username
                  </Button>
                </CardContent>
              </Card>
            ) : (
              // Action cards for registered users
              <div className="grid gap-6 md:grid-cols-2">
                <Card variant="default" className="border-primary">
                  <CardHeader className="border-b-3 border-primary pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-accent border-3 border-primary rounded-brutalist flex items-center justify-center">
                        <Icon icon={Coins} size="lg" variant="primary" />
                      </div>
                      <CardTitle className="text-2xl">Start Match</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-primary/70">Entry Fee</span>
                        <Badge variant="brand" size="sm">0.001 cUSD</Badge>
                      </div>
                      <p className="text-primary/70">
                        Pay the entry fee and match all 6 pairs to win 10 points. Lose and still earn 2 points!
                      </p>
                    </div>
                    <Button
                      variant="brand"
                      size="lg"
                      className="w-full text-lg"
                      onClick={() => console.info('TODO: trigger startGame flow')}
                      type="button"
                    >
                      Start New Match
                    </Button>
                  </CardContent>
                </Card>

                <Card variant="default" className={hasUnclaimedPoints ? 'border-brand bg-brand/5' : 'border-primary'}>
                  <CardHeader className="border-b-3 border-primary pb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 border-3 border-primary rounded-brutalist flex items-center justify-center ${hasUnclaimedPoints ? 'bg-brand/20' : 'bg-accent'}`}>
                        <Icon icon={Coins} size="lg" variant={hasUnclaimedPoints ? 'brand' : 'primary'} />
                      </div>
                      <CardTitle className="text-2xl">Claim Rewards</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-primary/70">Available to claim</span>
                        <p className="text-3xl font-bold text-brand">{unclaimedPointsFormatted}</p>
                      </div>
                      <p className="text-primary/70">
                        {hasUnclaimedPoints 
                          ? 'Claim your rewards now! Points are ready to be added to your total.'
                          : 'No rewards available yet. Play matches to earn points!'}
                      </p>
                    </div>
                    <Button
                      variant="brand"
                      size="lg"
                      className="w-full text-lg"
                      disabled={!hasUnclaimedPoints}
                      onClick={() => console.info('TODO: trigger claimPoints flow')}
                      type="button"
                    >
                      {hasUnclaimedPoints ? `Claim ${unclaimedPointsFormatted} Points` : 'No Rewards Yet'}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        onSuccess={() => {
          refetch();
        }}
      />

      {/* Footer */}
      <Footer />
    </>
  );
};
