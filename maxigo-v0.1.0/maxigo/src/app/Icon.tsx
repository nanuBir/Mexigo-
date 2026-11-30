const P: Record<string, string> = {
  menu: 'M12 5v.01M12 12v.01M12 19v.01', home: 'M3 11l9-8 9 8M5 10v10h14V10', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  plus: 'M12 5v14M5 12h14', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', printer: 'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',
  bt: 'M7 7l10 10-5 5V2l5 5L7 17', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
};
export const Icon = ({ n }: { n: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={n === 'menu' ? 3 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={P[n]} /></svg>
);
