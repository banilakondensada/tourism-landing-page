// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
      ? '<i class="fas fa-times"></i>' 
      : '<i class="fas fa-bars"></i>';
  });

  // Close mobile menu when clicking on a link
  const navLinks = mainNav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

// Header scroll effect
const header = document.getElementById('header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Testimonials Slider
const testimonialsTrack = document.getElementById('testimonialsTrack');
const sliderNav = document.getElementById('sliderNav');

if (testimonialsTrack && sliderNav) {
  const sliderDots = document.querySelectorAll('.slider-dot');
  let currentSlide = 0;
  let autoSlideInterval;
  
  function showSlide(index) {
    testimonialsTrack.style.transform = `translateX(-${index * 100}%)`;
    
    // Update active dot
    sliderDots.forEach(dot => dot.classList.remove('active'));
    sliderDots[index].classList.add('active');
    
    currentSlide = index;
  }
  
  // Add click events to dots
  sliderDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'));
      showSlide(index);
      resetAutoSlide();
    });
  });
  
  // Auto slide function
  function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % sliderDots.length;
      showSlide(currentSlide);
    }, 5000);
  }
  
  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }
  
  // Start auto slide
  startAutoSlide();
  
  // Pause auto slide on hover
  testimonialsTrack.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval);
  });
  
  testimonialsTrack.addEventListener('mouseleave', () => {
    startAutoSlide();
  });
}

// Scroll animations
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.destination-card, .feature-card, .food-card, .guide-card, .season-card, .transport-card, .tip-category');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('visible');
    }
  });
};

// Initialize animations
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    // Here you would typically send the email to your server
    alert(`Thank you for subscribing with: ${email}`);
    newsletterForm.reset();
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Page load animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Food category filter
document.addEventListener('DOMContentLoaded', function() {
  const categoryButtons = document.querySelectorAll('.category-btn');
  const foodCards = document.querySelectorAll('.food-card');
  
  if (categoryButtons.length > 0 && foodCards.length > 0) {
    categoryButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        const category = this.getAttribute('data-category');
        
        // Show/hide food cards based on category
        foodCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category').includes(category)) {
            card.style.display = 'block';
            setTimeout(() => {
              card.classList.add('visible');
            }, 100);
          } else {
            card.style.display = 'none';
            card.classList.remove('visible');
          }
        });
      });
    });
  }
});

