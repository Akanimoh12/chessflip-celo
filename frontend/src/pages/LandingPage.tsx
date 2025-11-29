import { useAccount } from 'wagmi';
import { Navbar } from '@/components/organisms/Navbar';
import { WalletConnectButton } from '@/components/molecules/WalletConnect';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/atoms';
import { Icon } from '@/components/atoms/Icon';
import {
  ArrowRight,
  Coins,
  HandCoins,
  LayoutDashboard,
  Medal,
  Shield,
  Smartphone,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';

export const LandingPage = () => {
  const { address, isConnected } = useAccount();

  const highlights = [
    { label: 'cUSD Rewards Paid', value: '$12.4K+' },
    { label: 'Matches Played', value: '38,200' },
    { label: 'Active Players', value: '9,180' },
  ];

  const features = [
    {
      icon: Smartphone,
      title: 'Built Mobile-First',
      description: 'Responsive layout, thumb-friendly controls, and MiniPay deep links keep gameplay feeling native.',
    },
    {
      icon: Shield,
      title: 'Audited On-Chain Flow',
      description: 'The ChessFlip smart contract holds entry fees and settles match results transparently on Celo.',
    },
    {
      icon: Trophy,
      title: 'Skill-Based Rewards',
      description: 'Win and claim cUSD points that accrue to your profile. Losses still bank loyalty points.',
    },
    {
      icon: Users,
      title: 'Wallet Freedom',
      description: 'MiniPay, Valora, Coinbase Wallet, and MetaMask all connect through the same pink CTA.',
    },
  ];

  const steps = [
    {
      icon: LayoutDashboard,
      title: 'Enter the Lobby',
      description: 'Connect your wallet with the brand button, then choose exactly when to start your session.',
    },
    {
      icon: HandCoins,
      title: 'Approve & Start',
      description: 'Confirm the 0.001 cUSD entry fee, shuffle the deck, and flip your first pair when ready.',
    },
    {
      icon: Medal,
      title: 'Submit & Claim',
      description: 'Report the result yourself and claim rewards manually—no surprise pop-ups or auto debits.',
    },
  ];

  const faqs = [
    {
      question: 'Does ChessFlip trigger any transactions automatically?',
      answer: 'No. Every on-chain action—approvals, match submissions, and claims—requires a button tap from you.',
    },
    {
      question: 'Which wallets are supported?',
      answer: 'MiniPay, Valora, MetaMask, Coinbase Wallet, and any WalletConnect v2 compatible Celo wallet.',
    },
    {
      question: 'What do I need to play?',
      answer: 'A Celo wallet with 0.001 cUSD per game and a little CELO to cover gas. Funded Alfajores accounts work on testnet.',
    },
  ];

  const truncatedAddress = address ? `${address.slice(0, 6)}…${address.slice(-4)}` : '';

  const handleStartClick = () => {
    console.info('TODO: navigate to gameplay/dashboard screen once routes are wired');
  };

  return (
    <>
      <Navbar>
        <WalletConnectButton />
      </Navbar>

      <main className="min-h-screen bg-secondary text-primary">
        {/* Hero Section */}
        <section className="border-b-3 border-primary bg-secondary">
          <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <Badge variant="brand" size="sm" className="mx-auto lg:mx-0 w-fit">
                cUSD-powered chess for the Celo community
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                ChessFlip: tap, flip, and claim your rewards manually.
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-primary/70 max-w-2xl mx-auto lg:mx-0">
                A brutalist memory game built for MiniPay and mobile wallets. You choose when to pay the entry fee, submit your result, and cash out your cUSD winnings—no forced pop-ups.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button
                  variant="brand"
                  size="lg"
                  onClick={handleStartClick}
                  className="w-full sm:w-auto flex items-center justify-center gap-2"
                  disabled={!isConnected}
                >
                  {isConnected ? 'Enter the game lobby' : 'Connect to start playing'}
                  <Icon icon={ArrowRight} size="md" />
                </Button>
                <div className="w-full sm:w-auto">
                  <WalletConnectButton />
                </div>
              </div>
              {isConnected && (
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 text-sm text-primary/80">
                  <Badge variant="secondary" size="sm" className="w-fit">
                    {truncatedAddress}
                  </Badge>
                  <span>Entry fee per match: <span className="font-semibold">0.001 cUSD</span></span>
                </div>
              )}
            </div>
            <div className="lg:col-span-5">
              <Card variant="default" className="border-primary shadow-brutalist-lg">
                <CardHeader>
                  <CardTitle className="text-xl">Live lobby preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {[...Array(6)].map((_, index) => (
                      <div
                        key={index}
                        className="aspect-square rounded-brutalist border-3 border-primary bg-accent flex items-center justify-center text-lg font-semibold"
                      >
                        {['♞', '♛', '♜'][index % 3]}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-primary/70">
                    <span>Lives remaining: 5</span>
                    <span>Pairs matched: 0/6</span>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3">
                  <Button variant="brand" size="md" disabled className="w-full">
                    Waiting for player action…
                  </Button>
                  <p className="text-xs text-primary/60">
                    All gameplay actions trigger only when you tap a button.
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Highlight Stats */}
        <section className="border-b-3 border-primary bg-accent">
          <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 sm:grid-cols-3 text-center">
            {highlights.map((item) => (
              <div key={item.label} className="space-y-2">
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="text-sm text-primary/70">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="border-b-3 border-primary bg-secondary">
          <div className="max-w-7xl mx-auto px-4 py-16 space-y-10">
            <div className="space-y-3 text-center">
              <Badge variant="secondary" size="sm" className="mx-auto w-fit">
                Why players love ChessFlip
              </Badge>
              <h2 className="text-3xl font-bold">Built for MiniPay and ready for desktop</h2>
              <p className="text-base sm:text-lg text-primary/70 max-w-3xl mx-auto">
                The interface stays consistent from mobile to laptop. Wallet buttons stay pink. No extra plugins, no confusing flows.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} variant="default" className="border-primary h-full flex flex-col">
                  <CardHeader className="flex items-start gap-4 pb-0 border-0">
                    <div className="p-3 bg-accent border-3 border-primary rounded-brutalist">
                      <Icon icon={feature.icon} size="lg" variant="primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="mt-4">
                    <p className="text-sm text-primary/70">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-b-3 border-primary bg-accent">
          <div className="max-w-6xl mx-auto px-4 py-16 space-y-10">
            <div className="space-y-2 text-center">
              <Badge variant="brand" size="sm" className="mx-auto w-fit text-secondary">
                Manual game flow
              </Badge>
              <h2 className="text-3xl font-bold">Every action stays under your control</h2>
              <p className="text-base text-primary/70 max-w-2xl mx-auto">
                From connecting your wallet to claiming rewards, nothing happens unless you tap a button.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <Card key={step.title} variant="default" className="border-primary h-full">
                  <CardHeader className="flex items-center gap-4 pb-0 border-0">
                    <div className="p-3 bg-brand text-secondary border-3 border-primary rounded-brutalist">
                      <Icon icon={step.icon} size="lg" />
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-primary/70">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Rewards Callout */}
        <section className="border-b-3 border-primary bg-secondary">
          <div className="max-w-5xl mx-auto px-4 py-16 space-y-6 text-center">
            <Badge variant="secondary" size="sm" className="mx-auto w-fit">
              Rewards you can see
            </Badge>
            <h2 className="text-3xl font-bold">Flip cards, stack points, grow your streak.</h2>
            <p className="text-base sm:text-lg text-primary/70">
              Win games to earn 10 cUSD points, surrender for 2, and track everything on-chain. Claim when you want, not when a script decides.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="brand" size="lg" onClick={handleStartClick} className="w-full sm:w-auto" disabled={!isConnected}>
                {isConnected ? 'Open claim dashboard' : 'Connect to view rewards'}
              </Button>
              {!isConnected && (
                <div className="w-full sm:w-auto">
                  <WalletConnectButton />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b-3 border-primary bg-accent">
          <div className="max-w-6xl mx-auto px-4 py-16 space-y-10">
            <div className="space-y-2 text-center">
              <Badge variant="brand" size="sm" className="mx-auto w-fit text-secondary">
                Quick answers
              </Badge>
              <h2 className="text-3xl font-bold">Everything you need before your first flip</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <Card key={faq.question} variant="default" className="border-primary">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-primary/70">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary">
          <div className="max-w-7xl mx-auto px-4 py-12 border-t-3 border-primary">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">ChessFlip</h3>
                <p className="text-sm text-primary/70 max-w-sm">
                  A brutalist Celo dApp where MiniPay players match cards, pay in cUSD, and claim rewards only when they choose.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <p className="font-semibold">Product</p>
                  <ul className="space-y-1 text-primary/70">
                    <li>Game lobby</li>
                    <li>Reward tracker</li>
                    <li>Leaderboard</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Resources</p>
                  <ul className="space-y-1 text-primary/70">
                    <li>Documentation</li>
                    <li>Smart contract</li>
                    <li>MiniPay guide</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary/60">
              <p>© {new Date().getFullYear()} ChessFlip. Powered by cUSD on Celo.</p>
              <div className="flex items-center gap-3">
                <span>Privacy</span>
                <span>Terms</span>
                <span>Support</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};
