// DOM elements
const fetchBtn = document.getElementById('fetchBtn');
const reloadBtn = document.getElementById('reloadBtn');
const retryBtn = document.getElementById('retryBtn');
const userContainer = document.getElementById('userContainer');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');

// API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Event listeners
fetchBtn.addEventListener('click', fetchUsers);
reloadBtn.addEventListener('click', reloadData);
retryBtn.addEventListener('click', fetchUsers);

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    console.log('User Data Fetcher App Initialized');
});

/**
 * Fetch users data from the API
 */
async function fetchUsers() {
    try {
        // Show loading state
        showLoading();
        hideError();
        clearUserContainer();

        console.log('Fetching users from API...');

        // Fetch data using Fetch API
        const response = await fetch(API_URL);

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        // Parse JSON response
        const users = await response.json();
        console.log('Users fetched successfully:', users);

        // Hide loading state
        hideLoading();

        // Display users
        displayUsers(users);

    } catch (error) {
        // Handle errors
        console.error('Error fetching users:', error);
        hideLoading();
        showError(error.message);
    }
}

/**
 * Alternative implementation using Promise.then() instead of async/await
 */
function fetchUsersWithPromises() {
    // Show loading state
    showLoading();
    hideError();
    clearUserContainer();

    console.log('Fetching users from API using Promises...');

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            return response.json();
        })
        .then(users => {
            console.log('Users fetched successfully:', users);
            hideLoading();
            displayUsers(users);
        })
        .catch(error => {
            console.error('Error fetching users:', error);
            hideLoading();
            showError(error.message);
        });
}

/**
 * Display users in the UI
 * @param {Array} users - Array of user objects
 */
function displayUsers(users) {
    if (!users || users.length === 0) {
        userContainer.innerHTML = '<p class="no-data">No users found.</p>';
        return;
    }

    // Clear container
    userContainer.innerHTML = '';

    // Loop through users and create cards
    users.forEach((user, index) => {
        const userCard = createUserCard(user, index);
        userContainer.appendChild(userCard);
    });

    console.log(`Displayed ${users.length} users`);
}

/**
 * Create a user card element
 * @param {Object} user - User object
 * @param {number} index - User index for animation delay
 * @returns {HTMLElement} User card element
 */
function createUserCard(user, index) {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.style.animationDelay = `${index * 0.1}s`;

    // Get user initials for avatar
    const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2);

    // Format address
    const address = `${user.address.street}, ${user.address.suite}\n${user.address.city}, ${user.address.zipcode}`;

    card.innerHTML = `
        <div class="user-header">
            <div class="user-avatar">${initials}</div>
            <div class="user-info">
                <h3>${user.name}</h3>
                <div class="username">@${user.username}</div>
            </div>
        </div>

        <div class="user-details">
            <div class="detail-item">
                <div class="detail-icon">📧</div>
                <div class="detail-content">
                    <div class="detail-label">Email</div>
                    <div class="detail-value">${user.email}</div>
                </div>
            </div>

            <div class="detail-item">
                <div class="detail-icon">📱</div>
                <div class="detail-content">
                    <div class="detail-label">Phone</div>
                    <div class="detail-value">${user.phone}</div>
                </div>
            </div>

            <div class="detail-item">
                <div class="detail-icon">🏠</div>
                <div class="detail-content">
                    <div class="detail-label">Address</div>
                    <div class="detail-value">${address}</div>
                </div>
            </div>

            <div class="detail-item">
                <div class="detail-icon">🌐</div>
                <div class="detail-content">
                    <div class="detail-label">Website</div>
                    <div class="detail-value">
                        <a href="http://${user.website}" target="_blank" style="color: #667eea; text-decoration: none;">
                            ${user.website}
                        </a>
                    </div>
                </div>
            </div>

            <div class="detail-item">
                <div class="detail-icon">🏢</div>
                <div class="detail-content">
                    <div class="detail-label">Company</div>
                    <div class="detail-value">${user.company.name}</div>
                </div>
            </div>
        </div>
    `;

    return card;
}

/**
 * Reload data (same as fetch but with different messaging)
 */
function reloadData() {
    console.log('Reloading user data...');
    fetchUsers();
}

/**
 * Show loading state
 */
function showLoading() {
    loadingDiv.classList.remove('hidden');
    fetchBtn.disabled = true;
    reloadBtn.disabled = true;
}

/**
 * Hide loading state
 */
function hideLoading() {
    loadingDiv.classList.add('hidden');
    fetchBtn.disabled = false;
    reloadBtn.disabled = false;
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorDiv.classList.remove('hidden');
}

/**
 * Hide error message
 */
function hideError() {
    errorDiv.classList.add('hidden');
}

/**
 * Clear user container
 */
function clearUserContainer() {
    userContainer.innerHTML = '';
}

/**
 * Test network error handling
 * This function simulates a network error by using an invalid URL
 */
function testNetworkError() {
    console.log('Testing network error handling...');

    const invalidUrl = 'https://invalid-url-for-testing.com/users';

    showLoading();
    hideError();
    clearUserContainer();

    fetch(invalidUrl)
        .then(response => response.json())
        .then(data => {
            hideLoading();
            displayUsers(data);
        })
        .catch(error => {
            console.error('Network error (as expected):', error);
            hideLoading();
            showError('Network Error: Please check your internet connection and try again.');
        });
}

// Utility functions for understanding different concepts

/**
 * Example of synchronous vs asynchronous code
 */
function demonstrateSyncVsAsync() {
    console.log('=== Synchronous vs Asynchronous Demo ===');

    // Synchronous code
    console.log('1. Synchronous start');
    console.log('2. Synchronous middle');
    console.log('3. Synchronous end');

    // Asynchronous code
    console.log('4. Starting async operation...');
    setTimeout(() => {
        console.log('6. Async operation completed');
    }, 1000);
    console.log('5. This runs before async completes');
}

/**
 * Example of different ways to handle promises
 */
function promiseExamples() {
    console.log('=== Promise Examples ===');

    // Promise with .then()
    fetch(API_URL)
        .then(response => {
            console.log('Promise resolved with response:', response.status);
            return response.json();
        })
        .then(data => {
            console.log('Data parsed:', data.length, 'users');
        })
        .catch(error => {
            console.error('Promise rejected:', error);
        });

    // Async/await equivalent
    async function fetchWithAsyncAwait() {
        try {
            const response = await fetch(API_URL);
            console.log('Async/await response:', response.status);
            const data = await response.json();
            console.log('Async/await data:', data.length, 'users');
        } catch (error) {
            console.error('Async/await error:', error);
        }
    }

    fetchWithAsyncAwait();
}

// Add keyboard shortcuts for better UX
document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
            case 'r':
                event.preventDefault();
                reloadData();
                break;
            case 'f':
                event.preventDefault();
                fetchUsers();
                break;
        }
    }
});

// Add some helpful console methods for debugging
console.log('Available functions for testing:');
console.log('- fetchUsers(): Fetch and display users');
console.log('- fetchUsersWithPromises(): Same using Promise.then()');
console.log('- testNetworkError(): Test error handling');
console.log('- demonstrateSyncVsAsync(): Show sync vs async difference');
console.log('- promiseExamples(): Show different promise handling methods');