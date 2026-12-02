
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "admin_actions": {
                  Row: {
                    "action": string,"actor": string,"at": string,"id": number,"payload": NonNullable<Json>
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor": string,"at"?: string,"id"?: never,"payload"?: NonNullable<Json>
                  }
                  Update: {
                    "action"?: string,"actor"?: string,"at"?: string,"id"?: never,"payload"?: NonNullable<Json>
                  }
                  Relationships: [
                    
                  ]
                },"bot_runs": {
                  Row: {
                    "bot_index": number,"day_number": number,"initials": string,"points": number,"points_exact": number
                  }
                  ComputedFields: never
                  Insert: {
                    "bot_index": number,"day_number": number,"initials": string,"points": number,"points_exact"?: number
                  }
                  Update: {
                    "bot_index"?: number,"day_number"?: number,"initials"?: string,"points"?: number,"points_exact"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "bot_runs_day_number_fkey"
      columns: ["day_number"]
isOneToOne: false
      referencedRelation: "days"
      referencedColumns: ["day_number"]
    }
                  ]
                },"day_questions": {
                  Row: {
                    "day_number": number,"question_id": string,"slot": number,"voided": boolean
                  }
                  ComputedFields: never
                  Insert: {
                    "day_number": number,"question_id": string,"slot": number,"voided"?: boolean
                  }
                  Update: {
                    "day_number"?: number,"question_id"?: string,"slot"?: number,"voided"?: boolean
                  }
                  Relationships: [
                    {
      foreignKeyName: "day_questions_day_number_fkey"
      columns: ["day_number"]
isOneToOne: false
      referencedRelation: "days"
      referencedColumns: ["day_number"]
    },{
      foreignKeyName: "day_questions_question_id_fkey"
      columns: ["question_id"]
isOneToOne: true
      referencedRelation: "questions"
      referencedColumns: ["id"]
    }
                  ]
                },"days": {
                  Row: {
                    "date": string,"day_number": number,"prepared_at": string | null,"seed_model_version": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "date": string,"day_number": number,"prepared_at"?: string | null,"seed_model_version"?: string | null
                  }
                  Update: {
                    "date"?: string,"day_number"?: number,"prepared_at"?: string | null,"seed_model_version"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"guesses": {
                  Row: {
                    "beat_count": number | null,"busted": boolean | null,"crowd_size": number | null,"deadline": string,"id": string,"idempotency_key": string | null,"locked_at": string | null,"points": number | null,"points_exact": number | null,"question_id": string,"run_id": string,"shown_at": string,"slot": number,"value": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "beat_count"?: number | null,"busted"?: boolean | null,"crowd_size"?: number | null,"deadline": string,"id"?: string,"idempotency_key"?: string | null,"locked_at"?: string | null,"points"?: number | null,"points_exact"?: number | null,"question_id": string,"run_id": string,"shown_at"?: string,"slot": number,"value"?: number | null
                  }
                  Update: {
                    "beat_count"?: number | null,"busted"?: boolean | null,"crowd_size"?: number | null,"deadline"?: string,"id"?: string,"idempotency_key"?: string | null,"locked_at"?: string | null,"points"?: number | null,"points_exact"?: number | null,"question_id"?: string,"run_id"?: string,"shown_at"?: string,"slot"?: number,"value"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "guesses_question_id_fkey"
      columns: ["question_id"]
isOneToOne: false
      referencedRelation: "questions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "guesses_run_id_fkey"
      columns: ["run_id"]
isOneToOne: false
      referencedRelation: "runs"
      referencedColumns: ["id"]
    }
                  ]
                },"initials_blocklist": {
                  Row: {
                    "initials": string
                  }
                  ComputedFields: never
                  Insert: {
                    "initials": string
                  }
                  Update: {
                    "initials"?: string
                  }
                  Relationships: [
                    
                  ]
                },"players": {
                  Row: {
                    "best_streak": number,"created_at": string,"id": string,"initials": string | null,"last_played_day": number | null,"plan": string,"streak": number
                  }
                  ComputedFields: never
                  Insert: {
                    "best_streak"?: number,"created_at"?: string,"id": string,"initials"?: string | null,"last_played_day"?: number | null,"plan"?: string,"streak"?: number
                  }
                  Update: {
                    "best_streak"?: number,"created_at"?: string,"id"?: string,"initials"?: string | null,"last_played_day"?: number | null,"plan"?: string,"streak"?: number
                  }
                  Relationships: [
                    
                  ]
                },"purchases": {
                  Row: {
                    "created_at": string,"id": string,"player_id": string,"product": string,"status": string,"stripe_customer_id": string | null,"stripe_session_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"player_id": string,"product": string,"status": string,"stripe_customer_id"?: string | null,"stripe_session_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"player_id"?: string,"product"?: string,"status"?: string,"stripe_customer_id"?: string | null,"stripe_session_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "purchases_player_id_fkey"
      columns: ["player_id"]
isOneToOne: false
      referencedRelation: "players"
      referencedColumns: ["id"]
    }
                  ]
                },"question_stats": {
                  Row: {
                    "bust_rate": number | null,"day_number": number,"histogram": Json | null,"median": number | null,"n_real": number,"question_id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "bust_rate"?: number | null,"day_number": number,"histogram"?: Json | null,"median"?: number | null,"n_real"?: number,"question_id": string,"updated_at"?: string
                  }
                  Update: {
                    "bust_rate"?: number | null,"day_number"?: number,"histogram"?: Json | null,"median"?: number | null,"n_real"?: number,"question_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "question_stats_day_number_fkey"
      columns: ["day_number"]
isOneToOne: false
      referencedRelation: "days"
      referencedColumns: ["day_number"]
    },{
      foreignKeyName: "question_stats_question_id_fkey"
      columns: ["question_id"]
isOneToOne: false
      referencedRelation: "questions"
      referencedColumns: ["id"]
    }
                  ]
                },"questions": {
                  Row: {
                    "active": boolean,"answer": number,"as_of": string | null,"confidence": string | null,"created_at": string,"difficulty": number,"id": string,"question": string,"review": string | null,"scale": string,"short": string | null,"source": string | null,"spread": number | null,"subtopic": string | null,"topic": string,"unit": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"answer": number,"as_of"?: string | null,"confidence"?: string | null,"created_at"?: string,"difficulty": number,"id": string,"question": string,"review"?: string | null,"scale": string,"short"?: string | null,"source"?: string | null,"spread"?: number | null,"subtopic"?: string | null,"topic": string,"unit"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"answer"?: number,"as_of"?: string | null,"confidence"?: string | null,"created_at"?: string,"difficulty"?: number,"id"?: string,"question"?: string,"review"?: string | null,"scale"?: string,"short"?: string | null,"source"?: string | null,"spread"?: number | null,"subtopic"?: string | null,"topic"?: string,"unit"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"rate_limits": {
                  Row: {
                    "hits": number,"key": string,"window_start": string
                  }
                  ComputedFields: never
                  Insert: {
                    "hits"?: number,"key": string,"window_start": string
                  }
                  Update: {
                    "hits"?: number,"key"?: string,"window_start"?: string
                  }
                  Relationships: [
                    
                  ]
                },"runs": {
                  Row: {
                    "crowd_size": number | null,"day_number": number,"finished_at": string | null,"id": string,"mode": string,"percentile": number | null,"player_id": string,"points": number | null,"points_exact": number | null,"rank": number | null,"started_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "crowd_size"?: number | null,"day_number": number,"finished_at"?: string | null,"id"?: string,"mode"?: string,"percentile"?: number | null,"player_id": string,"points"?: number | null,"points_exact"?: number | null,"rank"?: number | null,"started_at"?: string
                  }
                  Update: {
                    "crowd_size"?: number | null,"day_number"?: number,"finished_at"?: string | null,"id"?: string,"mode"?: string,"percentile"?: number | null,"player_id"?: string,"points"?: number | null,"points_exact"?: number | null,"rank"?: number | null,"started_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "runs_day_number_fkey"
      columns: ["day_number"]
isOneToOne: false
      referencedRelation: "days"
      referencedColumns: ["day_number"]
    },{
      foreignKeyName: "runs_player_id_fkey"
      columns: ["player_id"]
isOneToOne: false
      referencedRelation: "players"
      referencedColumns: ["id"]
    }
                  ]
                },"seed_crowds": {
                  Row: {
                    "created_at": string,"model_version": string,"question_id": string,"size": number,"sorted_values": (number)[]
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"model_version": string,"question_id": string,"size": number,"sorted_values": (number)[]
                  }
                  Update: {
                    "created_at"?: string,"model_version"?: string,"question_id"?: string,"size"?: number,"sorted_values"?: (number)[]
                  }
                  Relationships: [
                    {
      foreignKeyName: "seed_crowds_question_id_fkey"
      columns: ["question_id"]
isOneToOne: false
      referencedRelation: "questions"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "admin_apply_rescore":
{ Args: { "p_action": string,"p_actor": string,"p_bots": Json,"p_day": number,"p_guesses": Json,"p_payload": Json,"p_runs": Json }; Returns: undefined
                           },
"play_board":
{ Args: { "p_day": number,"p_keys": (string)[],"p_maxes": (number)[],"p_n": number,"p_player": string }; Returns: Json
                           },
"play_context":
{ Args: { "p_day": number,"p_keys": (string)[],"p_maxes": (number)[],"p_player": string }; Returns: Json
                           },
"play_finish":
{ Args: { "p_day": number,"p_exact": number,"p_now": string,"p_player": string,"p_points": number,"p_run": string }; Returns: Json
                           },
"play_lock":
{ Args: { "p_answer": number,"p_guess": string,"p_now": string,"p_question": string,"p_run": string,"p_seed_beat": number,"p_seed_size": number,"p_value": number,"p_voided": boolean }; Returns: Json
                           },
"play_show":
{ Args: { "p_create": boolean,"p_day": number,"p_deadline": string,"p_player": string,"p_question": string,"p_shown": string,"p_slot": number }; Returns: Json
                           },
"player_json":
{ Args: { "p_player": string }; Returns: Json
                           },
"question_json":
{ Args: { "p_slot": number,"p_voided": boolean,"q": Omit<Database["public"]['Tables']["questions"]['Row'], Database["public"]['Tables']["questions"]['ComputedFields']> }; Returns: Json
                           },
"rate_hit":
{ Args: { "p_key": string,"p_max": number,"p_window_seconds": number }; Returns: boolean
                           },
"rate_hit_many":
{ Args: { "p_keys": (string)[],"p_maxes": (number)[],"p_window_seconds": number }; Returns: boolean
                           },
"rate_sweep":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"real_crowd":
{ Args: { "p_answer": number,"p_question": string,"p_run": string,"p_value": number }; Returns: {
              "below": number,"busts": number,"size": number
            }[]
                           },
"run_guesses_json":
{ Args: { "p_run": string }; Returns: Json
                           },
"run_json":
{ Args: { "p_day": number,"p_player": string }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
