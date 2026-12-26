import Redis from 'ioredis';

let redisClient = null;

const connectRedis = () => {
  const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
  console.log(`Connecting to Redis at ${redisUrl}...`);

  redisClient = new Redis(redisUrl, {
    // Configure client reconnect behavior
    maxRetriesPerRequest: null, 
    connectTimeout: 10000, // 10 seconds timeout
  });

  redisClient.on('connect', () => {
    console.log('✅ Redis Connected successfully');
  });

  redisClient.on('error', (err) => {
    console.error('❌ Redis Connection Error:', err.message);
  });

  return redisClient;
};

const getRedis = () => {
  if (!redisClient) {
    return connectRedis();
  }
  return redisClient;
};

export { connectRedis, getRedis };
