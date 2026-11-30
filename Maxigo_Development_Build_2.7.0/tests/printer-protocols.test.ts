import { makeTspl, makeZpl, makeEpl, makeEscPos, generateCommand } from '../src/adapters/printing/protocols'
const base = { widthMm: 50, heightMm: 25, text: 'TEST LABEL', barcode: '123456789', copies: 2, gapMm: 2, density: 8 }
function assert(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message) }
assert(makeTspl(base).includes('SIZE 50 mm,25 mm'), 'TSPL dimensions missing')
assert(makeTspl(base).includes('PRINT 2,1'), 'TSPL copies missing')
assert(makeTspl({ ...base, text: 'Bad\r\nTEXT' }).includes('Bad TEXT'), 'TSPL text must be newline sanitized')
assert(makeZpl(base).includes('^PW400'), 'ZPL width conversion expected at nominal 203 dpi')
assert(makeZpl(base).includes('^PQ2'), 'ZPL copies missing')
assert(makeEpl(base).startsWith('N\r\nq400'), 'EPL header/width missing')
assert(makeEscPos(base).startsWith('\x1B@'), 'ESC/POS initialize command missing')
assert(generateCommand('zpl', base).includes('^XA'), 'Protocol dispatcher failed')
assert(makeTspl({ ...base, copies: 0 }).includes('PRINT 1,1'), 'Copies should be clamped to minimum one')
console.log('Printer protocol sample tests: 9 assertions passed')
