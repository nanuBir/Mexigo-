import { normalizeBluetoothUuid } from '../src/adapters/printing/webBluetoothAdapter'
const base='-0000-1000-8000-00805f9b34fb'
if(normalizeBluetoothUuid('FFE0')!==`0000ffe0${base}`) throw new Error('16-bit UUID normalization failed')
if(normalizeBluetoothUuid('12345678')!==`12345678${base}`) throw new Error('32-bit UUID normalization failed')
const full='12345678-1234-5678-1234-567812345678'
if(normalizeBluetoothUuid(full)!==full) throw new Error('Full UUID should remain unchanged')
let invalid=false;try{normalizeBluetoothUuid('xyz')}catch{invalid=true}
if(!invalid)throw new Error('Invalid UUID should throw')
console.log('Bluetooth UUID tests: 4 assertions passed')