// Interactive Map for Mabini
function initMap() {
  // Check if map container exists
  if (!document.getElementById('mabini-map')) return;
  
  // Initialize the map centered on Mabini, Batangas
  const map = L.map('mabini-map').setView([13.7500, 120.9000], 12);
  
  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  
  // Custom icon creation function
  function createCustomIcon(color) {
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    });
  }
  
  // Define icons
  const resortIcon = createCustomIcon('#e74c3c');
  const divingIcon = createCustomIcon('#3498db');
  const restaurantIcon = createCustomIcon('#f39c12');
  const landmarkIcon = createCustomIcon('#9b59b6');
  
  // Sample locations data (you can expand this with real coordinates)
  const locations = [
    {
      name: "Eagle Point Resort",
      type: "resort",
      lat: 13.7244,
      lng: 120.9042,
      rating: 4.5,
      description: "World-class diving destination with luxury amenities",
      icon: resortIcon
    },
    {
      name: "Aquaventure Reef Club",
      type: "diving",
      lat: 13.7261,
      lng: 120.9067,
      rating: 5.0,
      description: "Perfect for scuba diving enthusiasts and marine life lovers",
      icon: divingIcon
    },
    {
      name: "Amor Laut",
      type: "resort",
      lat: 13.7283,
      lng: 120.9089,
      rating: 4.0,
      description: "Private and serene resort with luxury amenities",
      icon: resortIcon
    },
    {
      name: "OMG! Olvida & Myra's Grill",
      type: "restaurant",
      lat: 13.7520,
      lng: 120.8950,
      rating: 4.5,
      description: "Fresh seafood and Filipino favorites with ocean views",
      icon: restaurantIcon
    },
    {
      name: "Anilao Shark Bait Bar & Grill",
      type: "restaurant",
      lat: 13.7300,
      lng: 120.9100,
      rating: 5.0,
      description: "Beachfront bar perfect for sunset drinks",
      icon: restaurantIcon
    },
    {
      name: "Mabini Town Plaza",
      type: "landmark",
      lat: 13.7500,
      lng: 120.9000,
      rating: 4.0,
      description: "Central plaza and town center",
      icon: landmarkIcon
    },
    {
      name: "Dive Solana Resort",
      type: "resort",
      lat: 13.7322,
      lng: 120.9122,
      rating: 4.5,
      description: "Ideal for diving, snorkeling, and nature-inspired relaxation",
      icon: resortIcon
    },
    {
      name: "Blue Ribbon Dive Resort",
      type: "diving",
      lat: 13.7344,
      lng: 120.9144,
      rating: 4.0,
      description: "Affordable and friendly spot for diving adventures",
      icon: divingIcon
    },
    {
      name: "The Philip Ann Resort",
      type: "resort",
      lat: 13.7366,
      lng: 120.9166,
      rating: 5.0,
      description: "Luxury resort offering comfort and scenic beachfront views",
      icon: resortIcon
    }
  ];
  
  // Add markers to the map
  locations.forEach(location => {
    const marker = L.marker([location.lat, location.lng], { icon: location.icon }).addTo(map);
    
    // Create popup content
    const popupContent = `
      <div class="popup-content">
        <h3>${location.name}</h3>
        <div class="popup-rating">
          ${generateStars(location.rating)}
          <span>${location.rating}</span>
        </div>
        <p>${location.description}</p>
        <a href="#" class="popup-btn">View Details</a>
      </div>
    `;
    
    marker.bindPopup(popupContent);
  });
  
  // Function to generate star ratings
  function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
  }
  
  // Search functionality
  const searchBtn = document.getElementById('search-btn');
  const mapSearch = document.getElementById('map-search');
  
  if (searchBtn && mapSearch) {
    searchBtn.addEventListener('click', function() {
      const searchTerm = mapSearch.value.toLowerCase();
      
      if (searchTerm) {
        const foundLocation = locations.find(loc => 
          loc.name.toLowerCase().includes(searchTerm) || 
          loc.type.toLowerCase().includes(searchTerm)
        );
        
        if (foundLocation) {
          map.setView([foundLocation.lat, foundLocation.lng], 15);
          
          // Open the popup for the found location
          setTimeout(() => {
            // In a real implementation, you would need to keep references to markers
            // and open the specific popup. This is a simplified version.
            alert(`Found: ${foundLocation.name}. Zoomed to location.`);
          }, 500);
        } else {
          alert('Location not found. Try another search term.');
        }
      }
    });
    
    // Allow Enter key to trigger search
    mapSearch.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
  }
}

