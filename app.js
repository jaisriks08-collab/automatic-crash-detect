function scrollToShowcase() {
    document.getElementById('showcase').scrollIntoView({ behavior: 'smooth' });
}

async function startGeneration() {
    const btn = document.querySelector('.btn-generate');
    const overlay = document.getElementById('loading-overlay');
    const resultCard = document.getElementById('result-card');
    
    // UI Loading State
    btn.disabled = true;
    btn.innerText = 'Neural Network Synthesis...';
    overlay.classList.remove('hide');
    resultCard.style.opacity = '0.4';

    const gender = document.getElementById('demo-gender').value;
    const season = document.getElementById('demo-season').value;
    const clothing = document.getElementById('demo-type').value;

    try {
        // Attempt to fetch from the local Flask Backend
        const response = await fetch('http://127.0.0.1:5000/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                gender: gender,
                season: season,
                clothing: clothing
            })
        });

        let data = {};
        if(response.ok) {
            data = await response.json();
        } else {
            throw new Error('Fallback to mock data');
        }

        // Apply Data
        populateCard(data, gender, season, clothing);

    } catch (error) {
        // Fallback Mock Data if Flask server is not running
        setTimeout(() => {
            const mockData = {
                fabric: 'Premium Silk Blend / Recycled Polyester',
                price: '$45 - $60 / meter',
                meters_required: '2.5 - 3 Meters',
                image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400' // Placeholder High Fashion Image
            };
            populateCard(mockData, gender, season, clothing);
        }, 3000); // Fake 3 second networking delay for effect
        return; // Exit early since we handle it in timeout
    }
}

function populateCard(data, gender, season, clothing) {
    const btn = document.querySelector('.btn-generate');
    const overlay = document.getElementById('loading-overlay');
    const resultCard = document.getElementById('result-card');

    document.getElementById('res-fabric').innerText = data.fabric || 'Unknown';
    document.getElementById('res-price').innerText = data.price || 'Unknown';
    document.getElementById('res-meters').innerText = data.meters_required || 'Unknown';
    
    const formattedTitle = `${season.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('/')} ${clothing.charAt(0).toUpperCase() + clothing.slice(1)}`;
    document.getElementById('result-title').innerText = formattedTitle;

    // Remove placeholder text and insert image if we had one
    const placeholder = document.getElementById('design-image');
    placeholder.style.background = 'url("https://images.unsplash.com/photo-1539109136881-3be0616acf4b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=400&w=400") center/cover';
    placeholder.innerText = '';

    // Restore UI State
    btn.disabled = false;
    btn.innerText = 'Initialize AI Engine';
    overlay.classList.add('hide');
    resultCard.style.opacity = '1';

    // Tiny trigger animation
    resultCard.classList.remove('fade-in');
    void resultCard.offsetWidth; // trigger reflow
    resultCard.classList.add('fade-in');
}
