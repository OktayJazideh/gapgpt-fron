$(document).ready(function() {
    // --- Initial Setup ---
    // On mobile, start with sidebar hidden
    if ($(window).width() < 768) {
        $('body').addClass('sidebar-hidden');
    }

    // --- Sidebar Logic ---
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

    // --- User Menu Dropdown ---
    $(document).on('click', function(e) {
        // Close dropdown when clicking outside
        if (!$(e.target).closest('.user-menu-btn').length) {
            $('.user-dropdown-menu').hide();
        }
    });

    $('.user-menu-btn').on('click', function(e) {
        e.stopPropagation();
        $(this).find('.user-dropdown-menu').toggle();
    });

    // --- Textarea and Send Button Logic ---
    const $messageInput = $('#message-input');
    const $sendBtn = $('#send-btn');

    // Auto-resize textarea and manage send button state
    $messageInput.on('input', function() {
        // Auto-resize
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';

        // Toggle send button state
        if ($(this).val().trim().length > 0) {
            $sendBtn.addClass('active');
        } else {
            $sendBtn.removeClass('active');
        }
    });

    // --- Message Sending ---
    // Send with button click
    $sendBtn.click(function() {
        if ($(this).hasClass('active')) {
            sendMessage();
        }
    });

    // Send with Enter key (allow Shift+Enter for new line)
    $messageInput.keydown(function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if ($sendBtn.hasClass('active')) {
                sendMessage();
            }
        }
    });
    
    // Click on suggestion cards to send message
    $('.suggestion-card').on('click', function() {
        const promptTitle = $(this).find('h5').text();
        const promptSubtitle = $(this).find('p').text();
        const fullPrompt = `${promptTitle}، ${promptSubtitle}`;
        
        // Set text and trigger input event to resize textarea and activate button
        $messageInput.val(fullPrompt).trigger('input');
        
        // Send the message
        sendMessage();
    });

    // --- Core Functions ---
    function sendMessage() {
        const messageText = $messageInput.val().trim();
        if (messageText) {
            // Add user message to the chat
            addMessage(messageText, 'user');
            
            // Clear input, reset height, and disable send button
            $messageInput.val('').css('height', '24px').trigger('input');
            
            // Simulate bot response (replace with actual API call)
            setTimeout(function() {
                const botResponse = "این یک پاسخ شبیه‌سازی شده از طرف ربات است. در یک برنامه واقعی، این پاسخ از طریق یک API دریافت می‌شود.";
                addMessage(botResponse, 'bot');
            }, 1500);
        }
    }

    function addMessage(text, sender) {
        // Hide welcome container if it's visible
        $('.welcome-container').hide();
        
        const avatarIcon = sender === 'user' ? 'fa-user' : 'fa-robot';
        const senderClass = sender === 'user' ? 'user-message' : 'bot-message';

        // Sanitize text to prevent HTML injection
        const sanitizedText = $('<div>').text(text).html().replace(/\n/g, '<br>');

        const messageHtml = `
            <div class="message-container ${senderClass}">
                <div class="message-avatar">
                    <i class="fas ${avatarIcon}"></i>
                </div>
                <div class="message-wrapper">
                    <div class="message-content">
                        <p>${sanitizedText}</p>
                    </div>
                </div>
            </div>
        `;
        
        // Append message and scroll down
        $('#chat-messages').append(messageHtml);
        scrollToBottom();
    }

    function scrollToBottom() {
        const chatContainer = $('#chat-messages');
        chatContainer.scrollTop(chatContainer.prop("scrollHeight"));
    }

    // --- New Chat Button ---
    $('.new-chat-btn, .new-chat-mobile-btn').click(function() {
        // Clear chat messages and show the welcome screen
        $('#chat-messages').html(`
            <div class="welcome-container text-center">
                <div class="logo-container">
                    <img src="https://logowik.com/content/uploads/images/chatgpt-new-logo3779.logowik.com.webp" alt="ChatGPT Logo" class="chatgpt-logo">
                </div>
                <div class="row suggestion-cards">
                    <div class="col-md-6">
                        <div class="suggestion-card">
                            <h5>طراحی یک دیتابیس</h5>
                            <p>برای یک فروشگاه آنلاین کتاب</p>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="suggestion-card">
                            <h5>نوشتن یک نامه تشکر</h5>
                            <p>برای مصاحبه‌کننده شغلی</p>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="suggestion-card">
                            <h5>برنامه‌ریزی یک سفر</h5>
                            <p>برای دیدن شفق قطبی در نروژ</p>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="suggestion-card">
                            <h5>یک حقیقت جالب بگو</h5>
                            <p>درباره امپراتوری روم</p>
                        </div>
                    </div>
                </div>
            </div>
        `);
        
        // Update chat title
        $('.chat-title').text('ChatGPT');
        
        // On mobile, hide sidebar after selection
        if ($(window).width() < 768) {
            $('body').addClass('sidebar-hidden');
        }
    });

});