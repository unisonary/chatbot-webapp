# AI Chatbot Web App

A modern, responsive chatbot web application powered by OpenAI's ChatGPT API. Built with React, TypeScript, and Tailwind CSS.

## Features

- 🤖 **AI-Powered Conversations**: Chat with GPT-3.5-turbo model
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 🔐 **Secure API Key Management**: Local storage with validation
- 💬 **Real-time Chat**: Instant message exchange with typing indicators
- 📱 **Mobile Responsive**: Works perfectly on all devices
- ⌨️ **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line
- 🗑️ **Chat Management**: Clear conversation history
- ⚡ **Fast & Lightweight**: Optimized for performance

## Screenshots

The app features a clean, modern interface with:
- Gradient background
- Card-based chat layout
- User and AI message bubbles
- Typing indicators
- Settings modal for API key management

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- OpenAI API key

## Getting Started

### 1. Clone the repository
```bash
git clone <repository-url>
cd chatwebapp
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get your OpenAI API key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-`)

### 4. Start the development server
```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

### 5. Set up your API key
- When you first open the app, you'll see a modal asking for your API key
- Enter your OpenAI API key
- The key is stored locally and securely

## Usage

1. **Start a conversation**: Type your message in the input field
2. **Send messages**: Press Enter or click the send button
3. **New lines**: Use Shift+Enter for multi-line messages
4. **Clear chat**: Click the trash icon in the header
5. **Update API key**: Click the settings icon in the header

## Project Structure

```
src/
├── components/          # React components
│   ├── ApiKeyModal.tsx  # API key setup modal
│   ├── ChatContainer.tsx # Main chat area
│   ├── ChatHeader.tsx   # Header with controls
│   ├── ChatInput.tsx    # Message input component
│   ├── ChatMessage.tsx  # Individual message display
│   └── TypingIndicator.tsx # Loading animation
├── services/            # API and business logic
│   └── chatService.ts   # OpenAI API integration
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── index.tsx           # React entry point
└── index.css           # Global styles with Tailwind
```

## Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful icons
- **OpenAI API**: ChatGPT integration

## Configuration

The app uses the following default configuration:
- **Model**: `gpt-3.5-turbo`
- **Max Tokens**: 1000
- **Temperature**: 0.7

You can modify these settings in `src/services/chatService.ts`.

## Security

- API keys are stored locally in browser localStorage
- No API keys are sent to any server except OpenAI
- All communication is encrypted via HTTPS
- Input validation prevents malicious requests

## Error Handling

The app handles various error scenarios:
- Invalid API key
- Rate limiting
- Network connectivity issues
- API quota exceeded
- Invalid requests

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

### Available Scripts

- `npm start`: Start development server
- `npm build`: Build for production
- `npm test`: Run tests
- `npm eject`: Eject from Create React App

### Building for Production

```bash
npm run build
```

The build files will be created in the `build/` directory.

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Make sure your API key starts with `sk-`
   - Check that you have sufficient credits in your OpenAI account

2. **"Rate limit exceeded" error**
   - Wait a few minutes before trying again
   - Consider upgrading your OpenAI plan

3. **App not loading**
   - Clear browser cache and localStorage
   - Check that all dependencies are installed

### Getting Help

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your API key is correct
3. Ensure you have an active OpenAI account

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- OpenAI for providing the ChatGPT API
- The React and Tailwind CSS communities
- Lucide for the beautiful icons

---

**Note**: This app requires an OpenAI API key and may incur costs based on your usage. Please review OpenAI's pricing before use.