// Things to Do Page Specific JavaScript
function initThingsToDo() {
  // Check if we're on the things to do page
  const activityCards = document.querySelectorAll('.destination-card');
  if (activityCards.length === 0) return;
  
  // Activity filtering functionality
  const categoryCards = document.querySelectorAll('.feature-card');
  
  categoryCards.forEach(card => {
    card.addEventListener('click', function() {
      const category = this.querySelector('h3').textContent;
      
      // Remove active class from all cards
      categoryCards.forEach(c => c.classList.remove('active'));
      // Add active class to clicked card
      this.classList.add('active');
      
      // Filter activities based on category
      filterActivities(category);
    });
  });
  
  // Function to filter activities
  function filterActivities(category) {
    activityCards.forEach(card => {
      const cardTitle = card.querySelector('h3').textContent;
      const cardBadge = card.querySelector('.card-badge').textContent;
      
      // Simple filtering logic - in a real implementation, you would have proper data attributes
      let shouldShow = false;
      
      switch(category) {
        case 'Water Activities':
          shouldShow = cardBadge === 'Water Sports' || cardTitle.includes('Diving') || 
                      cardTitle.includes('Snorkeling') || cardTitle.includes('Island');
          break;
        case 'Land Adventures':
          shouldShow = cardBadge === 'Adventure' || cardTitle.includes('Hiking') || 
                      cardTitle.includes('Beach') && !cardTitle.includes('Island');
          break;
        case 'Food & Culture':
          shouldShow = cardBadge === 'Culinary' || cardTitle.includes('Food');
          break;
        case 'Relaxation':
          shouldShow = cardBadge === 'Relaxation' || cardTitle.includes('Sunset');
          break;
        default:
          shouldShow = true;
      }
      
      if (shouldShow) {
        card.style.display = 'block';
        // Trigger animation
        setTimeout(() => {
          card.classList.add('visible');
        }, 100);
      } else {
        card.style.display = 'none';
        card.classList.remove('visible');
      }
    });
  }
  
  // Guide card interactions
  const guideCards = document.querySelectorAll('.guide-card');
  
  guideCards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Don't trigger if the click was on the contact button
      if (!e.target.classList.contains('btn')) {
        this.classList.toggle('expanded');
      }
    });
  });
  
  // Seasonal activities highlight
  const currentMonth = new Date().getMonth() + 1; // 1-12
  const seasonCards = document.querySelectorAll('.season-card');
  
  // Determine current season
  let currentSeason = '';
  if (currentMonth >= 12 || currentMonth <= 5) {
    currentSeason = 'Dry Season';
  } else {
    currentSeason = 'Rainy Season';
  }
  
  // Highlight current season card
  seasonCards.forEach(card => {
    if (card.querySelector('h3').textContent.includes(currentSeason)) {
      card.style.border = `3px solid ${getComputedStyle(document.documentElement).getPropertyValue('--secondary')}`;
      card.style.transform = 'scale(1.05)';
    }
  });
  
  // Activity duration tooltips
  const activityDurations = document.querySelectorAll('.activity-duration');
  
  activityDurations.forEach(duration => {
    duration.setAttribute('title', 'Estimated activity duration');
  });
  
  // Difficulty level tooltips
  const activityDifficulties = document.querySelectorAll('.activity-difficulty');
  
  activityDifficulties.forEach(difficulty => {
    const level = difficulty.textContent.trim();
    let tooltip = '';
    
    switch(level) {
      case 'Easy':
        tooltip = 'Suitable for all fitness levels';
        break;
      case 'Moderate':
        tooltip = 'Basic fitness level recommended';
        break;
      case 'Beginner to Advanced':
        tooltip = 'Options available for all skill levels';
        break;
      default:
        tooltip = 'Check activity details for requirements';
    }
    
    difficulty.setAttribute('title', tooltip);
  });
}

