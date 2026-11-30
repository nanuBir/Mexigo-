import { plans } from './plans';
export function PlansPage() {
  return (
    <section className="page">
      <h1>Plans</h1>
      <p className="mute">Preview only. Billing is not active yet, so every feature in this version is free.</p>
      {plans.map(p => (
        <article className="plan" key={p.id}>
          <header><h2>{p.name}</h2><strong>{p.priceInr ? `Rs ${p.priceInr} / month` : 'Free'}</strong></header>
          <p className="mute">{p.devices} {p.devices > 1 ? 'devices' : 'device'}</p>
          <ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}
