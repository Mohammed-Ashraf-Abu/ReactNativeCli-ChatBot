# ChatBot App

A simple AI chatbot built with React Native using `react-native-gifted-chat`.

## Features

- 🤖 **AI Assistant**: Chat with an AI assistant that can respond to various types of messages
- 💬 **Real-time Chat**: Smooth chat interface with message bubbles
- ⏱️ **Response Simulation**: Bot responses with realistic delays
- 🎯 **Smart Responses**: Context-aware responses based on user input
- 📱 **Mobile Optimized**: Built for iOS and Android

## Chatbot Capabilities

The chatbot can respond to:

- **Greetings**: "Hello", "Hi", "Hey"
- **Help Requests**: "Help", "What can you do"
- **Weather Questions**: "Weather", "How's the weather"
- **Time Queries**: "What time is it", "Time"
- **Well-being**: "How are you"
- **Farewells**: "Bye", "Goodbye"
- **Gratitude**: "Thank you", "Thanks"
- **General Chat**: Responds to other messages with engaging responses

## Getting Started

### Prerequisites

- Node.js (>=18)
- React Native CLI
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. For iOS (requires macOS):

   ```bash
   cd ios && pod install && cd ..
   npm run ios
   ```

4. For Android:
   ```bash
   npm run android
   ```

## Usage

1. Launch the app
2. The AI assistant will greet you with a welcome message
3. Type your message and press send
4. The bot will respond within 1 second
5. Continue the conversation naturally

## Example Conversations

**User**: "Hello"
**Bot**: "Hello! How can I help you today?"

**User**: "What time is it?"
**Bot**: "The current time is 2:30:45 PM"

**User**: "How are you?"
**Bot**: "I'm doing great, thanks for asking! How about you?"

## Technical Details

- Built with React Native 0.76.9
- Uses `react-native-gifted-chat` for the chat interface
- TypeScript for type safety
- Simple keyword-based response system
- Random response selection for variety

## Future Enhancements

- Integration with external AI APIs (OpenAI, etc.)
- Message persistence
- User authentication
- Custom themes
- Voice messages
- File sharing

## Contributing

Feel free to contribute by adding new response patterns, improving the UI, or adding new features!

## License

This project is open source and available under the MIT License.
