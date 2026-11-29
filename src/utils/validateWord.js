const API_URL = 'https://word-api-hmlg.vercel.app/api/validate';

export async function validateWord(word) {
    const response = await fetch(`${API_URL}?word=${encodeURIComponent(word)}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    return data.exists;
}