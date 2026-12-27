import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, X } from 'lucide-react';
import { TravelDialog, TravelLayout } from '../components/TravelLayout';

const trips = [
  {
    id: 'fuji', name: 'Mount Fuji, Japan', price: '$1,840', days: 6,
    description: 'Walk up to Chureito Pagoda at sunrise, cycle the shores of Lake Kawaguchi and spend two nights in a family-run ryokan.',
  },
  {
    id: 'sahara', name: 'Sahara Desert, Morocco', price: '$1,250', days: 5,
    description: 'Cross the Atlas Mountains from Marrakesh. Follow a camel caravan into the dunes of Erg Chebbi and sleep under the stars.',
  },
  {
    id: 'amalfi', name: 'Amalfi Coast, Italy', price: '$2,100', days: 7,
    description: 'Take the ferry to Positano, walk the Path of the Gods and learn to make fresh pasta at a lemon farm above the coast.',
  },
  {
    id: 'alps', name: 'Swiss Alps, Switzerland', price: '$2,450', days: 8,
    description: 'Ride the train from Lucerne to Engelberg for a week of meadow walks, mountain lakes and lunches in wooden alpine huts.',
  },
  {
    id: 'cappadocia', name: 'Cappadocia, Türkiye', price: '$1,390', days: 5,
    description: 'Wake up to balloons over Göreme, hike the Rose Valley and try your hand at the potter’s wheel in Avanos.',
  },
  {
    id: 'iceland', name: 'South Coast, Iceland', price: '$2,280', days: 7,
    description: 'Trace the coast from Reykjavík to Vík, stopping at the spray of Skógafoss and the black sands of Reynisfjara.',
  },
  {
    id: 'zakynthos', name: 'Zakynthos, Greece', price: '$1,650', days: 6,
    description: 'Spend the week on the Ionian Sea. Paddle into the Blue Caves, swim at Xigia and visit a village olive press.',
  },
  {
    id: 'vietnam', name: 'Mù Cang Chải, Vietnam', price: '$1,480', days: 8,
    description: 'Head west from Hanoi into the hills. Walk between rice terraces with a local guide and stay in a stilt house near Tú Lệ.',
  },
];

type Trip = typeof trips[number];

function searchText(text: string) {
  return text.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

function readSaved(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem('rove-saved') || '[]');
    return trips.filter(trip => Array.isArray(ids) && ids.includes(trip.id)).map(trip => trip.id);
  } catch {
    return [];
  }
}

