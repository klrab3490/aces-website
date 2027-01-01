/** @type {import('next').NextConfig} */

// Allow next/image to optimise pictures uploaded to the Supabase "media" bucket.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabase = supabaseUrl ? new URL(supabaseUrl) : null;
const isLocal = supabase && ["127.0.0.1", "localhost"].includes(supabase.hostname);

const nextConfig = {
  images: {
    remotePatterns: supabase
      ? [
          {
            protocol: supabase.protocol.replace(":", ""),
            hostname: supabase.hostname,
            port: supabase.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
    // Only for a local Supabase stack during development.
    dangerouslyAllowLocalIP: Boolean(isLocal),
  },
};

module.exports = nextConfig;
