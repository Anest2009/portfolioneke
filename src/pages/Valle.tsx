import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TravelDialog, TravelLayout } from '../components/TravelLayout';

export default function Valle() {
  const [panel, setPanel] = useState<'Itinerary' | 'Where to stay' | 'FAQ' | null>(null);

  return (
    <TravelLayout brand="Valle"
      logo={
        <svg width="44" height="38" viewBox="0 0 44 38" fill="currentColor" aria-hidden="true">
          <circle cx="27" cy="10" r="7" />
          <path d="M0 15c13 0 24 6 31 19H20C15 25 9 21 0 20zm0 8c7 1 12 5 16 11H0zm44-7v18h-9c-2-4-4-7-7-10 5-4 10-7 16-8Z" />
        </svg>
      }
      links={[
        { label: 'Overview', action: () => setPanel(null) },
        { label: 'Itinerary', action: () => setPanel('Itinerary') },
        { label: 'Where to stay', action: () => setPanel('Where to stay') },
        { label: 'FAQ', action: () => setPanel('FAQ') },
      ]}
      photos={['ridge', 'lake', 'lodge', 'valley']}>
      <img className="valle-landscape" src="/travel/valley.webp" alt="The peaks above Val di Funes in the Dolomites" />
      <div className="valle-intro">
        <h1>The quieter side<br />of the Italian Alps</h1>
        <p>Three days in the Dolomites, from the wildflower meadows of Alpe di Siusi to the high trails of Seceda.</p>
      </div>
      <button className="valle-feature" onClick={() => setPanel('Itinerary')} aria-haspopup="dialog">
        <img src="/travel/lodge.webp" alt="A wooden hut in an Alpine meadow" />
        <span>
          <strong>Meadow to ridge</strong>
          <span>Follow the route through mountain pastures, pine forests and quiet villages.</span>
          <span className="travel-action">View itinerary <ArrowUpRight size={16} /></span>
        </span>
      </button>
      {panel && (
        <TravelDialog title={panel} close={() => setPanel(null)}>
          {panel === 'Itinerary' ? (
            <>
              <img src="/travel/ridge.webp" alt="Wildflowers and the spires of Seceda" />
              <section><h3>Day 1 · Alpe di Siusi</h3><p>Leave Ortisei by cable car. Walk across the plateau to a mountain hut for a long lunch of dumplings and apple strudel.</p></section>
              <section><h3>Day 2 · Val di Funes</h3><p>Spend the day around Santa Maddalena. Follow the panorama path back to the village as the peaks turn pink.</p></section>
              <section><h3>Day 3 · Seceda</h3><p>Ride up from Ortisei for a morning on the ridge. Take the meadows back toward the lift and finish with an aperitivo in town.</p></section>
              <button className="travel-action" onClick={() => setPanel('Where to stay')}>Where to stay <ArrowUpRight size={16} /></button>
            </>
          ) : panel === 'Where to stay' ? (
            <>
              <img src="/travel/lodge.webp" alt="Wooden cabins below the peaks of Alpe di Siusi" />
              <p>Base yourself in Ortisei for all three nights. The village has lifts to both Alpe di Siusi and Seceda, so you can leave your bags behind each morning.</p>
              <p>For a quieter first night, choose a family-run guesthouse on the plateau and return to the village the next morning.</p>
            </>
          ) : (
            <>
              <details><summary>When should I go?</summary><p>Plan for summer if you’d like to see the meadows in bloom. Check local trail conditions and lift schedules before setting out.</p></details>
              <details><summary>Do I need a car?</summary><p>You can walk to the lifts from central Ortisei. For the day in Val di Funes, plan a bus connection or arrange a transfer.</p></details>
              <details><summary>Can I change the order?</summary><p>Yes. Each day starts in Ortisei, so you can keep the clearest morning for the views from Seceda.</p></details>
            </>
          )}
        </TravelDialog>
      )}
    </TravelLayout>
  );
}
