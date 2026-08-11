import { createClient } from '@supabase/supabase-js'

// publishable 키는 클라이언트 공개용 키이며, 데이터 접근은 RLS 정책으로 보호된다
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://ksgnmuodccwxsuyqbzxv.supabase.co'
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_Y9B_5cq34UqElWAHjnfFJg_dB9fEm2F'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
