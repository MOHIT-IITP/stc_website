const isEdgeRuntime = typeof (globalThis as { EdgeRuntime?: unknown }).EdgeRuntime !== 'undefined'

interface Cached {
  conn: any | null;
  promise: Promise<any> | null;
}

declare global {
  var mongoose: Cached | undefined;
}

const cached: Cached = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

const connectDB = async () => {
  if (isEdgeRuntime) {
    return true
  }

  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = (async () => {
      const dns = await import("node:dns");
      const servers = dns.getServers();
      if (
        servers.length === 0 ||
        servers.every(
          (s) => s === "127.0.0.1" || s === "::1" || s.startsWith("fe80:"),
        )
      ) {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        dns.promises.setServers(["8.8.8.8", "1.1.1.1"]);
      }

      const mongoose = await import("mongoose");
      try {
        const connected = await mongoose.default.connect(MONGODB_URI, opts);
        cached.conn = connected;
        return connected;
      } catch (err: any) {
        if (err?.syscall === "querySrv" || err?.code === "ECONNREFUSED") {
          dns.setServers(["8.8.8.8", "1.1.1.1"]);
          dns.promises.setServers(["8.8.8.8", "1.1.1.1"]);
          const connected = await mongoose.default.connect(MONGODB_URI, opts);
          cached.conn = connected;
          return connected;
        }
        throw err;
      }
    })();
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
}

export default connectDB