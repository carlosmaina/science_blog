import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://rheptsajpzundjnztiws.supabase.co";
const supabaseKey =
	"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJoZXB0c2FqcHp1bmRqbnp0aXdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU0MTY2ODQsImV4cCI6MjA4MDk5MjY4NH0.FvFKC0-HZm49_783H1HWBShj4CUdmXHjlYEVzYhTUtI"; // paste the real anon key here

export const supabase = createClient(supabaseUrl, supabaseKey);
