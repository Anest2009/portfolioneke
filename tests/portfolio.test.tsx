import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { referenceProjects, technologies } from '../src/data/reference';
import activity from '../src/data/activity.json';
import { certifications, experiences } from '../src/data/portfolio';

function render(path: string) {
  return renderToStaticMarkup(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

test('the travel concepts render as standalone pages', () => {
  for (const path of ['/design-work/rove', '/design-work/valle']) {
    const page = render(path);
    assert.doesNotMatch(page, /class="portfolio"|Page not found/);
    assert.match(page, /aria-label="Open menu"/);
    for (const [, src] of page.matchAll(/src="([^"]+)"/g)) {
      assert.ok(existsSync(`public${src}`), `Missing photo: ${src}`);
    }
  }
  const rove = render('/design-work/rove');
  assert.match(rove, /type="search"/);
  assert.equal((rove.match(/class="rove-trip"/g) || []).length, 8);
  assert.match(render('/design-work/valle'), /View itinerary/);
});

test('all portfolio routes render complete, accessible content with local assets', () => {
  const home = render('/');
  const projects = render('/projects');
  const designWork = render('/design-work');
  const experience = render('/experience');
  const contact = render('/contact');

  const projectOrder = ['sanamy', 'kohela', 'tendered', 'spira', 'american-capital', 'vorssaint', 'gjiroclassica', 'artcoffe', 'energy', 'nanochat', 'megafoni'];
  for (const page of [home, projects]) {
    const cards = [...page.matchAll(/class="reference-project project-([^"]+)"/g)];
    assert.deepEqual(cards.map(card => card[1]), projectOrder);
  }
  assert.doesNotMatch(projects, /free time design work|design-frame|dribbble\.com|solara\./i);
  assert.match(designWork, /<h1>Design Work<\/h1>/);
  const designs = [...designWork.matchAll(/src="\/portfolio\/([^"]+)\.webp"/g)];
  assert.deepEqual(designs.map(match => match[1]), [
    'forma', 'rove', 'valle', 'marea', 'alto-rail', 'tsuru', 'bliss-therapy', 'solara', 'anna-b', 'architectural-portfolio', 'developer-portfolio', 'gala-of-hope', 'red-house',
  ]);
  assert.match(designWork, /href="https:\/\/dribbble\.com\/shots\/28021619-Forma-Wearables-Dashboard"[^>]*><img src="\/portfolio\/forma\.webp"/);
  assert.match(designWork, /href="https:\/\/dribbble\.com\/shots\/28015970-Rove-Trip-Hero-Design"[^>]*><img src="\/portfolio\/rove\.webp"/);
  assert.match(designWork, /href="https:\/\/dribbble\.com\/shots\/28015971-Valle-Website-Design"[^>]*><img src="\/portfolio\/valle\.webp"/);
  assert.match(designWork, /href="https:\/\/blisstherapy\.ai\/ai-twin"[^>]*><img src="\/portfolio\/bliss-therapy\.webp"/);
  assert.match(designWork, /href="https:\/\/dribbble\.com\/shots\/27928380-Solara-Trip-Planner"[^>]*><img src="\/portfolio\/solara\.webp"/);
  const shots = [...designWork.matchAll(/href="https:\/\/dribbble\.com\/shots\/(\d+)-/g)];
  assert.equal(shots.length, 12);
  assert.deepEqual(shots.slice(0, 6).map(shot => shot[1]), ['28021619', '28015970', '28015971', '28015950', '28015952', '28015955']);
  assert.equal((experience.match(/class="contribution"/g) || []).length, experiences.length);
  for (const item of experiences) assert.ok(experience.includes(item.company.replaceAll('&', '&amp;').replaceAll("'", '&#x27;')));
  for (const item of certifications) assert.ok(experience.includes(item.issuer));
  assert.equal((home.match(/class="tech-chip"/g) || []).length, technologies.length);
  assert.ok(contact.includes('action="https://formsubmit.co/ajax/anestpetollari44@gmail.com"'));
  assert.ok(contact.includes('name="_template" value="table"'));
  assert.match(contact, /type="email" name="email"/);
  assert.equal((contact.match(/required=""/g) || []).length, 3);
  assert.match(render('/missing'), /Page not found/);

  for (const html of [home, projects, designWork, experience, contact]) {
    assert.match(html, /id="main"/);
    assert.match(html, /Anest/);
    assert.doesNotMatch(html, /Samiran|Sam721166|samirande_|sam\.de\.721166|timmo\.co|Excalidraw|Guillermo|7506/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.match(html, /href="\/design-work"[^>]*>Design Work<\/a>/);
    assert.match(html, /Switch to dark mode/);
    assert.doesNotMatch(html, /href="\/(?:blogs|books|favourites)"/);
    for (const [, src] of html.matchAll(/src="([^"]+)"/g)) {
      assert.ok(src.startsWith('/') && existsSync(`public${src}`), `Missing local image: ${src}`);
    }
    for (const [, href] of html.matchAll(/href="(\/[^"#]*)"/g)) {
      if (href.startsWith('/reference/') || href.startsWith('/portfolio/')) {
        assert.ok(existsSync(`public${href}`), `Missing asset: ${href}`);
      } else {
        assert.ok(['/', '/projects', '/design-work', '/experience', '/contact'].includes(href), `Broken route: ${href}`);
      }
    }
  }

  for (const project of referenceProjects) {
    if (project.url) assert.equal(new URL(project.url).protocol, 'https:');
    if (project.image) assert.ok(existsSync(`public${project.image}`));
  }
  for (const font of ['inter', 'inter-italic', 'instrument-serif']) {
    assert.equal(readFileSync(`public/reference/${font}.woff2`).subarray(0, 4).toString(), 'wOF2');
  }
  assert.equal(activity.reduce((sum, day) => sum + day.count, 0), 1751);
  assert.ok(readFileSync('src/pages/Contact.tsx', 'utf8').includes('mailto:anestpetollari44@gmail.com'));
  assert.match(home, /calendar.app.google/);
  const bookingUrl = 'https://calendar.app.google/kMgMeeiYA9ZdVd4f9';
  for (const page of [home, projects, designWork, experience]) {
    assert.equal((page.match(/class="talk-section"/g) || []).length, 1);
    assert.match(page, /Scrolled Too Far/);
    assert.ok(page.includes(`class="pill-button" href="${bookingUrl}" target="_blank"`));
  }
  assert.ok(home.includes(`href="${bookingUrl}" target="_blank" rel="noreferrer" aria-label="Book a call"`));
  assert.doesNotMatch(home, /href="\/contact"/);
  assert.equal(new Set(activity.map(day => day.date)).size, activity.length);
  assert.ok(activity.every(day => day.level >= 0 && day.level <= 4));
  assert.ok(activity.length >= 365);
});
