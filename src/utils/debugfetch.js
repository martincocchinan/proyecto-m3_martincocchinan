// REVISAR

// USO
/**
 * import { debugFetch } from './utils/debugFetch.js';

const data = await debugFetch('https://jsonplaceholder.typicode.com/todos/1');

 */


export async function debugFetch(url, options = {}) {
    console.group(`🔍 Fetch: ${url}`);
    console.log('Options:', options);

    try {
        console.time('Request duration');
        const response = await fetch(url, options);
        console.timeEnd('Request duration');

        console.log('Status:', response.status, response.statusText);
        console.log('OK:', response.ok);
        console.log('Headers:', Object.fromEntries(response.headers));

        if (!response.ok) {
            console.error('❌ Response not OK');
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        console.log('✅ Data:', data);
        console.groupEnd();

        return data;
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.groupEnd();
        throw error;
    }
}