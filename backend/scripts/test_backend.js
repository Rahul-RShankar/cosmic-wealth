async function testFetch(username) {
    try {
        console.log(`Testing fetch for user: ${username}`);
        const res = await fetch(`http://localhost:3001/api/users/${username}/repos`);
        const data = await res.json();
        console.log('Status:', res.status);
        if (Array.isArray(data)) {
            console.log('Data count:', data.length);
        } else {
            console.log('Error Data:', data);
        }
    } catch (err) {
        console.error('Fetch Error:', err);
    }
}

async function runTests() {
    // Test exact match
    await testFetch('Rahul-RShankar');
    // Test lowercase match if db is case-sensitive
    await testFetch('rahul-rshankar');
}

runTests();
