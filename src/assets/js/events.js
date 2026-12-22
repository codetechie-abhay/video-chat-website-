import helpers from './helpers.js';

window.addEventListener( 'load', () => {
    const toggleChat = () => {
        const chatElem = document.querySelector( '#chat-pane' );
        const mainSecElem = document.querySelector( '#main-section' );

        if ( chatElem.classList.contains( 'chat-opened' ) ) {
            chatElem.setAttribute( 'hidden', true );
            mainSecElem.classList.remove( 'chat-open' );
            chatElem.classList.remove( 'chat-opened' );
        } else {
            chatElem.removeAttribute( 'hidden' );
            mainSecElem.classList.add( 'chat-open' );
            chatElem.classList.add( 'chat-opened' );
        }

        setTimeout( () => {
            if ( chatElem.classList.contains( 'chat-opened' ) ) {
                helpers.toggleChatNotificationBadge();
            }
        }, 250 );
    };

    document.querySelector( '#toggle-chat-pane' ).addEventListener( 'click', toggleChat );

    const closeChatBtn = document.getElementById( 'close-chat-btn' );
    if ( closeChatBtn ) closeChatBtn.addEventListener( 'click', toggleChat );

    // Copy room invite link inside active call
    const copyRoomLinkBtn = document.getElementById( 'copy-room-link' );
    if ( copyRoomLinkBtn ) {
        copyRoomLinkBtn.addEventListener( 'click', async () => {
            try {
                await navigator.clipboard.writeText( location.href );
                helpers.showToast( 'Room invite link copied!' );
            } catch {
                helpers.showToast( 'Copy the URL from the address bar.' );
            }
        } );
    }

    // Enter to send chat message (Shift+Enter for newline)
    const chatInput = document.getElementById( 'chat-input' );
    if ( chatInput ) {
        chatInput.addEventListener( 'keydown', ( e ) => {
            if ( e.key === 'Enter' && !e.shiftKey ) {
                e.preventDefault();
                document.getElementById( 'chat-input-btn' ).click();
            }
        } );
    }

    // Picture-in-Picture on local video click
    document.getElementById( 'local' ).addEventListener( 'click', () => {
        if ( !document.pictureInPictureElement ) {
            document.getElementById( 'local' ).requestPictureInPicture()
                .catch( error => console.error( error ) );
        } else {
            document.exitPictureInPicture()
                .catch( error => console.error( error ) );
        }
    } );

    // Create Room
    document.getElementById( 'create-room' ).addEventListener( 'click', ( e ) => {
        e.preventDefault();

        const roomName = document.querySelector( '#room-name' ).value.trim();
        const yourName = document.querySelector( '#your-name' ).value.trim();

        if ( roomName && yourName ) {
            document.querySelector( '#err-msg' ).innerText = '';
            sessionStorage.setItem( 'username', yourName );

            const safeRoom = encodeURIComponent( roomName.replace( /\s+/g, '_' ) );
            const roomLink = `${ location.origin }?room=${ safeRoom }_${ helpers.generateRandomString() }`;
            const container = document.querySelector( '#room-created' );

            container.innerHTML = `
                <div>Room created! Share this invite link with anyone to join:</div>
                <div class="created-actions">
                    <a class="enter-btn" href="${ roomLink }">Enter Room</a>
                    <button type="button" id="copy-created-link"><i class="fa-solid fa-link"></i> Copy Link</button>
                </div>
            `;

            const copyBtn = document.getElementById( 'copy-created-link' );
            copyBtn.addEventListener( 'click', async () => {
                try {
                    await navigator.clipboard.writeText( roomLink );
                    helpers.showToast( 'Invite link copied!' );
                } catch {
                    helpers.showToast( 'Could not access clipboard.' );
                }
            } );

            document.querySelector( '#room-name' ).value = '';
            document.querySelector( '#your-name' ).value = '';
        } else {
            document.querySelector( '#err-msg' ).innerText = 'Please enter both room name and your display name.';
        }
    } );

    // Enter Existing Room
    document.getElementById( 'enter-room' ).addEventListener( 'click', ( e ) => {
        e.preventDefault();
        const name = document.querySelector( '#username' ).value.trim();

        if ( name ) {
            document.querySelector( '#err-msg-username' ).innerText = '';
            sessionStorage.setItem( 'username', name );
            location.reload();
        } else {
            document.querySelector( '#err-msg-username' ).innerText = 'Please enter your display name.';
        }
    } );

    // Remote video hover controls
    document.addEventListener( 'click', ( e ) => {
        if ( e.target && e.target.classList.contains( 'expand-remote-video' ) ) {
            helpers.maximiseStream( e );
        } else if ( e.target && e.target.classList.contains( 'mute-remote-mic' ) ) {
            helpers.singleStreamToggleMute( e );
        }
    } );

    // Close recording modal via button or backdrop click
    document.getElementById( 'closeModal' ).addEventListener( 'click', () => {
        helpers.toggleModal( 'recording-options-modal', false );
    } );
    document.getElementById( 'recording-options-modal' ).addEventListener( 'click', ( e ) => {
        if ( e.target.id === 'recording-options-modal' ) {
            helpers.toggleModal( 'recording-options-modal', false );
        }
    } );
} );
