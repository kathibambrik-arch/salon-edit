import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ybyemrgocjgkoixifxwo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlieWVtcmdvY2pna29peGlmeHdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxNjU3MzIsImV4cCI6MjA5MDc0MTczMn0.MJphkOHFT-56y9pazNAwDMUAiRcNOc6WlAd4J7QHauM'

export const supabase = createClient(supabaseUrl, supabaseKey)