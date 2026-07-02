import { TopBar } from './TopBar';
import { Hero } from './Hero';
import { TrustBar } from './TrustBar';
import { WhatThisIs } from './WhatThisIs';
import { Pain } from './Pain';
import { Readings } from './Readings';
import { Testimonials } from './Testimonials';
import { About } from './About';
import { FinalCta } from './FinalCta';
import { Footer } from './Footer';

export function LandingPage({ config, onStart }) {
  const { landing, footer } = config.copy;
  return (
    <div className="landing">
      <TopBar sector={config.sector} onStart={onStart} />
      <Hero copy={landing} onStart={onStart} />
      <TrustBar copy={landing} />
      <WhatThisIs copy={landing} onStart={onStart} />
      <Pain copy={landing} onStart={onStart} />
      <Readings copy={landing} />
      <Testimonials copy={landing} />
      <About copy={landing} />
      <FinalCta copy={landing} onStart={onStart} />
      <Footer copy={footer} />
    </div>
  );
}
