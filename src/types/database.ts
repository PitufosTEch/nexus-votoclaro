export interface Database {
  public: {
    Tables: {
      legisladores: {
        Row: { id: number; nombre: string; apellido_paterno: string; apellido_materno: string; tipo: 'diputado' | 'senador'; partido: string; region: string; distrito_circunscripcion: number; foto_url: string | null; activo: boolean; created_at: string; updated_at: string }
        Insert: Omit<Database['public']['Tables']['legisladores']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['legisladores']['Insert']>
      }
      votaciones: {
        Row: { id: number; boletin: string; camara: 'diputados' | 'senado'; fecha: string; descripcion: string; resultado: 'aprobado' | 'rechazado' | 'empate'; votos_a_favor: number; votos_en_contra: number; abstenciones: number; created_at: string }
        Insert: Omit<Database['public']['Tables']['votaciones']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['votaciones']['Insert']>
      }
      votos: {
        Row: { id: number; votacion_id: number; legislador_id: number; voto: 'a_favor' | 'en_contra' | 'abstencion' | 'pareo' | 'ausente'; created_at: string }
        Insert: Omit<Database['public']['Tables']['votos']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['votos']['Insert']>
      }
      proyectos_ley: {
        Row: { id: number; boletin: string; titulo: string; descripcion: string | null; estado: string; fecha_ingreso: string; camara_origen: 'diputados' | 'senado'; url_fuente: string | null; created_at: string; updated_at: string }
        Insert: Omit<Database['public']['Tables']['proyectos_ley']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['proyectos_ley']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
