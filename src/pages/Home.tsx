import { HeroPremium } from '../components/home/HeroPremium';
import { StatStrip } from '../components/home/StatStrip';
import { TrustStrip } from '../components/home/TrustStrip';
import { ServicesGridPremium } from '../components/home/ServicesGridPremium';
import { ImageBreak } from '../components/home/ImageBreak';
import { PortfolioTeaserPremium } from '../components/home/PortfolioTeaserPremium';
import Testimonials from '../components/home/Testimonials';
import { FinalCTAPremium } from '../components/home/FinalCTAPremium';

export default function Home() {
  return (
    <div>
      <HeroPremium />
      <StatStrip />
      <TrustStrip />
      <ServicesGridPremium />
      <ImageBreak />
      <PortfolioTeaserPremium />
      <Testimonials />
      <FinalCTAPremium />
    </div>
  );
}
