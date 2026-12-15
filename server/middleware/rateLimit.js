// Simple in-memory rate limiter: `max` requests per IP every `windowMs`.
// Good enough for a single server instance; use Redis for multiple instances.
export default function rateLimit({ windowMs = 60_000, max = 5 } = {}) {
  const hits = new Map();

  setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(ip);
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    const entry = hits.get(req.ip);

    if (!entry || entry.resetAt <= now) {
      hits.set(req.ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (entry.count >= max) {
      const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({ message: `Too many requests, try again in ${retryAfter}s` });
    }

    entry.count += 1;
    next();
  };
}
