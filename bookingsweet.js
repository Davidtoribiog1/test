function createSprinkles() {
    const container = document.getElementById('sprinkles-container');
    const colors = ['#FF85A2', '#A2F2E8', '#FFF44F', '#85D3FF', '#6B4226'];
    
    for (let i = 0; i < 30; i++) {
        const sprinkle = document.createElement('div');
        sprinkle.className = 'sprinkle';
        
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        sprinkle.style.width = `${size}px`;
        sprinkle.style.height = `${size}px`;
        sprinkle.style.backgroundColor = color;
        sprinkle.style.left = `${left}vw`;
        sprinkle.style.top = '-20px';
        sprinkle.style.animation = `fall ${duration}s linear ${delay}s infinite`;
        
        container.appendChild(sprinkle);
    }
}

// Package data (same as packages page) - renamed from 'packages' to 'allPackages'
const allPackages = {
    'Sweet Bites': {
        category: 'Ice Cream',
        price: 350,
        icon: '🍦',
        features: [
            'Unlimited For 1.5 Hours',
            '1 Ice Cream Flavor',
            '6 Toppings',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up To 30 Guests'
        ],
        maxGuests: 30
    },
    'Sweetie': {
        category: 'Ice Cream',
        price: 399,
        icon: '🍨',
        features: [
            'Unlimited For 1.5 Hours',
            '1 Ice Cream Flavor',
            '6 Toppings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up To 40 Guests'
        ],
        maxGuests: 40
    },
    'Sweet Dreams': {
        category: 'Ice Cream',
        price: 599,
        icon: '🍧',
        features: [
            'Unlimited For 2 Hours',
            '2 Ice Cream Flavors',
            '6 Toppings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up To 50 Guests'
        ],
        maxGuests: 50
    },
    'Ultimate Sweet Party': {
        category: 'Ice Cream',
        price: 599,
        icon: '🍦🍨',
        features: [
            'Unlimited For 2 Hours',
            '2 Ice Cream Flavors',
            '6 Toppings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up To 70 Guests'
        ],
        maxGuests: 70
    },
    'Hot Diggity Dogs': {
        category: 'Hot Dogs',
        price: 485,
        icon: '🌭',
        features: [
            'Unlimited For 1.5 Hours',
            '6 Toppings',
            'Different Dressings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up to 50 Guests'
        ],
        maxGuests: 50
    },
    'Sugar Rush Bundle': {
        category: 'Hot Dogs',
        price: 775,
        icon: '🎪',
        features: [
            'Unlimited For 2 Hours',
            '6 Toppings',
            'Different Dressings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up to 75 Guests'
        ],
        maxGuests: 75
    },
    'The Big Dog Bash': {
        category: 'Hot Dogs',
        price: 990,
        icon: '🍖',
        features: [
            'Unlimited For 2.5 Hours',
            '6 Toppings',
            'Different Dressings',
            'Utensils Included',
            'Personalized Cart Setup',
            'Umbrella Of Your Choice',
            'Up to 100 Guests'
        ],
        maxGuests: 100
    },
    'Classic Burger Bar': {
        category: 'Burgers',
        price: 199,
        icon: '🍔',
        features: [
            '3 Burger Varieties',
            '1 Hour Service',
            'Up to 25 Guests',
            'Basic Cart Setup',
            'Condiment Station'
        ],
        maxGuests: 25
    },
    'Deluxe Burger Feast': {
        category: 'Burgers',
        price: 399,
        icon: '🍟',
        features: [
            '5 Burger Varieties',
            '1.5 Hours Service',
            'Up to 50 Guests',
            'Themed Decorations',
            'Side of Fries',
            'Premium Toppings Bar'
        ],
        maxGuests: 50
    },
    'Gourmet Burger Experience': {
        category: 'Burgers',
        price: 599,
        icon: '🥓',
        features: [
            '7 Gourmet Burgers',
            '2 Hours Service',
            'Up to 80 Guests',
            'Themed Decorations',
            'Custom Toppings Bar',
            'Premium Servingware',
            'LED Cart Lighting'
        ],
        maxGuests: 80
    },
    'Ultimate Burger Party': {
        category: 'Burgers',
        price: 999,
        icon: '✨',
        features: [
            '10+ Burger Creations',
            '3 Hours Service',
            'Up to 150 Guests',
            'Full Theme Design',
            'Interactive Grilling Station',
            'Professional Chef',
            'Custom Condiment Bar',
            'Photo Booth Backdrop'
        ],
        maxGuests: 150
    },
    'Sweet & Simple Pancakes': {
        category: 'Mini Pancakes',
        price: 199,
        icon: '🥞',
        features: [
            'Classic Mini Pancakes',
            '1 Hour Service',
            'Up to 25 Guests',
            '3 Topping Options',
            'Paper Servingware'
        ],
        maxGuests: 25
    },
    'Berry Delight Pancakes': {
        category: 'Mini Pancakes',
        price: 399,
        icon: '🍓',
        features: [
            'Mini Pancakes + Waffles',
            '1.5 Hours Service',
            'Up to 50 Guests',
            'Berry Toppings Bar',
            '2 Syrup Flavors',
            'Whipped Cream Station'
        ],
        maxGuests: 50
    },
    'Pancake Carnival': {
        category: 'Mini Pancakes',
        price: 599,
        icon: '🎪',
        features: [
            '5 Pancake Varieties',
            '2 Hours Service',
            'Up to 80 Guests',
            'Themed Decorations',
            'Custom Toppings Bar',
            'Premium Servingware',
            'LED Cart Lighting'
        ],
        maxGuests: 80
    },
    'Ultimate Pancake Party': {
        category: 'Mini Pancakes',
        price: 999,
        icon: '✨',
        features: [
            '8+ Pancake Creations',
            '3 Hours Service',
            'Up to 150 Guests',
            'Full Theme Design',
            'Interactive Griddle Station',
            'Professional Chef',
            'Custom Syrup Bar',
            'Photo Booth Backdrop'
        ],
        maxGuests: 150
    }
};

