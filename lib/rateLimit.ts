// lib/rateLimit.ts
interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

class RateLimiter {
  private store: RateLimitStore = {};
  private windowMs: number; // Time window in milliseconds
  private maxRequests: number;

  constructor(windowMs: number = 10 * 60 * 1000, maxRequests: number = 100) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;

    // Clean up expired entries every minute
    setInterval(() => this.cleanup(), 60 * 1000);
  }

  /**
   * Check if a request is allowed for the given key (IP, user, etc.)
   * @param key - Unique identifier (IP address, user ID, game name, etc.)
   * @returns Object with allowed status and remaining requests
   */
  isAllowed(key: string): { allowed: boolean; remaining: number; retryAfter?: number } {
    const now = Date.now();
    const entry = this.store[key];

    if (!entry || now > entry.resetTime) {
      // Create new entry
      this.store[key] = {
        count: 1,
        resetTime: now + this.windowMs,
      };
      return { allowed: true, remaining: this.maxRequests - 1 };
    }

    // Check if limit exceeded
    if (entry.count >= this.maxRequests) {
      const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
      return { allowed: false, remaining: 0, retryAfter };
    }

    // Increment counter
    entry.count++;
    return { allowed: true, remaining: this.maxRequests - entry.count };
  }

  /**
   * Get current rate limit status
   */
  getStatus(key: string): { count: number; limit: number; resetTime: number } {
    const entry = this.store[key];
    return {
      count: entry?.count || 0,
      limit: this.maxRequests,
      resetTime: entry?.resetTime || 0,
    };
  }

  /**
   * Reset rate limit for a specific key
   */
  reset(key: string): void {
    delete this.store[key];
  }

  /**
   * Clean up expired entries
   */
  private cleanup(): void {
    const now = Date.now();
    Object.keys(this.store).forEach((key) => {
      if (now > this.store[key].resetTime) {
        delete this.store[key];
      }
    });
  }
}

// Game-specific rate limiters
export const gameClickLimiter = new RateLimiter(10 * 60 * 1000, 100); // 100 clicks per 10 minutes per IP
export const contactFormLimiter = new RateLimiter(60 * 60 * 1000, 5); // 5 submissions per hour per IP
export const apiLimiter = new RateLimiter(60 * 1000, 30); // 30 requests per minute per IP

export function getClientIP(headers: any): string {
  const forwarded = headers.get('x-forwarded-for');
  return forwarded
    ? forwarded.split(',')[0].trim()
    : headers.get('x-real-ip') || headers.get('host') || 'unknown';
}

export function checkRateLimit(key: string, limiter: RateLimiter = apiLimiter) {
  return limiter.isAllowed(key);
}