export default function Rove() {
  const rail = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(readSaved);
  const [savedOnly, setSavedOnly] = useState(false);
  const [panel, setPanel] = useState<Trip | 'About Rove' | 'FAQ' | null>(null);
  const [progress, setProgress] = useState<number | null>(0);
  const search = searchText(query);
  const visible = trips.filter(trip => (!savedOnly || saved.includes(trip.id)) && searchText(trip.name).includes(search));

  function measureRail() {
    const row = rail.current!;
    const width = row.scrollWidth - row.clientWidth;
    setProgress(width <= 0 ? null : Math.min(1, Math.max(0, Math.round(row.scrollLeft) / width)));
  }

  useEffect(() => {
    const observer = new ResizeObserver(measureRail);
    observer.observe(rail.current!);
    return () => observer.disconnect();
  }, [visible.length]);

  function browse(onlySaved: boolean) {
    setSavedOnly(onlySaved);
    setQuery('');
    rail.current?.scrollTo(0, 0);
  }

  function toggleSaved(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem('rove-saved', JSON.stringify(next));
    } catch {
      // Keep this session's selection if the browser blocks storage.
    }
  }

  function scroll(direction: number) {
    const row = rail.current!;
    const items = Array.from(row.querySelectorAll('button'));
    const stops = items.map(item => item.offsetLeft - items[0].offsetLeft);
    if (direction < 0) stops.reverse();
    const left = stops.find(stop => (stop - row.scrollLeft) * direction > 1);
    if (left !== undefined) row.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return (
    <TravelLayout brand="Rove"
      logo={
        <svg width="38" height="38" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M20 0a20 20 0 1 1 0 40 20 20 0 1 1 0-40ZM32 8C21 16 19 16 7 13c10 7 10 10 1 19 11-7 14-8 25-5-10-7-10-10-1-19Z" />
        </svg>
      }
      links={[
        { label: 'Explore', action: () => browse(false) },
        { label: `Saved trips (${saved.length})`, action: () => browse(true) },
        { label: 'About Rove', action: () => setPanel('About Rove') },
        { label: 'FAQ', action: () => setPanel('FAQ') },
      ]}
      active={savedOnly ? 1 : 0}
      photos={['vietnam', 'zakynthos', 'cappadocia', 'iceland']}
      controls={visible.length > 1 && progress !== null && (
        <div className="rove-controls">
          <span aria-hidden="true"><i style={{ transform: `translateX(${progress * 300}%)` }} /></span>
          <button aria-label="Previous trip" disabled={progress === 0} onClick={() => scroll(-1)}><ArrowLeft /></button>
          <button aria-label="Next trip" disabled={progress === 1} onClick={() => scroll(1)}><ArrowRight /></button>
        </div>
      )}>
      <div className="rove-search">
        <h1 className={query ? 'sr-only' : ''}>Find your escape</h1>
        <input aria-label="Find your escape" type="search" value={query} onChange={event => {
          setQuery(event.target.value);
          rail.current?.scrollTo(0, 0);
        }} />
        {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X /></button>}
      </div>
      <section className="rove-results" aria-label="Trips">
        <h2 aria-live="polite">{search ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'}` : savedOnly ? 'Saved trips' : 'Popular trips'}</h2>
        <div className="rove-rail" ref={rail} onScroll={measureRail}>
          {visible.map(trip => (
            <button className="rove-trip" key={trip.id} onClick={() => setPanel(trip)} aria-haspopup="dialog">
              <span><img src={`/travel/${trip.id}.webp`} alt="" /></span>
              <strong>{trip.name}{saved.includes(trip.id) && <Bookmark size={15} fill="currentColor" aria-label="Saved" />}</strong>
              <small>{trip.price} / person</small>
            </button>
          ))}
          {!visible.length && (
            <div className="rove-empty">
              <p>{search ? 'No trips match that destination.' : 'Open a trip and save it to see it here.'}</p>
              <button className="travel-action" onClick={() => browse(false)}>Explore all trips <ArrowRight size={16} /></button>
            </div>
          )}
        </div>
      </section>
      {panel && (
        <TravelDialog title={typeof panel === 'string' ? panel : panel.name} close={() => setPanel(null)}>
          {panel === 'About Rove' ? (
            <>
              <img src="/travel/vietnam.webp" alt="Golden light over the rice terraces of Mù Cang Chải" />
              <p>Rove is a collection of small-group trips for people who like to explore on foot. Start with a place, then save the routes you’d like to take.</p>
            </>
          ) : panel === 'FAQ' ? (
            <>
              <details><summary>What’s included in the price?</summary><p>Each estimate covers accommodation, local transport and guided activities for one person. Flights and meals are separate.</p></details>
              <details><summary>Where are my saved trips?</summary><p>Open Saved trips in the menu. Your list stays in this browser when local storage is available.</p></details>
              <details><summary>Can I book a trip?</summary><p>Rove is a travel design concept. The itineraries and prices are examples, and no reservations are taken.</p></details>
            </>
          ) : (
            <>
              <img src={`/travel/${panel.id}.webp`} alt="" />
              <strong>{panel.days} days · {panel.price} / person</strong>
              <p>{panel.description}</p>
              <button className="travel-action" aria-pressed={saved.includes(panel.id)} onClick={() => toggleSaved(panel.id)}>
                <Bookmark size={16} fill={saved.includes(panel.id) ? 'currentColor' : 'none'} />
                {saved.includes(panel.id) ? 'Saved' : 'Save trip'}
              </button>
            </>
          )}
        </TravelDialog>
      )}
    </TravelLayout>
  );
}
