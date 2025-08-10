# Chat Git Logs Feature

This feature automatically logs all chat interactions and presents them in a git-style format, making it easy to track conversation history and generate meaningful logs.

## Features

- **Automatic Logging**: Every chat interaction is automatically logged with a unique commit hash
- **Git-Style Format**: Logs are displayed in familiar git log format
- **Web Interface**: View logs directly in the chat application
- **Command Line Tool**: Access logs from the terminal
- **Export Functionality**: Export logs to text files
- **Persistent Storage**: Logs are stored in JSON format for easy processing

## How It Works

### Automatic Logging
When you send a message in the chat:
1. The message and response are automatically logged
2. Each log entry gets a unique commit hash
3. Timestamp, model used, and full conversation context are preserved
4. Logs are stored in `server/chat-logs.json`

### Git-Style Format
Each log entry includes:
- **Commit Hash**: Unique identifier for the interaction
- **Author**: Chat User (configurable)
- **Date**: Timestamp of the interaction
- **Message**: The user's message (truncated if too long)
- **Model**: Which AI model was used
- **Response**: The AI's response (truncated for display)

## Usage

### Web Interface

1. **Start the application**:
   ```bash
   npm start
   ```

2. **Access the chat interface** at `http://localhost:3000`

3. **View Git Logs**: Click the "View Git Logs" button in the top-right corner

4. **Clear Logs**: Click the "Clear Logs" button to remove all chat history

### Command Line Interface

The application includes a powerful command-line tool for managing logs:

#### Show Logs
```bash
# Show last 50 entries (default)
npm run logs:show

# Show last 20 entries
npm run logs:show 20

# Direct command
node server/git-logger.js show 20
```

#### Export Logs
```bash
# Export last 50 entries to default file (chat-git-logs.txt)
npm run logs:export

# Export last 100 entries to custom file
npm run logs:export my-logs.txt 100

# Direct command
node server/git-logger.js export my-logs.txt 100
```

#### Clear Logs
```bash
# Clear all chat logs
npm run logs:clear

# Direct command
node server/git-logger.js clear
```

#### Get Help
```bash
# Show all available commands
node server/git-logger.js help
```

## API Endpoints

The server provides several endpoints for programmatic access:

### GET `/api/git-logs`
Get chat logs in git format.

**Query Parameters:**
- `limit` (optional): Number of entries to return (default: 50)
- `format` (optional): Output format - 'git' or 'json' (default: 'git')

**Examples:**
```bash
# Get last 20 entries in git format
curl "http://localhost:3000/api/git-logs?limit=20&format=git"

# Get last 50 entries in JSON format
curl "http://localhost:3000/api/git-logs?format=json"
```

### GET `/api/chat-logs`
Get raw chat logs in JSON format.

**Query Parameters:**
- `limit` (optional): Number of entries to return (default: 50)

**Example:**
```bash
curl "http://localhost:3000/api/chat-logs?limit=20"
```

### DELETE `/api/chat-logs`
Clear all chat logs.

**Example:**
```bash
curl -X DELETE "http://localhost:3000/api/chat-logs"
```

## Log File Structure

Chat logs are stored in `server/chat-logs.json` with the following structure:

```json
[
  {
    "id": "abc123def456",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "system", "content": "..."},
      {"role": "user", "content": "Hello"},
      {"role": "assistant", "content": "Hi there!"}
    ],
    "response": "Hi there!",
    "userMessage": "Hello",
    "assistantMessage": "Hi there!"
  }
]
```

## Example Git Log Output

```
commit abc123def456
Author: Chat User <user@chat.local>
Date:   2024-01-15 10:30:00

    What is the capital of France?

    Model: gpt-4o-mini
    Response: The capital of France is Paris. It's a beautiful city known for its rich history, culture, and iconic landmarks like the Eiffel Tower...

--------------------------------------------------------------------------------
commit def456ghi789
Author: Chat User <user@chat.local>
Date:   2024-01-15 10:25:00

    Tell me a joke

    Model: gpt-4o-mini
    Response: Why don't scientists trust atoms? Because they make up everything! 😄...

--------------------------------------------------------------------------------
```

## Customization

### Changing Author Information
Edit the `generateGitLogs` function in `server/index.js`:

```javascript
const author = 'Your Name'; // Change this line
```

### Modifying Log Format
The git log format can be customized in the `generateGitLogs` function. You can add more fields or change the formatting as needed.

### Log Retention
By default, logs are kept indefinitely. You can implement log rotation by modifying the logging functions to limit the number of stored entries.

## Security Considerations

- Chat logs contain sensitive conversation data
- Logs are stored locally in JSON format
- Consider implementing encryption for sensitive deployments
- The clear logs functionality permanently removes all data

## Troubleshooting

### No Logs Appearing
1. Check that the `server/chat-logs.json` file exists
2. Ensure the server has write permissions to the server directory
3. Verify that chat interactions are being made

### Permission Errors
If you encounter permission errors when running the command-line tool:
```bash
chmod +x server/git-logger.js
```

### File Not Found
If the log file doesn't exist, it will be created automatically on the first chat interaction.

## Future Enhancements

Potential improvements for the git logging system:
- Log filtering by date range
- Search functionality within logs
- Export to different formats (CSV, HTML, etc.)
- Log compression for large datasets
- User authentication and per-user logs
- Integration with actual git repositories