let selectedPackage = null;

// NEW: Function to show all packages modal
function showAllPackages() {
    // Create modal/overlay for package selection
    const packageModal = document.createElement('div');
    packageModal.id = 'packageModal';
    packageModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 2rem;
        overflow-y: auto;
        animation: fadeIn 0.3s ease-out;
    `;
    
    // Add fade in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 20px;
        padding: 2rem;
        max-width: 1200px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideUp 0.3s ease-out;
        position: relative;
    `;
    
    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--primary-pink);
        cursor: pointer;
        z-index: 10;
    `;
    closeBtn.onclick = function() {
        document.body.removeChild(packageModal);
    };
    
    // Create title
    const title = document.createElement('h2');
    title.textContent = 'Choose Your Perfect Package';
    title.style.cssText = `
        text-align: center;
        font-size: 2.5rem;
        margin-bottom: 2rem;
        color: var(--chocolate);
    `;
    
    // Create container for all packages
    const packagesContainer = document.createElement('div');
    packagesContainer.style.cssText = `
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
        margin-top: 1rem;
    `;
    
    // Add all packages to the modal
    Object.entries(allPackages).forEach(([packageName, packageData]) => {
        const packageCard = document.createElement('div');
        packageCard.className = 'package-modal-card';
        packageCard.style.cssText = `
            background: white;
            border-radius: 15px;
            padding: 1.5rem;
            border: 2px solid ${getBorderColor(packageData.category)};
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
            cursor: pointer;
        `;
        
        packageCard.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <div style="font-size: 2rem;">${packageData.icon}</div>
                <div>
                    <h3 style="font-size: 1.3rem; color: var(--chocolate); margin: 0;">${packageName}</h3>
                    <div style="background: ${getCategoryColor(packageData.category)}; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; display: inline-block; margin-top: 0.25rem;">
                        ${packageData.category}
                    </div>
                </div>
            </div>
            <div style="font-size: 1.8rem; font-weight: bold; color: var(--primary-pink); margin-bottom: 1rem;">
                $${packageData.price} <span style="font-size: 0.9rem; color: #666;">/event</span>
            </div>
            <ul style="list-style: none; margin-bottom: 1.5rem; text-align: left;">
                ${packageData.features.slice(0, 4).map(feature => `
                    <li style="padding: 0.3rem 0; font-size: 0.9rem; display: flex; align-items: center; gap: 0.5rem;">
                        <i class="fas fa-check" style="color: var(--primary-pink);"></i> ${feature}
                    </li>
                `).join('')}
                ${packageData.features.length > 4 ? `<li style="color: var(--primary-pink); font-weight: 600;">+ ${packageData.features.length - 4} more features</li>` : ''}
            </ul>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="font-size: 0.9rem; color: #666;">
                    <i class="fas fa-users"></i> Up to ${packageData.maxGuests} guests
                </div>
                <button class="select-package-btn" style="padding: 0.5rem 1.5rem; background: var(--primary-pink); color: white; border: none; border-radius: 20px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                    Select
                </button>
            </div>
        `;
        
        // Add hover effect
        packageCard.onmouseenter = function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        };
        
        packageCard.onmouseleave = function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        };
        
        // Add click event to select button
        const selectBtn = packageCard.querySelector('.select-package-btn');
        selectBtn.onclick = function(e) {
            e.stopPropagation();
            selectPackage(packageName); // Use existing selectPackage function
            document.body.removeChild(packageModal);
        };
        
        // Also make the whole card clickable
        packageCard.onclick = function() {
            selectPackage(packageName); // Use existing selectPackage function
            document.body.removeChild(packageModal);
        };
        
        packagesContainer.appendChild(packageCard);
    });
    
    // Add filter tabs
    const filterTabs = document.createElement('div');
    filterTabs.style.cssText = `
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-bottom: 2rem;
        flex-wrap: wrap;
    `;
    
    const categories = ['All', 'Ice Cream', 'Hot Dogs', 'Burgers', 'Mini Pancakes'];
    categories.forEach(category => {
        const tab = document.createElement('button');
        tab.textContent = category;
        tab.style.cssText = `
            padding: 0.75rem 1.5rem;
            border: 2px solid var(--primary-pink);
            background: ${category === 'All' ? 'var(--primary-pink)' : 'white'};
            color: ${category === 'All' ? 'white' : 'var(--primary-pink)'};
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s;
        `;
        
        tab.onclick = function() {
            // Update active tab
            filterTabs.querySelectorAll('button').forEach(btn => {
                btn.style.background = 'white';
                btn.style.color = 'var(--primary-pink)';
            });
            this.style.background = 'var(--primary-pink)';
            this.style.color = 'white';
            
            // Filter packages
            filterPackages(category);
        };
        
        filterTabs.appendChild(tab);
    });
    
    // Add search input
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        margin-bottom: 2rem;
        max-width: 500px;
        margin: 0 auto 2rem auto;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search packages...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 1rem 1.5rem;
        border: 2px solid #ddd;
        border-radius: 25px;
        font-size: 1rem;
        transition: all 0.3s;
    `;
    
    searchInput.oninput = function() {
        filterPackagesBySearch(this.value);
    };
    
    searchContainer.appendChild(searchInput);
    
    // Assemble modal
    modalContent.appendChild(closeBtn);
    modalContent.appendChild(title);
    modalContent.appendChild(searchContainer);
    modalContent.appendChild(filterTabs);
    modalContent.appendChild(packagesContainer);
    packageModal.appendChild(modalContent);
    
    // Add to body
    document.body.appendChild(packageModal);
    
    // Close modal when clicking outside
    packageModal.onclick = function(e) {
        if (e.target === packageModal) {
            document.body.removeChild(packageModal);
        }
    };
    
    // Add Escape key support
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            document.body.removeChild(packageModal);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
    
    // Filter functions
    function filterPackages(category) {
        const cards = packagesContainer.querySelectorAll('.package-modal-card');
        cards.forEach(card => {
            const packageName = card.querySelector('h3').textContent;
            const packageData = allPackages[packageName];
            
            if (category === 'All' || packageData.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    function filterPackagesBySearch(searchTerm) {
        const cards = packagesContainer.querySelectorAll('.package-modal-card');
        searchTerm = searchTerm.toLowerCase();
        
        cards.forEach(card => {
            const packageName = card.querySelector('h3').textContent.toLowerCase();
            const category = card.querySelector('div > div > div').textContent.toLowerCase();
            const features = Array.from(card.querySelectorAll('li')).map(li => li.textContent.toLowerCase());
            
            const matchesSearch = packageName.includes(searchTerm) || 
                                 category.includes(searchTerm) ||
                                 features.some(feature => feature.includes(searchTerm));
            
            if (searchTerm === '' || matchesSearch) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// Helper functions for colors
function getBorderColor(category) {
    const colors = {
        'Ice Cream': '#FF85A2',
        'Hot Dogs': '#85D3FF',
        'Burgers': '#FFD166',
        'Mini Pancakes': '#B28BFF'
    };
    return colors[category] || '#FF85A2';
}

function getCategoryColor(category) {
    const colors = {
        'Ice Cream': '#FF85A2',
        'Hot Dogs': '#85D3FF',
        'Burgers': '#FFD166',
        'Mini Pancakes': '#B28BFF'
    };
    return colors[category] || '#FF85A2';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('eventDate').min = today;
    
    // Set default date to 2 weeks from now
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 14);
    document.getElementById('eventDate').value = defaultDate.toISOString().split('T')[0];
    
    // Load selected package from multiple sources
    loadSelectedPackage();
    
    // Initialize event listeners
    initEventListeners();
});

function loadSelectedPackage() {
    let packageName = null;
    
    // 1. Try to get from URL parameter first
    const urlParams = new URLSearchParams(window.location.search);
    const packageParam = urlParams.get('package');
    if (packageParam) {
        packageName = decodeURIComponent(packageParam);
        console.log('Loaded package from URL:', packageName);
    }
    
    // 2. Try localStorage
    if (!packageName) {
        try {
            const storedPackage = localStorage.getItem('selectedPackage');
            if (storedPackage) {
                const packageData = JSON.parse(storedPackage);
                packageName = packageData.name;
                console.log('Loaded package from localStorage:', packageName);
            }
        } catch (e) {
            console.error('Error reading localStorage:', e);
        }
    }
    
    // 3. Try sessionStorage
    if (!packageName) {
        try {
            const storedPackage = sessionStorage.getItem('selectedPackage');
            if (storedPackage) {
                const packageData = JSON.parse(storedPackage);
                packageName = packageData.name;
                console.log('Loaded package from sessionStorage:', packageName);
            }
        } catch (e) {
            console.error('Error reading sessionStorage:', e);
        }
    }
    
    // 4. Try cookies
    if (!packageName) {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            cookie = cookie.trim();
            if (cookie.startsWith('selectedPackage=')) {
                try {
                    const packageData = JSON.parse(decodeURIComponent(cookie.substring(16)));
                    packageName = packageData.name;
                    console.log('Loaded package from cookie:', packageName);
                    break;
                } catch (e) {
                    console.error('Error reading cookie:', e);
                }
            }
        }
    }
    
    // If we found a package name, select it
    if (packageName && allPackages[packageName]) {
        selectPackage(packageName);
    } else {
        // No package selected, show message
        document.getElementById('selectedPackageName').textContent = 'No Package Selected';
        document.getElementById('selectedPackagePrice').textContent = 'Select a Package';
        document.getElementById('selectedPackageBanner').style.background = '#f0f0f0';
        document.getElementById('selectedPackageBanner').style.color = '#666';
        
        // Update summary
        updateBookingSummary();
    }
}

function selectPackage(packageName) {
    selectedPackage = allPackages[packageName];
    if (!selectedPackage) {
        alert('Package not found. Please select a valid package.');
        return;
    }
    
    // Update banner
    document.getElementById('selectedPackageName').textContent = `${packageName} (${selectedPackage.category})`;
    document.getElementById('selectedPackagePrice').textContent = `$${selectedPackage.price}`;
    
    // Update features
    const featuresContainer = document.getElementById('selectedPackageFeatures');
    featuresContainer.innerHTML = '';
    selectedPackage.features.slice(0, 3).forEach(feature => {
        const badge = document.createElement('div');
        badge.className = 'feature-badge';
        badge.textContent = feature;
        featuresContainer.appendChild(badge);
    });
    
    // Update guest count to match package
    document.getElementById('guestCount').textContent = selectedPackage.maxGuests;
    document.getElementById('guests').value = selectedPackage.maxGuests;
    
    // Update summary
    updateBookingSummary();
    
    // Clear storage since we've loaded the package
    clearStorage();
}

function clearStorage() {
    // Clear package from storage after loading
    localStorage.removeItem('selectedPackage');
    sessionStorage.removeItem('selectedPackage');
    document.cookie = 'selectedPackage=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}

// Updated changePackage function to use showAllPackages
function changePackage() {
    showAllPackages();
}

function initEventListeners() {
    // Guest counter
    document.getElementById('increaseGuests').addEventListener('click', function() {
        let count = parseInt(document.getElementById('guestCount').textContent);
        const maxGuests = selectedPackage ? selectedPackage.maxGuests : 500;
        if (count < maxGuests) {
            count += 5;
            document.getElementById('guestCount').textContent = count;
            document.getElementById('guests').value = count;
            updateBookingSummary();
        }
    });

    package: selectedPackage ? {
    name: selectedPackage.name,
    category: selectedPackage.category,
    price: selectedPackage.price
} : null,
    
    document.getElementById('decreaseGuests').addEventListener('click', function() {
        let count = parseInt(document.getElementById('guestCount').textContent);
        if (count > 10) {
            count -= 5;
            document.getElementById('guestCount').textContent = count;
            document.getElementById('guests').value = count;
            updateBookingSummary();
        }
    });
    
    // Form submission
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitBooking();
    });
    
    // Modal close
    document.getElementById('closeModalBtn').addEventListener('click', function() {
        document.getElementById('bookingModal').classList.remove('active');
        // Reset form
        document.getElementById('bookingForm').reset();
        selectedPackage = null;
        loadSelectedPackage();
    });
    
    // Update summary when form changes
    document.querySelectorAll('#name, #email, #phone, #eventType, #eventDate').forEach(input => {
        input.addEventListener('change', updateBookingSummary);
    });
}

function updateBookingSummary() {
    const guests = parseInt(document.getElementById('guests').value);
    const eventType = document.getElementById('eventType').value;
    
    // Update summary display
    document.getElementById('summaryPackage').textContent = selectedPackage ? 
        `${selectedPackage.name} (${selectedPackage.category})` : 'Not selected';
    
    document.getElementById('summaryPrice').textContent = selectedPackage ? 
        `$${selectedPackage.price}` : '$0';
    
    document.getElementById('summaryGuests').textContent = guests;
    
    document.getElementById('summaryTotal').textContent = selectedPackage ? 
        `$${selectedPackage.price}` : '$0';
}

function submitBooking() {
    // Validation
    if (!validateForm()) {
        return;
    }
    
    // Create booking data
    const bookingData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        eventType: document.getElementById('eventType').value,
        eventDate: document.getElementById('eventDate').value,
        guests: document.getElementById('guests').value,
        location: document.getElementById('location').value,
        specialRequests: document.getElementById('specialRequests').value,
        package: selectedPackage ? {
            name: selectedPackage.name,
            category: selectedPackage.category,
            price: selectedPackage.price
        } : null,
        bookingId: 'SWEET' + Math.floor(100000 + Math.random() * 900000),
        timestamp: new Date().toISOString()
    };
    
    // Generate confirmation message
    document.getElementById('confirmationMessage').innerHTML = `
        Thank you, <strong>${bookingData.name}</strong>!<br>
        Your booking has been confirmed.
    `;
    
    document.getElementById('confirmationDetails').innerHTML = `
        Booking Reference: <strong>${bookingData.bookingId}</strong><br>
        Package: ${selectedPackage.name}<br>
        Date: ${new Date(bookingData.eventDate).toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        })}<br>
        We'll contact you within 24 hours to finalize details.
    `;
    
    // Show modal
    document.getElementById('bookingModal').classList.add('active');
    
    // In a real application, you would send this data to your server
    console.log('Booking submitted:', bookingData);
    
    // Optional: Save to localStorage for demo purposes
    try {
        const bookings = JSON.parse(localStorage.getItem('sweetCartBookings') || '[]');
        bookings.push(bookingData);
        localStorage.setItem('sweetCartBookings', JSON.stringify(bookings));
    } catch (e) {
        console.error('Error saving booking:', e);
    }
}

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const eventType = document.getElementById('eventType').value;
    const eventDate = document.getElementById('eventDate').value;
    
    // Basic validation
    if (!name) {
        alert('Please enter your name');
        document.getElementById('name').focus();
        return false;
    }
    
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        document.getElementById('email').focus();
        return false;
    }
    
    if (!phone || phone.length < 10) {
        alert('Please enter a valid phone number');
        document.getElementById('phone').focus();
        return false;
    }
    
    if (!eventType) {
        alert('Please select an event type');
        document.getElementById('eventType').focus();
        return false;
    }
    
    if (!eventDate) {
        alert('Please select an event date');
        document.getElementById('eventDate').focus();
        return false;
    }
    
    if (!selectedPackage) {
        alert('Please select a package first');
        showAllPackages(); // Use new function instead of redirecting
        return false;
    }
    
    return true;
}

// Add this function to send the booking confirmation email
async function sendBookingConfirmation(bookingData) {
    // EmailJS configuration (you'll need to set this up)
    const emailServiceID = 'YOUR_EMAILJS_SERVICE_ID'; // Replace with your service ID
    const emailTemplateID = 'YOUR_EMAILJS_TEMPLATE_ID'; // Replace with your template ID
    const emailUserID = 'YOUR_EMAILJS_USER_ID'; // Replace with your user ID
    
    try {
        // Format date for display
        const formattedDate = new Date(bookingData.eventDate).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Prepare email data
        const templateParams = {
            to_email: bookingData.email, // Customer email
            from_name: 'Sweet Cart Party',
            reply_to: 'hello@sweetcartparty.com', // Your business email
            booking_id: bookingData.bookingId,
            customer_name: bookingData.name,
            customer_email: bookingData.email,
            customer_phone: bookingData.phone,
            event_type: bookingData.eventType,
            event_date: formattedDate,
            event_location: bookingData.location,
            package_name: bookingData.package.name,
            package_category: bookingData.package.category,
            package_price: `$${bookingData.package.price}`,
            guests: bookingData.guests,
            special_requests: bookingData.specialRequests || 'None',
            total_amount: `$${bookingData.package.price}`,
            timestamp: new Date().toLocaleString(),
            invoice_number: bookingData.bookingId,
            invoice_date: new Date().toLocaleDateString()
        };
        
        // Send email using EmailJS
        if (window.emailjs && emailServiceID && emailTemplateID && emailUserID) {
            await emailjs.send(emailServiceID, emailTemplateID, templateParams, emailUserID);
            console.log('Confirmation email sent to customer:', bookingData.email);
            
            // Also send a copy to yourself
            const adminTemplateParams = {
                to_email: 'davinatorcorp@outlook.com', // Your email
                from_name: 'Sweet Cart Party Booking System',
                booking_id: bookingData.bookingId,
                customer_name: bookingData.name,
                customer_email: bookingData.email,
                customer_phone: bookingData.phone,
                event_type: bookingData.eventType,
                event_date: formattedDate,
                package_name: bookingData.package.name,
                package_price: `$${bookingData.package.price}`,
                guests: bookingData.guests,
                total_amount: `$${bookingData.package.price}`,
                message: `New booking received! Customer: ${bookingData.name}, Package: ${bookingData.package.name}, Total: $${bookingData.package.price}`
            };
            
            await emailjs.send(emailServiceID, 'admin_notification_template', adminTemplateParams, emailUserID);
            console.log('Notification email sent to admin');
        }
        
        return true;
    } catch (error) {
        console.error('Failed to send email:', error);
        return false;
    }
}

// Add this function to generate and send an invoice
function generateAndSendInvoice(bookingData) {
    // Create invoice HTML
    const invoiceHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
                .invoice-container { max-width: 800px; margin: 0 auto; padding: 20px; }
                .header { text-align: center; margin-bottom: 40px; }
                .company-name { color: #FF85A2; font-size: 2rem; font-weight: bold; margin: 0; }
                .company-tagline { color: #6B4226; margin: 5px 0 20px; }
                .invoice-title { color: #333; font-size: 1.5rem; margin: 30px 0; }
                .section { margin-bottom: 30px; }
                .section-title { background: #f5f5f5; padding: 10px; font-weight: bold; border-left: 4px solid #FF85A2; }
                .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
                .info-item { margin-bottom: 10px; }
                .info-label { font-weight: bold; color: #666; }
                .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .invoice-table th { background: #FF85A2; color: white; padding: 12px; text-align: left; }
                .invoice-table td { padding: 12px; border-bottom: 1px solid #ddd; }
                .invoice-table tr:last-child td { border-bottom: none; }
                .total-row { font-weight: bold; background: #f9f9f9; }
                .total-amount { color: #FF85A2; font-size: 1.2rem; }
                .footer { margin-top: 40px; text-align: center; color: #666; font-size: 0.9rem; border-top: 1px solid #eee; padding-top: 20px; }
            </style>
        </head>
        <body>
            <div class="invoice-container">
                <div class="header">
                    <h1 class="company-name">Sweet Cart Party</h1>
                    <p class="company-tagline">Mobile Dessert Bar & Snack Station</p>
                </div>
                
                <h2 class="invoice-title">INVOICE #${bookingData.bookingId}</h2>
                
                <div class="section">
                    <div class="info-grid">
                        <div>
                            <h3 class="section-title">Bill To</h3>
                            <div class="info-item">
                                <div class="info-label">Name:</div>
                                <div>${bookingData.name}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Email:</div>
                                <div>${bookingData.email}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Phone:</div>
                                <div>${bookingData.phone}</div>
                            </div>
                        </div>
                        <div>
                            <h3 class="section-title">Invoice Details</h3>
                            <div class="info-item">
                                <div class="info-label">Invoice Date:</div>
                                <div>${new Date().toLocaleDateString()}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Booking ID:</div>
                                <div>${bookingData.bookingId}</div>
                            </div>
                            <div class="info-item">
                                <div class="info-label">Event Date:</div>
                                <div>${new Date(bookingData.eventDate).toLocaleDateString()}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="section">
                    <h3 class="section-title">Event Details</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <div class="info-label">Event Type:</div>
                            <div>${bookingData.eventType}</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Location:</div>
                            <div>${bookingData.location || 'To be confirmed'}</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Number of Guests:</div>
                            <div>${bookingData.guests}</div>
                        </div>
                    </div>
                </div>
                
                <div class="section">
                    <h3 class="section-title">Package Details</h3>
                    <table class="invoice-table">
                        <thead>
                            <tr>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${bookingData.package.name}</td>
                                <td>${bookingData.package.category}</td>
                                <td>$${bookingData.package.price}</td>
                            </tr>
                            <tr class="total-row">
                                <td colspan="2" style="text-align: right;"><strong>Total Amount:</strong></td>
                                <td class="total-amount">$${bookingData.package.price}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div class="section">
                    <h3 class="section-title">Special Requests</h3>
                    <p>${bookingData.specialRequests || 'No special requests'}</p>
                </div>
                
                <div class="section">
                    <h3 class="section-title">Payment Information</h3>
                    <p>Payment is due upon service delivery. We accept cash, credit cards, and electronic transfers.</p>
                    <p><strong>Payment Instructions:</strong> We will contact you within 24 hours to arrange payment details.</p>
                </div>
                
                <div class="footer">
                    <p>Thank you for choosing Sweet Cart Party!</p>
                    <p>Phone: (555) SWEET-123 | Email: hello@sweetcartparty.com</p>
                    <p>This is an automatically generated invoice. Please contact us with any questions.</p>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Convert HTML to PDF (using jsPDF and html2canvas libraries)
    if (window.jspdf && window.html2canvas) {
        const doc = new window.jspdf.jsPDF('p', 'mm', 'a4');
        
        // Generate PDF from HTML
        html2canvas(document.createElement('div')).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 190; // mm
            const pageHeight = 297; // mm
            const imgHeight = canvas.height * imgWidth / canvas.width;
            
            doc.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
            doc.save(`Invoice_${bookingData.bookingId}.pdf`);
            
            console.log('PDF invoice generated');
        }).catch(error => {
            console.error('Error generating PDF:', error);
            // Fallback: download HTML as file
            downloadHTMLInvoice(invoiceHTML, bookingData.bookingId);
        });
    } else {
        // Fallback: download HTML as file
        downloadHTMLInvoice(invoiceHTML, bookingData.bookingId);
    }
    
    return invoiceHTML;
}

// Helper function to download HTML invoice
function downloadHTMLInvoice(html, bookingId) {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${bookingId}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Add this function to save booking data to Google Sheets (alternative to email)
async function saveToGoogleSheet(bookingData) {
    // Google Apps Script Web App URL
    const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL'; // Replace with your Google Apps Script URL
    
    const formData = new FormData();
    formData.append('bookingId', bookingData.bookingId);
    formData.append('name', bookingData.name);
    formData.append('email', bookingData.email);
    formData.append('phone', bookingData.phone);
    formData.append('eventType', bookingData.eventType);
    formData.append('eventDate', bookingData.eventDate);
    formData.append('guests', bookingData.guests);
    formData.append('location', bookingData.location);
    formData.append('specialRequests', bookingData.specialRequests || '');
    formData.append('packageName', bookingData.package.name);
    formData.append('packageCategory', bookingData.package.category);
    formData.append('packagePrice', bookingData.package.price);
    formData.append('timestamp', new Date().toISOString());
    
    try {
        const response = await fetch(scriptURL, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            console.log('Booking saved to Google Sheet');
            return true;
        } else {
            console.error('Failed to save to Google Sheet');
            return false;
        }
    } catch (error) {
        console.error('Error saving to Google Sheet:', error);
        return false;
    }
}

// Update the submitBooking function to include email sending
async function submitBooking() {
    // Validation
    if (!validateForm()) {
        return;
    }
    
    // Create booking data
    const bookingData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        eventType: document.getElementById('eventType').value,
        eventDate: document.getElementById('eventDate').value,
        guests: document.getElementById('guests').value,
        location: document.getElementById('location').value,
        specialRequests: document.getElementById('specialRequests').value,
        package: selectedPackage ? {
            name: selectedPackage.name,
            category: selectedPackage.category,
            price: selectedPackage.price
        } : null,
        bookingId: 'SWEET' + Math.floor(100000 + Math.random() * 900000),
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = document.querySelector('#bookingForm button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    try {
        // Send booking confirmation email
        const emailSent = await sendBookingConfirmation(bookingData);
        
        // Generate and send invoice
        generateAndSendInvoice(bookingData);
        
        // Optionally save to Google Sheets
        await saveToGoogleSheet(bookingData);
        
        // Generate confirmation message
        document.getElementById('confirmationMessage').innerHTML = `
            Thank you, <strong>${bookingData.name}</strong>!<br>
            Your booking has been confirmed.
        `;
        
        document.getElementById('confirmationDetails').innerHTML = `
            Booking Reference: <strong>${bookingData.bookingId}</strong><br>
            Package: ${selectedPackage.name}<br>
            Date: ${new Date(bookingData.eventDate).toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            })}<br>
            ${emailSent ? 'A confirmation email with invoice has been sent to your email address.' : 'Please check your email for confirmation (if not received, check spam folder).'}<br>
            We'll contact you within 24 hours to finalize details.
        `;
        
        // Show modal
        document.getElementById('bookingModal').classList.add('active');
        
        // In a real application, you would send this data to your server
        console.log('Booking submitted:', bookingData);
        
        // Save to localStorage for demo purposes
        try {
            const bookings = JSON.parse(localStorage.getItem('sweetCartBookings') || '[]');
            bookings.push(bookingData);
            localStorage.setItem('sweetCartBookings', JSON.stringify(bookings));
        } catch (e) {
            console.error('Error saving booking:', e);
        }
        
    } catch (error) {
        console.error('Error processing booking:', error);
        
        // Still show success message even if email fails
        document.getElementById('confirmationMessage').innerHTML = `
            Thank you, <strong>${bookingData.name}</strong>!<br>
            Your booking has been received.
        `;
        
        document.getElementById('confirmationDetails').innerHTML = `
            Booking Reference: <strong>${bookingData.bookingId}</strong><br>
            Package: ${selectedPackage.name}<br>
            Date: ${new Date(bookingData.eventDate).toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
            })}<br>
            Please save your booking reference. We'll contact you within 24 hours.
        `;
        
        document.getElementById('bookingModal').classList.add('active');
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
}

