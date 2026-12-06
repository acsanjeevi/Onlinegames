// lib/errorHandling.ts
export interface ErrorLog {
  timestamp: string;
  message: string;
  stack?: string;
  browser?: {
    userAgent: string;
    language: string;
  };
  game?: string;
  userId?: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
}

export class ErrorLogger {
  static async logError(error: ErrorLog): Promise<void> {
    try {
      // Add server-side timestamp
      const logEntry = {
        ...error,
        timestamp: new Date().toISOString(),
      };

      // Send to API endpoint which will push to GitHub Gist
      const response = await fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logEntry),
      });

      if (!response.ok) {
        console.error('Failed to log error:', response.statusText);
      }
    } catch (err) {
      console.error('Error logging failed:', err);
    }
  }

  static captureError(error: Error, context?: { game?: string; userId?: string }): void {
    const logEntry: ErrorLog = {
      timestamp: new Date().toISOString(),
      message: error.message,
      stack: error.stack,
      browser: {
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown',
        language: typeof navigator !== 'undefined' ? navigator.language : 'Unknown',
      },
      game: context?.game,
      userId: context?.userId,
      severity: 'error',
    };

    this.logError(logEntry);
  }

  static captureInfo(message: string, context?: { game?: string; userId?: string }): void {
    const logEntry: ErrorLog = {
      timestamp: new Date().toISOString(),
      message,
      browser: {
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown',
        language: typeof navigator !== 'undefined' ? navigator.language : 'Unknown',
      },
      game: context?.game,
      userId: context?.userId,
      severity: 'info',
    };

    this.logError(logEntry);
  }
}

export function getUserFriendlyMessage(errorType: string): string {
  const messages: { [key: string]: string } = {
    'GAME_CRASH': 'Oops! The game encountered an issue. Please refresh and try again. 🎮',
    'NETWORK_ERROR': 'Network issue detected. Please check your connection and try again. 📡',
    'STORAGE_ERROR': 'Unable to save your progress. Please check your device storage. 💾',
    'INVALID_INPUT': 'Please enter valid information and try again. ✏️',
    'TIMEOUT': 'The request took too long. Please try again. ⏱️',
    'SERVER_ERROR': 'Our servers are experiencing issues. Please try again later. 🔧',
    'UNKNOWN': 'Something went wrong. Our team has been notified. We\'ll fix it soon! 🛠️',
  };

  return messages[errorType] || messages['UNKNOWN'];
}