// Travel Information Page Specific JavaScript
function initTravelInfo() {
  // Check if we're on the travel info page
  const transportCards = document.querySelectorAll('.transport-card');
  if (transportCards.length === 0) return;
  
  // FAQ Accordion Functionality
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      // Close all other FAQ items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current item
      item.classList.toggle('active');
    });
  });
  
  // Contact Form Handling
  const contactForm = document.getElementById('infoContactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const name = formData.get('name');
      const email = formData.get('email');
      const subject = formData.get('subject');
      const message = formData.get('message');
      
      // Simple validation
      if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // In a real application, you would send this data to a server
      // For now, we'll just show a success message
      alert(`Thank you ${name}! Your message has been sent. We'll get back to you at ${email} soon.`);
      
      // Reset form
      this.reset();
    });
  }
  
  // Transportation Card Interactions
  transportCards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Don't trigger if clicking on links or buttons inside
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        return;
      }
      
      this.classList.toggle('expanded');
    });
  });
  
  // Seasonal Highlight Based on Current Month
  const currentMonth = new Date().getMonth() + 1;
  const seasonPeriods = document.querySelectorAll('.season-period');
  
  seasonPeriods.forEach(period => {
    const heading = period.querySelector('h3').textContent;
    
    if (heading.includes('Dry Season') && (currentMonth >= 12 || currentMonth <= 5)) {
      period.style.border = `3px solid ${getComputedStyle(document.documentElement).getPropertyValue('--secondary')}`;
      period.style.transform = 'scale(1.02)';
    } else if (heading.includes('Rainy Season') && currentMonth >= 6 && currentMonth <= 11) {
      period.style.border = `3px solid ${getComputedStyle(document.documentElement).getPropertyValue('--secondary')}`;
      period.style.transform = 'scale(1.02)';
    }
  });
  
  // Weather Indicator Tooltips
  const weatherIndicators = document.querySelectorAll('.weather-indicator');
  
  weatherIndicators.forEach(indicator => {
    let tooltip = '';
    
    if (indicator.classList.contains('excellent')) {
      tooltip = 'Excellent weather conditions';
    } else if (indicator.classList.contains('good')) {
      tooltip = 'Good weather conditions';
    } else if (indicator.classList.contains('fair')) {
      tooltip = 'Fair weather conditions';
    } else if (indicator.classList.contains('poor')) {
      tooltip = 'Poor weather conditions';
    }
    
    indicator.setAttribute('title', tooltip);
  });
  
  // Transport Duration Calculations
  function calculateTravelTime(transportType, trafficCondition) {
    const baseTimes = {
      'bus': 180, // minutes
      'car': 150,
      'van': 150
    };
    
    const trafficMultipliers = {
      'light': 1,
      'moderate': 1.2,
      'heavy': 1.5
    };
    
    const baseTime = baseTimes[transportType] || 150;
    const multiplier = trafficMultipliers[trafficCondition] || 1;
    
    return Math.round(baseTime * multiplier);
  }
  
  // Display current travel times based on day and time
  function updateTravelTimes() {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 6 = Saturday
    const hour = now.getHours();
    
    let trafficCondition = 'moderate';
    
    // Simple traffic estimation
    if ((day >= 1 && day <= 5) && ((hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19))) {
      trafficCondition = 'heavy';
    } else if (day === 0 || day === 6) {
      trafficCondition = 'light';
    }
    
    const travelTimes = document.querySelectorAll('.travel-time');
    
    travelTimes.forEach(element => {
      const transportType = element.getAttribute('data-transport');
      const time = calculateTravelTime(transportType, trafficCondition);
      const hours = Math.floor(time / 60);
      const minutes = time % 60;
      
      element.textContent = `${hours}h ${minutes}m (current traffic)`;
    });
  }
  
  // Initialize travel times if elements exist
  if (document.querySelector('.travel-time')) {
    updateTravelTimes();
  }
  
  // Currency Converter Tool
  function initCurrencyConverter() {
    const currencyElements = document.querySelectorAll('[data-currency]');
    
    currencyElements.forEach(element => {
      const amount = parseFloat(element.getAttribute('data-currency'));
      const fromCurrency = element.getAttribute('data-from') || 'PHP';
      const toCurrency = element.getAttribute('data-to') || 'USD';
      
      // Simple conversion rates (these would normally come from an API)
      const rates = {
        'PHP-USD': 0.018,
        'PHP-EUR': 0.016,
        'PHP-GBP': 0.014,
        'PHP-JPY': 2.4,
        'PHP-KRW': 21.5
      };
      
      const rateKey = `${fromCurrency}-${toCurrency}`;
      
      if (rates[rateKey]) {
        const converted = (amount * rates[rateKey]).toFixed(2);
        element.setAttribute('title', `Approx. ${toCurrency} ${converted}`);
      }
    });
  }
  
  // Initialize currency converter if elements exist
  if (document.querySelector('[data-currency]')) {
    initCurrencyConverter();
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize the map if we're on the places page
  if (document.getElementById('mabini-map')) {
    initMap();
  }
  
  // Initialize things to do functionality if we're on the things page
  initThingsToDo();
  
  // Initialize travel info page if we're on that page
  initTravelInfo();
});