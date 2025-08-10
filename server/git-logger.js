#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Chat logs file path
const CHAT_LOGS_FILE = path.join(__dirname, 'chat-logs.json');

// Helper function to format timestamp
function formatTimestamp(date) {
  return date.toISOString().replace('T', ' ').substring(0, 19);
}

// Helper function to generate git-style commit hash
function generateCommitHash() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Function to read and display git logs
function displayGitLogs(limit = 50) {
  try {
    if (!fs.existsSync(CHAT_LOGS_FILE)) {
      console.log('No chat logs found. Start chatting to generate logs.');
      return;
    }

    const data = fs.readFileSync(CHAT_LOGS_FILE, 'utf8');
    const logs = JSON.parse(data);
    
    if (logs.length === 0) {
      console.log('No chat logs found. Start chatting to generate logs.');
      return;
    }

    const filteredLogs = logs.slice(-parseInt(limit));
    
    console.log(`\n📝 Git Logs from Chat (showing last ${filteredLogs.length} entries)\n`);
    console.log('=' .repeat(80) + '\n');

    filteredLogs.reverse().forEach((log, index) => {
      const date = new Date(log.timestamp);
      const shortHash = log.id.substring(0, 8);
      const author = 'Chat User';
      const message = log.userMessage.length > 50 
        ? log.userMessage.substring(0, 47) + '...' 
        : log.userMessage;
      
      console.log(`commit ${log.id}`);
      console.log(`Author: ${author} <user@chat.local>`);
      console.log(`Date:   ${formatTimestamp(date)}`);
      console.log('');
      console.log(`    ${message}`);
      console.log('');
      console.log(`    Model: ${log.model}`);
      console.log(`    Response: ${log.assistantMessage.substring(0, 100)}${log.assistantMessage.length > 100 ? '...' : ''}`);
      console.log('');
      console.log('-' .repeat(80));
    });

    console.log(`\nTotal chat interactions: ${logs.length}`);
    console.log(`Displayed: ${filteredLogs.length} most recent\n`);

  } catch (error) {
    console.error('Error reading chat logs:', error.message);
  }
}

// Function to export logs to a file
function exportLogs(outputFile = 'chat-git-logs.txt', limit = 50) {
  try {
    if (!fs.existsSync(CHAT_LOGS_FILE)) {
      console.log('No chat logs found to export.');
      return;
    }

    const data = fs.readFileSync(CHAT_LOGS_FILE, 'utf8');
    const logs = JSON.parse(data);
    
    if (logs.length === 0) {
      console.log('No chat logs found to export.');
      return;
    }

    const filteredLogs = logs.slice(-parseInt(limit));
    let output = `Git Logs from Chat - Generated on ${new Date().toISOString()}\n`;
    output += '=' .repeat(80) + '\n\n';

    filteredLogs.reverse().forEach((log) => {
      const date = new Date(log.timestamp);
      const author = 'Chat User';
      const message = log.userMessage.length > 50 
        ? log.userMessage.substring(0, 47) + '...' 
        : log.userMessage;
      
      output += `commit ${log.id}\n`;
      output += `Author: ${author} <user@chat.local>\n`;
      output += `Date:   ${formatTimestamp(date)}\n\n`;
      output += `    ${message}\n\n`;
      output += `    Model: ${log.model}\n`;
      output += `    Response: ${log.assistantMessage.substring(0, 100)}${log.assistantMessage.length > 100 ? '...' : ''}\n\n`;
      output += '-' .repeat(80) + '\n';
    });

    output += `\nTotal chat interactions: ${logs.length}\n`;
    output += `Exported: ${filteredLogs.length} most recent\n`;

    fs.writeFileSync(outputFile, output);
    console.log(`✅ Git logs exported to: ${outputFile}`);

  } catch (error) {
    console.error('Error exporting logs:', error.message);
  }
}

// Function to clear logs
function clearLogs() {
  try {
    if (fs.existsSync(CHAT_LOGS_FILE)) {
      fs.writeFileSync(CHAT_LOGS_FILE, JSON.stringify([], null, 2));
      console.log('✅ Chat logs cleared successfully');
    } else {
      console.log('No chat logs file found to clear');
    }
  } catch (error) {
    console.error('Error clearing logs:', error.message);
  }
}

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'show':
  case undefined:
    const limit = args[1] || 50;
    displayGitLogs(limit);
    break;
    
  case 'export':
    const outputFile = args[1] || 'chat-git-logs.txt';
    const exportLimit = args[2] || 50;
    exportLogs(outputFile, exportLimit);
    break;
    
  case 'clear':
    clearLogs();
    break;
    
  case 'help':
    console.log(`
📝 Chat Git Logger - Command Line Tool

Usage:
  node git-logger.js [command] [options]

Commands:
  show [limit]     Display git logs in terminal (default: 50 entries)
  export [file] [limit]  Export git logs to file (default: chat-git-logs.txt, 50 entries)
  clear           Clear all chat logs
  help            Show this help message

Examples:
  node git-logger.js show 20
  node git-logger.js export my-logs.txt 100
  node git-logger.js clear
    `);
    break;
    
  default:
    console.log(`Unknown command: ${command}`);
    console.log('Use "node git-logger.js help" for usage information');
    break;
}
