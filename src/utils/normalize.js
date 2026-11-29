export function normalize(text) { 
    return text.toLowerCase().normalize('NFD').replace(/[\u0301\u0308]/g, '').normalize('NFC');
}