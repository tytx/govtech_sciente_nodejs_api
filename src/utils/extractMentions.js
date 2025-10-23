// Extract email addresses mentioned in notification text (prefixed with @)
const extractMentions = (notificationText) => {
  if (!notificationText || typeof notificationText !== 'string') {
    return [];
  }

  // Regex to match @mentions with email format
  const emailRegex = /@([^\s@]+@[^\s@]+\.[^\s@]+)/g;
  const mentions = [];
  let match;

  while ((match = emailRegex.exec(notificationText)) !== null) {
    mentions.push(match[1]);
  }

  // Return unique mentions
  return [...new Set(mentions)];
};

module.exports = { extractMentions };
