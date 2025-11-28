// Environment-aware logging utility
// Prevents sensitive information from being logged in production

class Logger {
  private isDevelopment: boolean;

  constructor() {
    this.isDevelopment = import.meta.env.DEV;
  }

  private shouldLog(): boolean {
    return this.isDevelopment;
  }

  log(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.log(message, ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.info(message, ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.warn(message, ...args);
    }
  }

  error(message: string, error?: unknown): void {
    if (this.shouldLog()) {
      console.error(message, error);
    } else {
      // In production, send to error tracking service (e.g., Sentry, CloudWatch)
      // For now, just log a sanitized message without details
      console.error(message);
      
      // TODO: Integrate with error tracking service
      // Example: Sentry.captureException(error);
    }
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.debug(message, ...args);
    }
  }

  // Group logging for better organization in dev tools
  group(label: string): void {
    if (this.shouldLog()) {
      console.group(label);
    }
  }

  groupEnd(): void {
    if (this.shouldLog()) {
      console.groupEnd();
    }
  }

  // Table logging for structured data
  table(data: unknown): void {
    if (this.shouldLog()) {
      console.table(data);
    }
  }
}

// Export singleton instance
export const logger = new Logger();

// Convenience exports
export const logError = (message: string, error?: unknown) => logger.error(message, error);
export const logWarn = (message: string, ...args: unknown[]) => logger.warn(message, ...args);
export const logInfo = (message: string, ...args: unknown[]) => logger.info(message, ...args);
export const logDebug = (message: string, ...args: unknown[]) => logger.debug(message, ...args);
