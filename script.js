// Blog Website JavaScript
        // Blog posts data for search functionality
        const blogPosts = [
            {
                id: 'post1',
                title: 'The Future of Web Development in 2023',
                excerpt: 'Explore the latest trends and technologies shaping the future of web development. From AI-powered tools to serverless architectures, discover what\'s next for developers.',
                author: 'John Anderson',
                date: 'June 15, 2023',
                tags: ['Web Development', 'JavaScript', 'React', 'Node.js']
            },
            {
                id: 'post2',
                title: 'How AI is Transforming Modern Applications',
                excerpt: 'Artificial Intelligence is no longer a futuristic concept. Discover how AI is being integrated into today\'s applications and what it means for developers and users alike.',
                author: 'Emma Wilson',
                date: 'July 3, 2023',
                tags: ['AI', 'Artificial Intelligence', 'Machine Learning', 'Applications']
            },
            {
                id: 'post3',
                title: 'Cross-Platform Mobile Development: Pros and Cons',
                excerpt: 'With so many frameworks available, choosing the right approach for mobile development can be challenging. We break down the advantages and limitations of popular cross-platform solutions.',
                author: 'Alex Martinez',
                date: 'August 12, 2023',
                tags: ['Mobile Development', 'Cross-Platform', 'React Native', 'Flutter']
            }
        ];

        // Comments data (in a real app, this would be stored in a database)
        let comments = {
            post1: [
                {
                    id: 1,
                    name: 'Sarah Johnson',
                    email: 'sarah@example.com',
                    comment: 'Great insights! I\'ve been experimenting with some of these technologies and they\'re truly changing how we build for the web.',
                    date: 'June 16, 2023',
                    avatar: 'https://randomuser.me/api/portraits/women/43.jpg'
                },
                {
                    id: 2,
                    name: 'Michael Chen',
                    email: 'michael@example.com',
                    comment: 'I\'d love to see more content about serverless architectures. Could you dive deeper into that topic in a future post?',
                    date: 'June 18, 2023',
                    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
                }
            ],
            post2: [
                {
                    id: 3,
                    name: 'David Kim',
                    email: 'david@example.com',
                    comment: 'The pace of AI integration is astonishing. We\'ve started implementing AI features in our products and the results are impressive.',
                    date: 'July 5, 2023',
                    avatar: 'https://randomuser.me/api/portraits/men/65.jpg'
                }
            ],
            post3: []
        };

        // DOM Elements
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const nav = document.querySelector('nav');
        const searchBar = document.querySelector('.search-bar');
        const searchInput = document.getElementById('searchInput');
        const searchButton = document.getElementById('searchButton');
        const searchResults = document.getElementById('searchResults');
        const searchResultsList = document.getElementById('searchResultsList');
        const notification = document.getElementById('notification');
        const subscribeForm = document.getElementById('subscribeForm');
        const subscribeEmail = document.getElementById('subscribeEmail');

        // Mobile menu toggle
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            searchBar.classList.remove('active');
        });

        // Search functionality
        searchButton.addEventListener('click', function(e) {
            e.preventDefault();
            performSearch();
        });

        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        function performSearch() {
            const query = searchInput.value.trim().toLowerCase();
            
            if (query === '') {
                searchResults.classList.remove('active');
                return;
            }
            
            const results = blogPosts.filter(post => 
                post.title.toLowerCase().includes(query) || 
                post.excerpt.toLowerCase().includes(query) ||
                post.tags.some(tag => tag.toLowerCase().includes(query))
            );
            
            displaySearchResults(results, query);
        }

        function displaySearchResults(results, query) {
            searchResultsList.innerHTML = '';
            
            if (results.length === 0) {
                searchResultsList.innerHTML = '<p class="no-results">No posts found matching "' + query + '"</p>';
            } else {
                results.forEach(post => {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'search-result-item';
                    resultItem.innerHTML = `
                        <a href="#" data-target="${post.id}">${post.title}</a>
                        <p>${post.excerpt.substring(0, 100)}...</p>
                    `;
                    searchResultsList.appendChild(resultItem);
                });
            }
            
            searchResults.classList.add('active');
            
            // Add event listeners to search result links
            document.querySelectorAll('.search-result-item a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('data-target');
                    scrollToElement(targetId);
                    searchResults.classList.remove('active');
                    searchInput.value = '';
                });
            });
        }

        // Navigation functionality
        document.querySelectorAll('nav a, .footer-links a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('data-target');
                if (targetId) {
                    scrollToElement(targetId);
                    
                    // Close mobile menu if open
                    if (nav.classList.contains('active')) {
                        nav.classList.remove('active');
                    }
                }
            });
        });

        function scrollToElement(elementId) {
            const targetElement = document.getElementById(elementId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }

        // Comment functionality
        document.querySelectorAll('.comment-form form').forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const postId = this.closest('.post').id;
                const nameInput = this.querySelector('input[type="text"]');
                const emailInput = this.querySelector('input[type="email"]');
                const commentInput = this.querySelector('textarea');
                
                if (nameInput.value.trim() && emailInput.value.trim() && commentInput.value.trim()) {
                    addComment(postId, nameInput.value, emailInput.value, commentInput.value);
                    
                    // Clear the form
                    nameInput.value = '';
                    emailInput.value = '';
                    commentInput.value = '';
                    
                    showNotification('Comment submitted successfully!', 'success');
                } else {
                    showNotification('Please fill in all fields.', 'error');
                }
            });
        });

        function addComment(postId, name, email, commentText) {
            // Generate a unique ID for the new comment
            const newCommentId = comments[postId].length > 0 ? 
                Math.max(...comments[postId].map(c => c.id)) + 1 : 1;
            
            // Create new comment object
            const newComment = {
                id: newCommentId,
                name: name,
                email: email,
                comment: commentText,
                date: getCurrentDate(),
                avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 99)}.jpg`
            };
            
            // Add to comments array
            comments[postId].push(newComment);
            
            // Update the UI
            renderComments(postId);
        }

        function renderComments(postId) {
            const postElement = document.getElementById(postId);
            const commentList = postElement.querySelector('.comment-list');
            const commentCount = postElement.querySelector('.comment-count');
            
            // Update comment count
            commentCount.textContent = comments[postId].length;
            
            // Clear current comments
            commentList.innerHTML = '';
            
            // Add comments to the list
            comments[postId].forEach(comment => {
                const commentElement = document.createElement('div');
                commentElement.className = 'comment';
                commentElement.setAttribute('data-comment-id', comment.id);
                commentElement.innerHTML = `
                    <div class="comment-avatar">
                        <img src="${comment.avatar}" alt="User Avatar">
                    </div>
                    <div class="comment-content">
                        <div class="comment-meta">
                            <span class="comment-author">${comment.name}</span>
                            <span class="comment-date">${comment.date}</span>
                        </div>
                        <p class="comment-text">${comment.comment}</p>
                    </div>
                `;
                commentList.appendChild(commentElement);
            });
        }

        function getCurrentDate() {
            const now = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return now.toLocaleDateString('en-US', options);
        }

        // Subscription form
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (subscribeEmail.value.trim()) {
                // In a real application, you would send this data to a server
                showNotification('Thank you for subscribing!', 'success');
                subscribeEmail.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });

        // Notification system
        function showNotification(message, type = '') {
            notification.textContent = message;
            notification.className = 'notification';
            
            if (type) {
                notification.classList.add(type);
            }
            
            notification.classList.add('active');
            
            setTimeout(() => {
                notification.classList.remove('active');
            }, 3000);
        }

        // Initialize comments on page load
        document.addEventListener('DOMContentLoaded', function() {
            // Render comments for each post
            Object.keys(comments).forEach(postId => {
                renderComments(postId);
            });
        });
    