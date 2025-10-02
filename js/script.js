$(document).ready(function() {
    // Start with centered input on new chat
    $('body').addClass('input-centered');
    
    // On mobile, start with sidebar hidden
    if ($(window).width() < 768) {
        $('body').addClass('sidebar-hidden');
    }
    // Toggle sidebar (collapse on desktop, hide on mobile)
    $('#toggle-sidebar, #toggle-sidebar-desktop').click(function() {
        if ($(window).width() < 768) {
            $('body').toggleClass('sidebar-hidden');
        } else {
            $('body').toggleClass('sidebar-collapsed');
        }
    });

    // Close mobile sidebar when tapping overlay
    $('#mobile-overlay').on('click', function() {
        if ($(window).width() < 768) {
            $('body').addClass('sidebar-hidden');
        }
    });

    // Search Chat Modal Functions
    $('.search-chat-btn').click(function() {
        $('#search-chat-modal').addClass('active');
    });

    $('#close-search-btn').click(function() {
        $('#search-chat-modal').removeClass('active');
    });

    // Close search modal when clicking outside
    $(document).on('click', function(e) {
        if ($(e.target).is('#search-chat-modal')) {
            $('#search-chat-modal').removeClass('active');
        }
    });

    // Search functionality
    $('#chat-search-input').on('input', function() {
        const searchQuery = $(this).val().toLowerCase().trim();
        
        if (searchQuery === '') {
            // If search is empty, show all chat items
            $('.chat-item').show();
            $('.chat-time-section').show();
        } else {
            // Hide all sections first
            $('.chat-time-section').hide();
            
            // Filter chat items
            $('.chat-item').each(function() {
                const chatTitle = $(this).find('.chat-title').text().toLowerCase();
                const chatPreview = $(this).find('.chat-preview').text().toLowerCase();
                const chatContent = chatTitle + ' ' + chatPreview;
                
                if (chatContent.includes(searchQuery)) {
                    $(this).show();
                    // Show parent section if any item matches
                    $(this).closest('.chat-time-section').show();
                } else {
                    $(this).hide();
                }
            });
        }
    });

    // New chat option click handler
    $('.new-chat-option').click(function() {
        // Close the search modal
        $('#search-chat-modal').removeClass('active');
        // Trigger new chat functionality (same as clicking the new chat button)
        $('.new-chat-btn').trigger('click');
    });

    // Chat item click handler
    $('.chat-item').click(function(e) {
        // Don't trigger chat selection when clicking the more options button
        if ($(e.target).closest('.more-options-btn').length) {
            return;
        }
        
        // Close the search modal
        $('#search-chat-modal').removeClass('active');
        // Here you would load the selected chat
        const chatTitle = $(this).find('.chat-title').text();
        // For demonstration, just update the chat title
        $('.chat-title').text(chatTitle);
    });
    
    // Handle dropdown menus for header and sidebar
    $(document).on('click', function(e) {
        // Close all dropdown menus when clicking outside
        if (!$(e.target).closest('.more-options-btn, .more-options-header-btn, .sidebar-more-btn').length) {
            $('.dropdown-menu').hide();
        }
    });
    
    // Toggle dropdown for chat items
    $(document).on('click', '.more-options-btn', function(e) {
        e.stopPropagation(); // Prevent chat item click
        
        // Close all other dropdowns first
        $('.dropdown-menu').hide();
        // Then show this one
        $(this).find('.dropdown-menu').toggle();
    });
    
    // Toggle header dropdown
    $(document).on('click', '.more-options-header-btn', function(e) {
        e.stopPropagation();
        // Close all other dropdowns first
        $('.dropdown-menu').hide();
        // Then show this one
        $(this).find('.dropdown-menu').toggle();
    });
    
    // Toggle sidebar dropdown
    $(document).on('click', '.sidebar-more-btn', function(e) {
        e.stopPropagation();
        e.preventDefault();
        // Close all other dropdowns first
        $('.dropdown-menu').hide();
        // Then show this one
        $(this).find('.dropdown-menu').toggle();
    });
    
    // Dropdown item click handlers
    $('.dropdown-item').click(function(e) {
        e.stopPropagation(); // Prevent bubbling
        
        const action = $(this).text().trim();
        const chatItem = $(this).closest('.chat-item, .sidebar-list li');
        const chatTitle = chatItem.find('.chat-title').text();
        
        // Handle different actions
        switch(true) {
            case $(this).text().includes('اشتراک گذاری'):
                alert(`اشتراک گذاری "${chatTitle}"`);
                break;
            case $(this).text().includes('تغییر نام'):
                const newName = prompt('نام جدید را وارد کنید:', chatTitle);
                if (newName && newName.trim() !== '') {
                    chatItem.find('.chat-title').text(newName);
                }
                break;
            case $(this).text().includes('افزودن به پروژه'):
                alert(`افزودن "${chatTitle}" به پروژه`);
                break;
            case $(this).text().includes('آرشیو کردن'):
                alert(`آرشیو کردن "${chatTitle}"`);
                break;
            case $(this).text().includes('حذف کردن'):
                if (confirm(`آیا از حذف "${chatTitle}" اطمینان دارید؟`)) {
                    chatItem.fadeOut(300, function() {
                        $(this).remove();
                    });
                }
                break;
        }
        
        // Hide dropdown after action
        $(this).closest('.dropdown-menu').hide();
    });
    
    // Handle share button in header
    $(document).on('click', '.share-btn', function() {
        const chatTitle = $('.chat-header .chat-title').text();
        alert('اشتراک‌گذاری: ' + chatTitle);
    });

    // Toggle user menu dropdown
    $(document).on('click', '.user-menu-btn', function(e) {
        e.stopPropagation();
        // Close all other dropdowns first
        $('.dropdown-menu').hide();
        // Then show this one
        $(this).find('.dropdown-menu').toggle();
    });
    
    // Handle user menu actions
    $(document).on('click', '.user-dropdown-menu .dropdown-item', function(e) {
        e.stopPropagation();
        const action = $(this).text().trim();
        
        switch(true) {
            case /شماره تماس/.test(action):
                alert('شماره تماس: 09123456789');
                break;
            case /تمدید بسته/.test(action):
                alert('انتقال به صفحه تمدید بسته');
                break;
            case /مدیریت فضای کاری/.test(action):
                alert('انتقال به صفحه مدیریت فضای کاری');
                break;
            case /پلتفرم توسعه/.test(action):
                alert('انتقال به پلتفرم توسعه دهندگان');
                break;
            case /دانلود اپلیکیشن/.test(action):
                alert('انتقال به صفحه دانلود اپلیکیشن');
                break;
            case /بروزرسانی/.test(action):
                alert('نمایش بروزرسانی‌های جدید');
                break;
            case /ربات تلگرام/.test(action):
                alert('اتصال به ربات تلگرام');
                break;
            case /شخصی سازی/.test(action):
                alert('انتقال به صفحه شخصی سازی');
                break;
            case /تنظیمات/.test(action):
                alert('انتقال به صفحه تنظیمات');
                break;
            case /خروج/.test(action):
                if (confirm('آیا مطمئن هستید که می‌خواهید خارج شوید؟')) {
                    alert('خروج از حساب کاربری');
                }
                break;
        }
        
        // Hide dropdown after action
        $('.dropdown-menu').hide();
    });

    // Send message function
    $('#send-btn').click(function() {
        sendMessage();
    });

    // Send message on Enter key (but allow Shift+Enter for new line)
    $('#message-input').keydown(function(e) {
        if (e.keyCode === 13 && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Function to send message
    function sendMessage() {
        const messageText = $('#message-input').val().trim();
        if (messageText) {
            // Remove centered state on first send
            if ($('body').hasClass('input-centered')) {
                $('body').removeClass('input-centered');
            }
            // Add user message
            addMessage(messageText, 'user');
            
            // Show chat header actions when a message is sent
            $('.chat-action-btn').css('display', 'block');
            
            // Clear input
            $('#message-input').val('');
            
            // Simulate bot response (in a real app, this would be an API call)
            setTimeout(function() {
                const botResponses = [
                    "من می‌توانم به شما در این مورد کمک کنم.",
                    "این سوال جالبی است. اجازه دهید بررسی کنم.",
                    "بر اساس اطلاعات موجود، پاسخ این است...",
                    "می‌توانم اطلاعات بیشتری در این مورد به شما ارائه دهم.",
                    "این یک موضوع پیچیده است. اجازه دهید توضیح دهم..."
                ];
                const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
                addMessage(randomResponse, 'bot');
            }, 1000);
        }
    }

    // Function to add message to chat
    function addMessage(text, sender) {
        // Hide welcome container if visible
        $('.welcome-container').hide();
        
        // Create message element
        const messageHtml = `
            <div class="message-container">
                <div class="message-content ${sender}-message">
                    <p>${text}</p>
                </div>
            </div>
        `;
        
        // Add to chat and scroll to bottom
        $('#chat-messages').append(messageHtml);
        scrollToBottom();
    }

    // Scroll chat to bottom
    function scrollToBottom() {
        const chatContainer = document.getElementById('chat-messages');
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }

    // Handle file attachment button
    $('#attach-btn').click(function() {
        $('#upload-modal').modal('show');
        $('#preview-area').hide();
    });

    // Handle file upload area click
    $('#upload-area').click(function() {
        $('#file-input').click();
    });

    // Handle file selection
    $('#file-input').change(function(e) {
        handleFileSelect(e.target.files[0]);
    });

    // Handle drag and drop
    const uploadArea = document.getElementById('upload-area');
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).addClass('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('dragover');
        
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length) {
            handleFileSelect(files[0]);
        }
    });

    // Handle paste event for the entire document
    $(document).on('paste', function(e) {
        const items = (e.clipboardData || e.originalEvent.clipboardData).items;
        
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                const blob = items[i].getAsFile();
                handleFileSelect(blob);
                $('#upload-modal').modal('show');
                break;
            }
        }
    });

    // Function to handle selected file
    function handleFileSelect(file) {
        if (!file || !file.type.match('image.*')) {
            alert('لطفا یک فایل تصویری انتخاب کنید.');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            $('#preview-image').attr('src', e.target.result);
            $('#preview-area').show();
            $('#upload-area').hide();
        };
        
        reader.readAsDataURL(file);
    }

    // Handle upload button in modal
    $('#upload-btn').click(function() {
        // In a real app, you would upload the file to a server here
        
        // For this demo, we'll just add the image to the chat
        const imageUrl = $('#preview-image').attr('src');
        
        if (imageUrl) {
            // Add image message
            const messageHtml = `
                <div class="message-container">
                    <div class="message-content user-message">
                        <img src="${imageUrl}" alt="تصویر آپلود شده" style="max-width: 100%; max-height: 300px;">
                    </div>
                </div>
            `;
            
            // Hide welcome container if visible
            $('.welcome-container').hide();
            
            // Add to chat and scroll to bottom
            $('#chat-messages').append(messageHtml);
            scrollToBottom();
            
            // Close modal and reset
            $('#upload-modal').modal('hide');
            $('#preview-area').hide();
            $('#upload-area').show();
            $('#file-input').val('');
        }
    });

    // Handle sidebar navigation links
    $('.sidebar-list a[data-page]').click(function(e) {
        e.preventDefault();
        
        const pageId = $(this).data('page') + '-page';
        
        // Hide chat and show additional pages container
        $('#main-content').hide();
        $('.additional-pages').show();
        
        // Hide all pages and show the selected one
        $('.page').removeClass('active').hide();
        $('#' + pageId).addClass('active').show();
        
        // On mobile, hide sidebar after selection
        if ($(window).width() < 768) {
            $('body').addClass('sidebar-hidden');
        }
    });

    // Back to chat from additional pages
    $('.chat-header').click(function() {
        // Hide additional pages and show chat
        $('.additional-pages').hide();
        $('#main-content').show();
    });

    // Theme toggle in customization
    $('#theme-light').change(function() {
        if ($(this).is(':checked')) {
            $('body').removeClass('dark-mode');
        }
    });
    
    $('#theme-dark').change(function() {
        if ($(this).is(':checked')) {
            $('body').addClass('dark-mode');
        }
    });

    // Font size changes
    $('#font-small').change(function() {
        if ($(this).is(':checked')) {
            $('body').css('font-size', '0.9rem');
        }
    });
    
    $('#font-medium').change(function() {
        if ($(this).is(':checked')) {
            $('body').css('font-size', '1rem');
        }
    });
    
    $('#font-large').change(function() {
        if ($(this).is(':checked')) {
            $('body').css('font-size', '1.1rem');
        }
    });

    // New chat button
    $('.new-chat-btn').click(function() {
        // Clear chat messages
        $('#chat-messages').html('');
        
        // Show welcome container
        $('.welcome-container').show();
        
        // Update chat title
        $('.chat-title').text('گفتگوی جدید');
        
        // Show main content if in another page
        $('.additional-pages').hide();
        $('#main-content').show();
        
        // On mobile, hide sidebar after selection
        if ($(window).width() < 768) {
            $('body').addClass('sidebar-hidden');
        }

        // Center input again for new chat
        $('body').addClass('input-centered');
    });

    // Floating top-left Temp Chat button
    $('#temp-chat-top-btn').click(function() {
        // Clear chat messages
        $('#chat-messages').html('');

        // Show welcome container (optional)
        $('.welcome-container').show();

        // Update chat title for temp chat
        $('.chat-title').text('گفتگوی موقت');

        // Show main content if in another page
        $('.additional-pages').hide();
        $('#main-content').show();

        // On mobile, hide sidebar after selection
        if ($(window).width() < 768) {
            $('body').addClass('sidebar-hidden');
        }

        // Center input for new temp chat
        $('body').addClass('input-centered');
    });
});