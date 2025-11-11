import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qpqewivafkkhmmiajanr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwcWV3aXZhZmtraG1taWFqYW5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3ODUwNDUsImV4cCI6MjA3ODM2MTA0NX0.yP7gHbWfjrEygT7drXwXUecape9dzMb8IQGYVrgQzTI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)