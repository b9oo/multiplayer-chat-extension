//% color="#4B0082" icon="\uf075" block="Multiplayer Chat"
//% groups='["Chat", "Advanced"]'
namespace chat {

    let chatMessages: string[] = [];
    let onMessageReceivedHandler: (sender: number, message: string) => void = null;
    let chatEnabled = false;

    /**
     * Initialize chat for multiplayer (call in on start or multiplayer setup)
     */
    //% block="initialize multiplayer chat"
    //% group="Chat"
    export function initializeChat() {
        chatEnabled = true;
        chatMessages = [];

        // Register to receive custom messages from multiplayer
        multiplayer.onReceivedNumber(function (num: number) {
            // You could use numbers for simple commands if needed
        });

        multiplayer.onReceivedString(function (str: string) {
            if (!chatEnabled) return;

            // Parse message format: "playerId:message text"
            const parts = str.split(":", 2);
            if (parts.length === 2) {
                const sender = parseInt(parts[0]);
                const text = parts[1];

                chatMessages.push(`P${sender}: ${text}`);
                if (chatMessages.length > 10) chatMessages.shift(); // Keep last 10

                if (onMessageReceivedHandler) {
                    onMessageReceivedHandler(sender, text);
                }
            }
        });
    }

    /**
     * Send a chat message to all players
     * @param message The text to send
     */
    //% block="send chat message %message"
    //% group="Chat"
    export function sendMessage(message: string) {
        if (!chatEnabled || !message) return;

        const playerId = multiplayer.getPlayerNumber() || 1;
        const payload = `${playerId}:${message}`;

        multiplayer.sendString(payload);
    }

    /**
     * Get the list of recent chat messages
     */
    //% block="recent chat messages"
    //% group="Chat"
    export function getRecentMessages(): string[] {
        return chatMessages;
    }

    /**
     * Clear all chat messages
     */
    //% block="clear chat"
    //% group="Chat"
    export function clearChat() {
        chatMessages = [];
    }

    /**
     * Run code when a chat message is received
     * @param handler code to run when message arrives
     */
    //% block="on chat message received"
    //% group="Chat"
    //% draggableParameters="reporter"
    export function onMessageReceived(handler: (sender: number, message: string) => void) {
        onMessageReceivedHandler = handler;
    }

    // Advanced helpers
    /**
     * Get current player number (1-4)
     */
    //% block="my player number"
    //% group="Advanced"
    export function myPlayerNumber(): number {
        return multiplayer.getPlayerNumber() || 1;
    }

    /**
     * Show chat on screen (example helper - customize as needed)
     */
    //% block="show chat messages at x %x y %y"
    //% group="Chat"
    export function showChat(x: number = 5, y: number = 5) {
        let text = "";
        for (let msg of chatMessages) {
            text += msg + "\n";
        }
        // Use a sprite or console for display; this is basic
        game.showLongText(text || "No messages", DialogLayout.Bottom);
    }
}