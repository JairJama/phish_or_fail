import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Scenario } from '../types/scenario'

type CatalogDatabase = {
  public: {
    Tables: {
      scenarios: { Row: Scenario; Insert: never; Update: never; Relationships: [] }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}

let client: SupabaseClient<CatalogDatabase> | undefined

export async function loadScenarios(): Promise<Scenario[]> {
  if (!client) {
    const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env

    if (!url || !key?.startsWith('sb_publishable_')) {
      throw new Error('Configura la URL y la clave publicable del proyecto de Supabase.')
    }

    const projectUrl = url.replace(/\/rest\/v1\/?$/, '')
    client = createClient<CatalogDatabase>(projectUrl, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  }

  const { data, error } = await client
    .from('scenarios')
    .select('id, position, title, channel, messages, options')
    .order('position')

  if (error) {
    throw new Error(`No se pudo cargar el catálogo (${error.code || 'red'}).`)
  }

  return data
}
