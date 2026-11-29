import { ArrowRight, Check, Send } from 'lucide-react';
import { CHANNEL_HIGHLIGHTS, COMMUNITY_CONFIG } from './data/communityData';
import { ResilientImage } from './components/ResilientImage';
import { trackTelegramJoin } from './utils/tracking';

export default function App() {

  const handleJoinClick = (placement: string) => {
    trackTelegramJoin(placement);
  };

  return (
    <div
      id="top"
      className="dark-subtle-grid flex min-h-screen flex-col bg-[#0D1014] text-[#F3F5F8]"
    >
      {/* Main Single-Screen Centered Channel Card */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-12">
        <section
          id="channel"
          aria-labelledby="channel-heading"
          className="w-full max-w-[500px] rounded-2xl border border-white/10 bg-[#15191E] p-7 sm:p-9 text-center shadow-2xl"
        >
          {/* Circular Host Portrait */}
          <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-white/15 bg-[#1E242C] sm:h-32 sm:w-32">
            <ResilientImage
              src={COMMUNITY_CONFIG.images.hostPortrait}
              alt="Ananya, host of the Trade With Ananya Telegram community"
              fallbackTitle={COMMUNITY_CONFIG.hostName}
              fallbackSubtitle="Channel Host"
              className="h-full w-full object-cover object-[50%_18%]"
            />
          </div>

          {/* Channel Title */}
          <h1
            id="channel-heading"
            className="mt-5 font-display text-2xl font-semibold tracking-tight text-white text-balance sm:text-[30px]"
          >
            {COMMUNITY_CONFIG.brandName}
          </h1>

          {/* Clean Unboxed Metadata (Zero Pills) */}
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[#9AA4B2]">
            <span className="font-mono tabular-nums text-[#C8D0DA]">
              {COMMUNITY_CONFIG.subscriberCount}
            </span>
            <span>subscribers</span>
            <span aria-hidden="true">·</span>
            <span>Telegram Community</span>
            <span aria-hidden="true">·</span>
            <span>18+</span>
          </div>

          {/* Hairline Divider */}
          <div className="my-6 h-px w-full bg-white/[0.08]" aria-hidden="true" />

          {/* Short, Meta-Safe Channel Highlights */}
          <ul className="space-y-3 text-left text-sm leading-relaxed text-[#DCE2EA] tracking-[0.01em]">
            {CHANNEL_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38A1F3]"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Single Dominant Primary CTA */}
          <div className="mt-6">
            <a
              href={COMMUNITY_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleJoinClick('card_primary')}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1A8AD0] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#1577B5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A8AD0] whitespace-nowrap"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Join Channel on Telegram</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-[#8D97A5]">
              Direct official invite · Free to view · Read risk notice below
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}
