// Diagnostic & connection testing utility for Supabase
import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'fs';

// Read .env.local without external dependencies
if (existsSync('.env.local')) {
  const content = readFileSync('.env.local', 'utf-8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) {
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('--- SUPABASE CONFIGURATION STATUS ---');
if (!url || !key) {
  console.log('Status: Supabase environment variables are currently empty in .env.local.');
  console.log('NEXT_PUBLIC_SUPABASE_URL:', url ? 'Configured' : 'Empty');
  console.log('SUPABASE_SERVICE_ROLE_KEY:', key ? 'Configured' : 'Empty');
  console.log('\nThe platform is currently operating on the built-in data layer with default accounts.');
  console.log('Admin account is ready: username="admin", password="123456"');
  console.log('\nTo connect to your cloud Supabase database:');
  console.log('1. Go to your Supabase project dashboard -> Settings -> API');
  console.log('2. Copy Project URL and service_role secret key');
  console.log('3. Put them in .env.local:');
  console.log('   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co');
  console.log('   SUPABASE_SERVICE_ROLE_KEY=eyJh......');
  console.log('4. Run the SQL script from supabase/schema.sql in the Supabase SQL Editor.');
  process.exit(0);
}

console.log(`Connecting to Supabase at: ${url}`);
const supabase = createClient(url, key, { auth: { persistSession: false } });

async function verify() {
  try {
    const { data: users, error } = await supabase.from('users').select('id, name, username, role, active, password').limit(10);
    if (error) {
      console.error('Supabase query error:', error.message);
      console.log('Tip: Ensure you have executed supabase/schema.sql in the Supabase SQL editor.');
      process.exit(1);
    }
    console.log('✓ Successfully connected to live Supabase!');
    console.log(`Found ${users.length} users in the database:`);
    users.forEach(u => console.log(` - [${u.role}] ${u.name} (username: "${u.username}", password: ${u.password ? 'configured' : 'none'})`));
  } catch (err) {
    console.error('Fatal connection error:', err.message);
    process.exit(1);
  }
}

verify();
