async function testLogin() {
  try {
    const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@lensify.co',
        password: 'admin123'
      })
    });
    const data = await response.json();
    if (response.ok) {
      console.log('Login successful:', data.user);
    } else {
      console.log('Login failed:', data);
    }
  } catch (error) {
    console.error('Fetch failed:', error.message);
  }
}

testLogin();
