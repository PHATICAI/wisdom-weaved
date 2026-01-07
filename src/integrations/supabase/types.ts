export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          achievement_key: string
          id: string
          unlocked_at: string | null
          user_id: string
        }
        Insert: {
          achievement_key: string
          id?: string
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          achievement_key?: string
          id?: string
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          birthday: string | null
          created_at: string | null
          email: string | null
          id: string
          name: string
          phone: string | null
          user_id: string
        }
        Insert: {
          birthday?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          user_id: string
        }
        Update: {
          birthday?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          user_id?: string
        }
        Relationships: []
      }
      highlights: {
        Row: {
          book: string
          chapter: number
          color: Database["public"]["Enums"]["highlight_color"] | null
          created_at: string | null
          id: string
          user_id: string
          verse: number
        }
        Insert: {
          book: string
          chapter: number
          color?: Database["public"]["Enums"]["highlight_color"] | null
          created_at?: string | null
          id?: string
          user_id: string
          verse: number
        }
        Update: {
          book?: string
          chapter?: number
          color?: Database["public"]["Enums"]["highlight_color"] | null
          created_at?: string | null
          id?: string
          user_id?: string
          verse?: number
        }
        Relationships: []
      }
      lyrics_cache: {
        Row: {
          artist: string | null
          created_at: string | null
          id: string
          lyrics: string
          song_title: string
          source: string | null
        }
        Insert: {
          artist?: string | null
          created_at?: string | null
          id?: string
          lyrics: string
          song_title: string
          source?: string | null
        }
        Update: {
          artist?: string | null
          created_at?: string | null
          id?: string
          lyrics?: string
          song_title?: string
          source?: string | null
        }
        Relationships: []
      }
      message_board: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          author_name: string
          content: string
          created_at: string | null
          id: string
          status: string | null
          user_id: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          author_name: string
          content: string
          created_at?: string | null
          id?: string
          status?: string | null
          user_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          author_name?: string
          content?: string
          created_at?: string | null
          id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      music_library: {
        Row: {
          artist: string | null
          category: string | null
          created_at: string | null
          duration_seconds: number | null
          file_url: string
          id: string
          title: string
        }
        Insert: {
          artist?: string | null
          category?: string | null
          created_at?: string | null
          duration_seconds?: number | null
          file_url: string
          id?: string
          title: string
        }
        Update: {
          artist?: string | null
          category?: string | null
          created_at?: string | null
          duration_seconds?: number | null
          file_url?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      notes: {
        Row: {
          book: string
          chapter: number
          content: string
          created_at: string | null
          id: string
          tags: string[] | null
          updated_at: string | null
          user_id: string
          verse_end: number | null
          verse_start: number
        }
        Insert: {
          book: string
          chapter: number
          content: string
          created_at?: string | null
          id?: string
          tags?: string[] | null
          updated_at?: string | null
          user_id: string
          verse_end?: number | null
          verse_start: number
        }
        Update: {
          book?: string
          chapter?: number
          content?: string
          created_at?: string | null
          id?: string
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string
          verse_end?: number | null
          verse_start?: number
        }
        Relationships: []
      }
      playlist_songs: {
        Row: {
          added_at: string | null
          id: string
          playlist_id: string
          position: number | null
          song_id: string
        }
        Insert: {
          added_at?: string | null
          id?: string
          playlist_id: string
          position?: number | null
          song_id: string
        }
        Update: {
          added_at?: string | null
          id?: string
          playlist_id?: string
          position?: number | null
          song_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "playlist_songs_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "user_playlists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "playlist_songs_song_id_fkey"
            columns: ["song_id"]
            isOneToOne: false
            referencedRelation: "music_library"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string
          id: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name: string
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      radio_config: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string | null
          stream_url: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string | null
          stream_url: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string | null
          stream_url?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      reading_progress: {
        Row: {
          book: string
          chapter: number
          completed: boolean | null
          id: string
          read_at: string | null
          time_spent_seconds: number | null
          user_id: string
        }
        Insert: {
          book: string
          chapter: number
          completed?: boolean | null
          id?: string
          read_at?: string | null
          time_spent_seconds?: number | null
          user_id: string
        }
        Update: {
          book?: string
          chapter?: number
          completed?: boolean | null
          id?: string
          read_at?: string | null
          time_spent_seconds?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_playlists: {
        Row: {
          created_at: string | null
          id: string
          is_public: boolean | null
          name: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          created_at: string | null
          current_book: string | null
          current_chapter: number | null
          daily_goal_minutes: number | null
          experience_level:
            | Database["public"]["Enums"]["experience_level"]
            | null
          id: string
          last_read_date: string | null
          onboarding_completed: boolean | null
          reading_goal: Database["public"]["Enums"]["reading_goal"] | null
          streak_days: number | null
          total_xp: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          current_book?: string | null
          current_chapter?: number | null
          daily_goal_minutes?: number | null
          experience_level?:
            | Database["public"]["Enums"]["experience_level"]
            | null
          id?: string
          last_read_date?: string | null
          onboarding_completed?: boolean | null
          reading_goal?: Database["public"]["Enums"]["reading_goal"] | null
          streak_days?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_book?: string | null
          current_chapter?: number | null
          daily_goal_minutes?: number | null
          experience_level?:
            | Database["public"]["Enums"]["experience_level"]
            | null
          id?: string
          last_read_date?: string | null
          onboarding_completed?: boolean | null
          reading_goal?: Database["public"]["Enums"]["reading_goal"] | null
          streak_days?: number | null
          total_xp?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      experience_level: "iniciante" | "intermediario" | "avancado"
      highlight_color: "yellow" | "green" | "blue" | "pink" | "purple"
      reading_goal: "conhecer" | "devocional" | "estudo_profundo"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      experience_level: ["iniciante", "intermediario", "avancado"],
      highlight_color: ["yellow", "green", "blue", "pink", "purple"],
      reading_goal: ["conhecer", "devocional", "estudo_profundo"],
    },
  },
} as const
