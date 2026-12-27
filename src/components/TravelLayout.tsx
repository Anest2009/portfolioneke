import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { usePageTitle } from '../hooks/usePageTitle';

interface TravelLayoutProps {
  brand: 'Rove' | 'Valle';
  logo: ReactNode;
  links: { label: string; action: () => void }[];
  active?: number;
  photos: string[];
  children: ReactNode;
  controls?: ReactNode;
}

export function TravelLayout({ brand, logo, links, active = 0, photos, children, controls }: TravelLayoutProps) {
  usePageTitle(brand);
  const menu = useRef<HTMLDialogElement>(null);
  const navigation = (
    <nav aria-label={`${brand} navigation`}>
      {links.map(({ label, action }, index) => (
        <button key={label} aria-current={index === active ? 'page' : undefined} onClick={() => {
          menu.current?.close();
          action();
        }}>
          {label}
        </button>
      ))}
    </nav>
  );

  return (
    <main className={`travel ${brand.toLowerCase()}`}>
      <header>
        <button className="travel-brand" onClick={links[0].action} aria-label={`${brand} home`}>
          {logo}{brand}
        </button>
        <button className="travel-menu" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <span /><span /><span />
        </button>
      </header>
      {children}
      <footer>{navigation}{controls}</footer>
      <dialog className="travel-nav" aria-label="Menu" ref={menu}>
        <button className="travel-close" aria-label="Close menu" onClick={() => menu.current?.close()}><X /></button>
        {navigation}
        <div aria-hidden="true">
          {photos.map(photo => <img key={photo} src={`/travel/${photo}.webp`} loading="lazy" alt="" />)}
        </div>
      </dialog>
    </main>
  );
}

export function TravelDialog({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog className="travel-info" aria-labelledby="travel-title" ref={dialog} onClose={close}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <article>
        <button className="travel-close" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <h2 id="travel-title">{title}</h2>
        {children}
      </article>
    </dialog>
  );
}
