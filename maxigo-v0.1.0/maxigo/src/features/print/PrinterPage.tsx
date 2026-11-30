export function PrinterPage() {
  const rows = [['Bluetooth', 'Pair a thermal printer'], ['USB', 'Cable connection'], ['Network (LAN)', 'Wi-Fi or Ethernet printer']];
  return (
    <section className="page">
      <h1>Printer</h1>
      <p className="mute">No printer connected. Export a PDF or PNG from Create for now. Direct printing arrives in a later version.</p>
      <ul className="rows">{rows.map(([a, b]) => <li key={a}><div><b>{a}</b><span>{b}</span></div><em>Coming soon</em></li>)}</ul>
      <h2>Calibration</h2>
      <p className="mute">A short test label will measure your printer and roll once, then every template prints aligned.</p>
    </section>
  );
}
