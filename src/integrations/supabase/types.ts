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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          badge_key: string
          earned_at: string
          id: string
          user_id: string
        }
        Insert: {
          badge_key: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_key?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string
          created_at: string
          details: Json
          id: string
          target_email: string | null
          target_name: string | null
          target_user_id: string | null
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_id: string
          created_at?: string
          details?: Json
          id?: string
          target_email?: string | null
          target_name?: string | null
          target_user_id?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string
          created_at?: string
          details?: Json
          id?: string
          target_email?: string | null
          target_name?: string | null
          target_user_id?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          action: string | null
          arabic: string | null
          author_id: string
          category: string
          created_at: string
          english: string
          hashtags: string[]
          id: string
          image_url: string | null
          publish_date: string
          published: boolean
          title: string
          updated_at: string
        }
        Insert: {
          action?: string | null
          arabic?: string | null
          author_id: string
          category?: string
          created_at?: string
          english: string
          hashtags?: string[]
          id?: string
          image_url?: string | null
          publish_date?: string
          published?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          action?: string | null
          arabic?: string | null
          author_id?: string
          category?: string
          created_at?: string
          english?: string
          hashtags?: string[]
          id?: string
          image_url?: string | null
          publish_date?: string
          published?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          lesson_number: number
          level_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          lesson_number: number
          level_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lesson_number?: number
          level_id?: string
          user_id?: string
        }
        Relationships: []
      }
      club_events: {
        Row: {
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_en: string | null
          end_time: string | null
          event_date: string
          id: string
          published: boolean
          start_time: string | null
          title_ar: string
          title_en: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          end_time?: string | null
          event_date: string
          id?: string
          published?: boolean
          start_time?: string | null
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          end_time?: string | null
          event_date?: string
          id?: string
          published?: boolean
          start_time?: string | null
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: []
      }
      community_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      community_likes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          comments_count: number
          content: string
          created_at: string
          id: string
          image_url: string | null
          likes_count: number
          updated_at: string
          user_id: string
        }
        Insert: {
          comments_count?: number
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          likes_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          comments_count?: number
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          likes_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      conversation_members: {
        Row: {
          conversation_id: string
          joined_at: string
          last_read_at: string
          user_id: string
        }
        Insert: {
          conversation_id: string
          joined_at?: string
          last_read_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          joined_at?: string
          last_read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_members_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          created_by: string
          id: string
          is_group: boolean
          last_message_at: string
          title: string | null
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          is_group?: boolean
          last_message_at?: string
          title?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          is_group?: boolean
          last_message_at?: string
          title?: string | null
        }
        Relationships: []
      }
      course_study_time: {
        Row: {
          level_id: string
          seconds: number
          study_date: string
          updated_at: string
          user_id: string
        }
        Insert: {
          level_id: string
          seconds?: number
          study_date: string
          updated_at?: string
          user_id: string
        }
        Update: {
          level_id?: string
          seconds?: number
          study_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cowork_session_items: {
        Row: {
          created_at: string
          id: string
          menu_item_id: string | null
          name: string
          quantity: number
          session_id: string
          unit_price: number
        }
        Insert: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          name: string
          quantity: number
          session_id: string
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          menu_item_id?: string | null
          name?: string
          quantity?: number
          session_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "cowork_session_items_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cowork_session_items_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "cowork_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      cowork_sessions: {
        Row: {
          check_in: string
          check_out: string | null
          created_at: string
          created_by: string | null
          drinks_total: number | null
          hourly_rate: number
          id: string
          minutes: number | null
          paid_at: string | null
          payment_method: string | null
          receipt_no: number | null
          status: string
          time_cost: number | null
          total: number | null
          visitor_id: string
        }
        Insert: {
          check_in?: string
          check_out?: string | null
          created_at?: string
          created_by?: string | null
          drinks_total?: number | null
          hourly_rate: number
          id?: string
          minutes?: number | null
          paid_at?: string | null
          payment_method?: string | null
          receipt_no?: number | null
          status?: string
          time_cost?: number | null
          total?: number | null
          visitor_id: string
        }
        Update: {
          check_in?: string
          check_out?: string | null
          created_at?: string
          created_by?: string | null
          drinks_total?: number | null
          hourly_rate?: number
          id?: string
          minutes?: number | null
          paid_at?: string | null
          payment_method?: string | null
          receipt_no?: number | null
          status?: string
          time_cost?: number | null
          total?: number | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cowork_sessions_visitor_id_fkey"
            columns: ["visitor_id"]
            isOneToOne: false
            referencedRelation: "cowork_visitors"
            referencedColumns: ["id"]
          },
        ]
      }
      cowork_settings: {
        Row: {
          hourly_rate: number
          id: number
          updated_at: string
        }
        Insert: {
          hourly_rate?: number
          id?: number
          updated_at?: string
        }
        Update: {
          hourly_rate?: number
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      cowork_visitors: {
        Row: {
          created_at: string
          id: string
          name: string
          notes: string | null
          phone: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          phone: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string
        }
        Relationships: []
      }
      curriculum_progress: {
        Row: {
          category_slug: string
          checklists: Json
          completed_steps: number[]
          course_index: number
          created_at: string
          id: string
          notes: Json
          quiz_answers: Json
          quiz_submitted: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          category_slug: string
          checklists?: Json
          completed_steps?: number[]
          course_index: number
          created_at?: string
          id?: string
          notes?: Json
          quiz_answers?: Json
          quiz_submitted?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          category_slug?: string
          checklists?: Json
          completed_steps?: number[]
          course_index?: number
          created_at?: string
          id?: string
          notes?: Json
          quiz_answers?: Json
          quiz_submitted?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_challenge_completions: {
        Row: {
          challenge_id: string
          completed_at: string
          id: string
          is_correct: boolean
          user_id: string
          xp_earned: number
        }
        Insert: {
          challenge_id: string
          completed_at?: string
          id?: string
          is_correct?: boolean
          user_id: string
          xp_earned?: number
        }
        Update: {
          challenge_id?: string
          completed_at?: string
          id?: string
          is_correct?: boolean
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_challenge_completions_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "daily_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_challenges: {
        Row: {
          challenge_date: string
          challenge_type: string
          correct_answer: string
          created_at: string
          difficulty: string
          hint: string | null
          id: string
          options: Json
          question: string
          xp_reward: number
        }
        Insert: {
          challenge_date?: string
          challenge_type?: string
          correct_answer: string
          created_at?: string
          difficulty?: string
          hint?: string | null
          id?: string
          options?: Json
          question: string
          xp_reward?: number
        }
        Update: {
          challenge_date?: string
          challenge_type?: string
          correct_answer?: string
          created_at?: string
          difficulty?: string
          hint?: string | null
          id?: string
          options?: Json
          question?: string
          xp_reward?: number
        }
        Relationships: []
      }
      discussion_answers: {
        Row: {
          answer_text: string
          created_at: string
          id: string
          lesson_number: number
          level_id: string
          question_index: number
          question_text: string
          updated_at: string
          user_id: string
        }
        Insert: {
          answer_text: string
          created_at?: string
          id?: string
          lesson_number: number
          level_id: string
          question_index: number
          question_text: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answer_text?: string
          created_at?: string
          id?: string
          lesson_number?: number
          level_id?: string
          question_index?: number
          question_text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      drawing_submissions: {
        Row: {
          created_at: string
          id: string
          image_path: string
          lesson_number: number
          level_id: string
          note: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_path: string
          lesson_number: number
          level_id: string
          note?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_path?: string
          lesson_number?: number
          level_id?: string
          note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      flashcard_progress: {
        Row: {
          created_at: string
          ease_factor: number
          id: string
          interval_days: number
          level_id: string
          next_review: string
          repetitions: number
          user_id: string
          word: string
        }
        Insert: {
          created_at?: string
          ease_factor?: number
          id?: string
          interval_days?: number
          level_id: string
          next_review?: string
          repetitions?: number
          user_id: string
          word: string
        }
        Update: {
          created_at?: string
          ease_factor?: number
          id?: string
          interval_days?: number
          level_id?: string
          next_review?: string
          repetitions?: number
          user_id?: string
          word?: string
        }
        Relationships: []
      }
      gallery_photos: {
        Row: {
          caption: string | null
          caption_ar: string | null
          created_at: string
          id: string
          image_url: string
          sort_order: number
        }
        Insert: {
          caption?: string | null
          caption_ar?: string | null
          created_at?: string
          id?: string
          image_url: string
          sort_order?: number
        }
        Update: {
          caption?: string | null
          caption_ar?: string | null
          created_at?: string
          id?: string
          image_url?: string
          sort_order?: number
        }
        Relationships: []
      }
      group_enrollments: {
        Row: {
          created_at: string
          group_id: string
          id: string
          status: string
          student_email: string | null
          student_name: string
          student_phone: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          status?: string
          student_email?: string | null
          student_name: string
          student_phone?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          status?: string
          student_email?: string | null
          student_name?: string
          student_phone?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_enrollments_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "school_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_bookings: {
        Row: {
          attended_at: string | null
          created_at: string
          id: string
          meeting_link: string | null
          mode: string
          note: string | null
          package_id: string | null
          payment_method: string
          payment_ref: string
          slot_id: string
          status: string
          student_id: string
          teacher_id: string
          updated_at: string
        }
        Insert: {
          attended_at?: string | null
          created_at?: string
          id?: string
          meeting_link?: string | null
          mode: string
          note?: string | null
          package_id?: string | null
          payment_method: string
          payment_ref: string
          slot_id: string
          status?: string
          student_id: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          attended_at?: string | null
          created_at?: string
          id?: string
          meeting_link?: string | null
          mode?: string
          note?: string | null
          package_id?: string | null
          payment_method?: string
          payment_ref?: string
          slot_id?: string
          status?: string
          student_id?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_bookings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "tutor_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_bookings_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: true
            referencedRelation: "tutor_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          lesson_number: number
          level_id: string
          score: number | null
          user_id: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_number: number
          level_id: string
          score?: number | null
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_number?: number
          level_id?: string
          score?: number | null
          user_id?: string
        }
        Relationships: []
      }
      lesson_slide_progress: {
        Row: {
          id: string
          lesson_key: string
          reached: number
          total: number
          updated_at: string
          user_id: string
        }
        Insert: {
          id?: string
          lesson_key: string
          reached?: number
          total?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          lesson_key?: string
          reached?: number
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      level_assessment_results: {
        Row: {
          answers: Json
          completed_at: string
          id: string
          level_id: string
          passed: boolean
          score: number
          teacher_id: string | null
          teacher_note: string | null
          teacher_reviewed: boolean
          teacher_score: number | null
          total_questions: number
          updated_at: string
          user_id: string
        }
        Insert: {
          answers?: Json
          completed_at?: string
          id?: string
          level_id: string
          passed?: boolean
          score: number
          teacher_id?: string | null
          teacher_note?: string | null
          teacher_reviewed?: boolean
          teacher_score?: number | null
          total_questions: number
          updated_at?: string
          user_id: string
        }
        Update: {
          answers?: Json
          completed_at?: string
          id?: string
          level_id?: string
          passed?: boolean
          score?: number
          teacher_id?: string | null
          teacher_note?: string | null
          teacher_reviewed?: boolean
          teacher_score?: number | null
          total_questions?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      library_favorites: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          item_key: string
          item_type: string
          metadata: Json
          subtitle: string | null
          title: string
          url: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          item_key: string
          item_type: string
          metadata?: Json
          subtitle?: string | null
          title: string
          url?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          item_key?: string
          item_type?: string
          metadata?: Json
          subtitle?: string | null
          title?: string
          url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      library_history: {
        Row: {
          completed: boolean
          completed_at: string | null
          id: string
          image_url: string | null
          item_key: string
          item_type: string
          metadata: Json
          subtitle: string | null
          title: string
          url: string | null
          user_id: string
          viewed_at: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          id?: string
          image_url?: string | null
          item_key: string
          item_type: string
          metadata?: Json
          subtitle?: string | null
          title: string
          url?: string | null
          user_id: string
          viewed_at?: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          id?: string
          image_url?: string | null
          item_key?: string
          item_type?: string
          metadata?: Json
          subtitle?: string | null
          title?: string
          url?: string | null
          user_id?: string
          viewed_at?: string
        }
        Relationships: []
      }
      menu_items: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          name: string
          price: number
          section: string
          sort_order: number
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name: string
          price?: number
          section?: string
          sort_order?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          price?: number
          section?: string
          sort_order?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string
          read: boolean
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message: string
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      pcc_registrations: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          note: string | null
          phone: string
          school_or_group: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          note?: string | null
          phone: string
          school_or_group?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          note?: string | null
          phone?: string
          school_or_group?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      placement_test_results: {
        Row: {
          answers: Json
          cefr_level: string
          created_at: string
          id: string
          score: number
          time_taken_seconds: number | null
          total_questions: number
          user_id: string | null
        }
        Insert: {
          answers?: Json
          cefr_level: string
          created_at?: string
          id?: string
          score: number
          time_taken_seconds?: number | null
          total_questions?: number
          user_id?: string | null
        }
        Update: {
          answers?: Json
          cefr_level?: string
          created_at?: string
          id?: string
          score?: number
          time_taken_seconds?: number | null
          total_questions?: number
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          daily_goal_minutes: number | null
          dream: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
          youtube_intro_url: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          daily_goal_minutes?: number | null
          dream?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
          youtube_intro_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          daily_goal_minutes?: number | null
          dream?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
          youtube_intro_url?: string | null
        }
        Relationships: []
      }
      receipt_issuers: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          created_at: string
          display_name: string
          id: string
          rating: number
          text: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name: string
          id?: string
          rating?: number
          text: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          rating?: number
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      schedule_group_feed: {
        Row: {
          days: string
          end_time: string | null
          group_id: string
          level: string | null
          name: string | null
          start_time: string
          updated_at: string
        }
        Insert: {
          days: string
          end_time?: string | null
          group_id: string
          level?: string | null
          name?: string | null
          start_time: string
          updated_at?: string
        }
        Update: {
          days?: string
          end_time?: string | null
          group_id?: string
          level?: string | null
          name?: string | null
          start_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      school_attendance: {
        Row: {
          check_in: string | null
          check_out: string | null
          created_at: string | null
          id: string
          notes: string | null
          session_id: string
          status: string
          student_id_legacy: number | null
          student_name: string
        }
        Insert: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          session_id: string
          status?: string
          student_id_legacy?: number | null
          student_name: string
        }
        Update: {
          check_in?: string | null
          check_out?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          session_id?: string
          status?: string
          student_id_legacy?: number | null
          student_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "school_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      school_employees: {
        Row: {
          created_at: string | null
          id: string
          legacy_id: number | null
          name: string
          phone_number: string | null
          phone_number_2: string | null
          position: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          legacy_id?: number | null
          name: string
          phone_number?: string | null
          phone_number_2?: string | null
          position?: string
        }
        Update: {
          created_at?: string | null
          id?: string
          legacy_id?: number | null
          name?: string
          phone_number?: string | null
          phone_number_2?: string | null
          position?: string
        }
        Relationships: []
      }
      school_fixed_expenses: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          name: string
        }
        Insert: {
          amount?: number
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      school_groups: {
        Row: {
          created_at: string | null
          days: string | null
          description: string | null
          end_time: string | null
          group_time: string | null
          id: string
          is_public: boolean
          legacy_id: number | null
          level: string | null
          max_students: number | null
          name: string | null
          start_date: string | null
          start_time: string | null
          teacher_email: string | null
          teacher_employee_id: string | null
          teacher_id: number | null
          teacher_name: string | null
        }
        Insert: {
          created_at?: string | null
          days?: string | null
          description?: string | null
          end_time?: string | null
          group_time?: string | null
          id?: string
          is_public?: boolean
          legacy_id?: number | null
          level?: string | null
          max_students?: number | null
          name?: string | null
          start_date?: string | null
          start_time?: string | null
          teacher_email?: string | null
          teacher_employee_id?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
        }
        Update: {
          created_at?: string | null
          days?: string | null
          description?: string | null
          end_time?: string | null
          group_time?: string | null
          id?: string
          is_public?: boolean
          legacy_id?: number | null
          level?: string | null
          max_students?: number | null
          name?: string | null
          start_date?: string | null
          start_time?: string | null
          teacher_email?: string | null
          teacher_employee_id?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "school_groups_teacher_employee_id_fkey"
            columns: ["teacher_employee_id"]
            isOneToOne: false
            referencedRelation: "school_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      school_income: {
        Row: {
          amount: number
          category: string | null
          created_at: string | null
          date: string | null
          id: string
          legacy_id: number | null
          reason: string | null
          receipt_number: number | null
        }
        Insert: {
          amount?: number
          category?: string | null
          created_at?: string | null
          date?: string | null
          id?: string
          legacy_id?: number | null
          reason?: string | null
          receipt_number?: number | null
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string | null
          date?: string | null
          id?: string
          legacy_id?: number | null
          reason?: string | null
          receipt_number?: number | null
        }
        Relationships: []
      }
      school_newcomers: {
        Row: {
          access_method: string | null
          client_email: string | null
          client_name: string
          client_number: string | null
          created_at: string | null
          follow_up_at: string | null
          id: string
          interest: string | null
          legacy_id: number | null
          notes: string | null
          reserved: boolean | null
          status: string
          the_date: string | null
        }
        Insert: {
          access_method?: string | null
          client_email?: string | null
          client_name: string
          client_number?: string | null
          created_at?: string | null
          follow_up_at?: string | null
          id?: string
          interest?: string | null
          legacy_id?: number | null
          notes?: string | null
          reserved?: boolean | null
          status?: string
          the_date?: string | null
        }
        Update: {
          access_method?: string | null
          client_email?: string | null
          client_name?: string
          client_number?: string | null
          created_at?: string | null
          follow_up_at?: string | null
          id?: string
          interest?: string | null
          legacy_id?: number | null
          notes?: string | null
          reserved?: boolean | null
          status?: string
          the_date?: string | null
        }
        Relationships: []
      }
      school_outcome: {
        Row: {
          amount: number
          category: string | null
          created_at: string | null
          date: string | null
          id: string
          legacy_id: number | null
          reason: string | null
        }
        Insert: {
          amount?: number
          category?: string | null
          created_at?: string | null
          date?: string | null
          id?: string
          legacy_id?: number | null
          reason?: string | null
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string | null
          date?: string | null
          id?: string
          legacy_id?: number | null
          reason?: string | null
        }
        Relationships: []
      }
      school_products: {
        Row: {
          created_at: string | null
          id: string
          legacy_id: number | null
          per: string | null
          price: number | null
          price_for_members: number | null
          product: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          legacy_id?: number | null
          per?: string | null
          price?: number | null
          price_for_members?: number | null
          product: string
        }
        Update: {
          created_at?: string | null
          id?: string
          legacy_id?: number | null
          per?: string | null
          price?: number | null
          price_for_members?: number | null
          product?: string
        }
        Relationships: []
      }
      school_receipts: {
        Row: {
          certificate_authorized: boolean
          certificate_title: string | null
          created_at: string | null
          created_by: string | null
          fees: number | null
          given_by: number | null
          given_by_name: string | null
          id: string
          item_id: number | null
          item_key: string | null
          item_label: string | null
          legacy_number: number | null
          months_covered: number
          note: string | null
          paid_fees: number | null
          payment_method: string | null
          period_month: string | null
          phone_number: string | null
          public_token: string
          receipt_number: number | null
          remaining_fees: number | null
          reservation_date: string | null
          settles_receipt_id: string | null
          status: string
          student_id_legacy: number | null
          student_name: string | null
          student_record_id: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          certificate_authorized?: boolean
          certificate_title?: string | null
          created_at?: string | null
          created_by?: string | null
          fees?: number | null
          given_by?: number | null
          given_by_name?: string | null
          id?: string
          item_id?: number | null
          item_key?: string | null
          item_label?: string | null
          legacy_number?: number | null
          months_covered?: number
          note?: string | null
          paid_fees?: number | null
          payment_method?: string | null
          period_month?: string | null
          phone_number?: string | null
          public_token?: string
          receipt_number?: number | null
          remaining_fees?: number | null
          reservation_date?: string | null
          settles_receipt_id?: string | null
          status?: string
          student_id_legacy?: number | null
          student_name?: string | null
          student_record_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          certificate_authorized?: boolean
          certificate_title?: string | null
          created_at?: string | null
          created_by?: string | null
          fees?: number | null
          given_by?: number | null
          given_by_name?: string | null
          id?: string
          item_id?: number | null
          item_key?: string | null
          item_label?: string | null
          legacy_number?: number | null
          months_covered?: number
          note?: string | null
          paid_fees?: number | null
          payment_method?: string | null
          period_month?: string | null
          phone_number?: string | null
          public_token?: string
          receipt_number?: number | null
          remaining_fees?: number | null
          reservation_date?: string | null
          settles_receipt_id?: string | null
          status?: string
          student_id_legacy?: number | null
          student_name?: string | null
          student_record_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "school_receipts_settles_receipt_id_fkey"
            columns: ["settles_receipt_id"]
            isOneToOne: false
            referencedRelation: "school_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_receipts_student_record_id_fkey"
            columns: ["student_record_id"]
            isOneToOne: false
            referencedRelation: "school_students"
            referencedColumns: ["id"]
          },
        ]
      }
      school_sessions: {
        Row: {
          created_at: string | null
          group_id: number | null
          hours: number | null
          id: string
          legacy_id: number | null
          level: string | null
          session_date: string | null
          session_name: string | null
          teacher_id: number | null
          teacher_lateness: number | null
          time_from: number | null
          time_to: number | null
        }
        Insert: {
          created_at?: string | null
          group_id?: number | null
          hours?: number | null
          id?: string
          legacy_id?: number | null
          level?: string | null
          session_date?: string | null
          session_name?: string | null
          teacher_id?: number | null
          teacher_lateness?: number | null
          time_from?: number | null
          time_to?: number | null
        }
        Update: {
          created_at?: string | null
          group_id?: number | null
          hours?: number | null
          id?: string
          legacy_id?: number | null
          level?: string | null
          session_date?: string | null
          session_name?: string | null
          teacher_id?: number | null
          teacher_lateness?: number | null
          time_from?: number | null
          time_to?: number | null
        }
        Relationships: []
      }
      school_students: {
        Row: {
          access_expires_at: string | null
          access_method: string | null
          address: string | null
          birth_date: string | null
          created_at: string | null
          email: string | null
          email_subscription: boolean | null
          fees: number | null
          group_id: number | null
          id: string
          membership: string | null
          name: string
          notes: string | null
          other_interests: string | null
          paid_fees: number | null
          phone_number: string | null
          placement_test_result: string | null
          preferred_activity: string | null
          preferred_time: string | null
          reference_number: string | null
          remaining_fees: number | null
          reservation_date: string | null
          school_group_id: string | null
          status: string | null
          student_id_legacy: number | null
          student_number: number | null
          user_id: string | null
          whatsapp: string | null
          whatsapp_subscription: boolean | null
        }
        Insert: {
          access_expires_at?: string | null
          access_method?: string | null
          address?: string | null
          birth_date?: string | null
          created_at?: string | null
          email?: string | null
          email_subscription?: boolean | null
          fees?: number | null
          group_id?: number | null
          id?: string
          membership?: string | null
          name: string
          notes?: string | null
          other_interests?: string | null
          paid_fees?: number | null
          phone_number?: string | null
          placement_test_result?: string | null
          preferred_activity?: string | null
          preferred_time?: string | null
          reference_number?: string | null
          remaining_fees?: number | null
          reservation_date?: string | null
          school_group_id?: string | null
          status?: string | null
          student_id_legacy?: number | null
          student_number?: number | null
          user_id?: string | null
          whatsapp?: string | null
          whatsapp_subscription?: boolean | null
        }
        Update: {
          access_expires_at?: string | null
          access_method?: string | null
          address?: string | null
          birth_date?: string | null
          created_at?: string | null
          email?: string | null
          email_subscription?: boolean | null
          fees?: number | null
          group_id?: number | null
          id?: string
          membership?: string | null
          name?: string
          notes?: string | null
          other_interests?: string | null
          paid_fees?: number | null
          phone_number?: string | null
          placement_test_result?: string | null
          preferred_activity?: string | null
          preferred_time?: string | null
          reference_number?: string | null
          remaining_fees?: number | null
          reservation_date?: string | null
          school_group_id?: string | null
          status?: string | null
          student_id_legacy?: number | null
          student_number?: number | null
          user_id?: string | null
          whatsapp?: string | null
          whatsapp_subscription?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "school_students_school_group_id_fkey"
            columns: ["school_group_id"]
            isOneToOne: false
            referencedRelation: "school_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      study_time: {
        Row: {
          created_at: string
          id: string
          seconds: number
          study_date: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          seconds?: number
          study_date?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          seconds?: number
          study_date?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      teacher_applications: {
        Row: {
          about: string | null
          admin_note: string | null
          availability: string | null
          created_at: string
          cv_link: string | null
          email: string
          experience_years: number
          full_name: string
          id: string
          phone: string
          qualifications: string | null
          status: string
          subjects: string
          teaching_mode: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          about?: string | null
          admin_note?: string | null
          availability?: string | null
          created_at?: string
          cv_link?: string | null
          email: string
          experience_years?: number
          full_name: string
          id?: string
          phone: string
          qualifications?: string | null
          status?: string
          subjects: string
          teaching_mode?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          about?: string | null
          admin_note?: string | null
          availability?: string | null
          created_at?: string
          cv_link?: string | null
          email?: string
          experience_years?: number
          full_name?: string
          id?: string
          phone?: string
          qualifications?: string | null
          status?: string
          subjects?: string
          teaching_mode?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      tutor_packages: {
        Row: {
          classes_total: number
          classes_used: number
          created_at: string
          id: string
          mode: string
          note: string | null
          payment_method: string
          payment_ref: string
          price: number
          status: string
          student_id: string
          teacher_id: string
          updated_at: string
        }
        Insert: {
          classes_total?: number
          classes_used?: number
          created_at?: string
          id?: string
          mode?: string
          note?: string | null
          payment_method: string
          payment_ref: string
          price?: number
          status?: string
          student_id: string
          teacher_id: string
          updated_at?: string
        }
        Update: {
          classes_total?: number
          classes_used?: number
          created_at?: string
          id?: string
          mode?: string
          note?: string | null
          payment_method?: string
          payment_ref?: string
          price?: number
          status?: string
          student_id?: string
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tutor_profiles: {
        Row: {
          bio: string | null
          display_name: string | null
          headline: string | null
          is_listed: boolean
          languages: string | null
          photo_url: string | null
          specialties: string | null
          standalone: boolean
          teacher_id: string
          updated_at: string
          video_url: string | null
        }
        Insert: {
          bio?: string | null
          display_name?: string | null
          headline?: string | null
          is_listed?: boolean
          languages?: string | null
          photo_url?: string | null
          specialties?: string | null
          standalone?: boolean
          teacher_id?: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          bio?: string | null
          display_name?: string | null
          headline?: string | null
          is_listed?: boolean
          languages?: string | null
          photo_url?: string | null
          specialties?: string | null
          standalone?: boolean
          teacher_id?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: []
      }
      tutor_reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          rating: number
          student_id: string
          teacher_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          rating: number
          student_id?: string
          teacher_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          rating?: number
          student_id?: string
          teacher_id?: string
        }
        Relationships: []
      }
      tutor_slots: {
        Row: {
          created_at: string
          id: string
          price: number
          start_at: string
          teacher_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          price?: number
          start_at: string
          teacher_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          price?: number
          start_at?: string
          teacher_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_xp: {
        Row: {
          created_at: string
          current_streak: number
          id: string
          last_activity_date: string | null
          longest_streak: number
          total_xp: number
          user_id: string
        }
        Insert: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          total_xp?: number
          user_id: string
        }
        Update: {
          created_at?: string
          current_streak?: number
          id?: string
          last_activity_date?: string | null
          longest_streak?: number
          total_xp?: number
          user_id?: string
        }
        Relationships: []
      }
      xp_award_events: {
        Row: {
          amount: number
          awarded_at: string
          id: string
          source: string
          source_key: string
          user_id: string
        }
        Insert: {
          amount: number
          awarded_at?: string
          id?: string
          source: string
          source_key: string
          user_id: string
        }
        Update: {
          amount?: number
          awarded_at?: string
          id?: string
          source?: string
          source_key?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_user_xp_award: {
        Args: {
          _amount: number
          _source: string
          _source_key: string
          _user_id: string
        }
        Returns: {
          current_streak: number
          longest_streak: number
          total_xp: number
          xp_earned: number
        }[]
      }
      authorize_certificate: {
        Args: { _authorized: boolean; _receipt_id: string; _title: string }
        Returns: boolean
      }
      award_learning_activity_xp: {
        Args: { _activity: string; _score?: number }
        Returns: {
          current_streak: number
          longest_streak: number
          total_xp: number
          xp_earned: number
        }[]
      }
      book_tutor_package: {
        Args: {
          _mode: string
          _note: string
          _payment_method: string
          _payment_ref: string
          _teacher_id: string
        }
        Returns: string
      }
      book_tutor_slot: {
        Args: {
          _mode: string
          _note: string
          _payment_method: string
          _payment_ref: string
          _slot_id: string
        }
        Returns: string
      }
      booked_slot_ids: { Args: never; Returns: string[] }
      complete_lesson: {
        Args: { _lesson_number: number; _level_id: string; _score?: number }
        Returns: {
          completed: boolean
          current_streak: number
          longest_streak: number
          total_xp: number
          xp_earned: number
        }[]
      }
      complete_teacher_level_review: {
        Args: { _note?: string; _result_id: string }
        Returns: boolean
      }
      cowork_add_item: {
        Args: { _menu_item: string; _qty: number; _session: string }
        Returns: undefined
      }
      cowork_check_in: { Args: { _visitor: string }; Returns: string }
      cowork_checkout: { Args: { _session: string }; Returns: undefined }
      cowork_mark_paid: {
        Args: { _method: string; _paid?: boolean; _session: string }
        Returns: undefined
      }
      create_group_conversation: {
        Args: { _member_ids: string[]; _title: string }
        Returns: string
      }
      create_receipt:
        | {
            Args: {
              _item_key: string
              _new_student_name?: string
              _new_student_phone?: string
              _note?: string
              _paid: number
              _payment_date?: string
              _payment_method?: string
              _period_month?: string
              _price?: number
              _receipt_number?: number
              _settles_receipt_id?: string
              _status?: string
              _student_record_id?: string
            }
            Returns: {
              id: string
              public_token: string
              receipt_number: number
              student_record_id: string
            }[]
          }
        | {
            Args: {
              _given_by?: string
              _item_key: string
              _new_student_name?: string
              _new_student_phone?: string
              _note?: string
              _paid: number
              _payment_date?: string
              _payment_method?: string
              _period_month?: string
              _price?: number
              _receipt_number?: number
              _settles_receipt_id?: string
              _status?: string
              _student_record_id?: string
            }
            Returns: {
              id: string
              public_token: string
              receipt_number: number
              student_record_id: string
            }[]
          }
      credit_study_time: {
        Args: {
          _course: string
          _course_cap?: number
          _day: string
          _seconds: number
          _user: string
        }
        Returns: undefined
      }
      get_admin_access_stats: {
        Args: never
        Returns: {
          new_today_count: number
          new_week_count: number
          waiting_count: number
          with_access_count: number
        }[]
      }
      get_cohort_analytics: {
        Args: never
        Returns: {
          cohort_month: string
          completed_count: number
          enrolled_at: string
          enrollment_id: string
          group_days: string
          group_id: string
          group_level: string
          level_id: string
          status: string
          student_name: string
          teacher_email: string
          teacher_name: string
          user_id: string
        }[]
      }
      get_gallery_photos: {
        Args: { _limit?: number }
        Returns: {
          caption: string
          caption_ar: string
          created_at: string
          id: string
          image_url: string
          sort_order: number
        }[]
      }
      get_leaderboard_xp: {
        Args: { _limit?: number }
        Returns: {
          current_streak: number
          last_activity_date: string
          longest_streak: number
          total_xp: number
          user_id: string
        }[]
      }
      get_my_certificates: {
        Args: never
        Returns: {
          id: string
          issued_at: string
          receipt_number: number
          student_name: string
          title: string
        }[]
      }
      get_or_create_direct_conversation: {
        Args: { _other_user: string }
        Returns: string
      }
      get_public_profiles: {
        Args: { _user_ids: string[] }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
        }[]
      }
      get_public_reviews: {
        Args: { _limit?: number }
        Returns: {
          created_at: string
          display_name: string
          id: string
          is_mine: boolean
          rating: number
          text: string
        }[]
      }
      get_public_school_groups: {
        Args: never
        Returns: {
          days: string
          description: string
          end_time: string
          id: string
          is_public: boolean
          level: string
          max_students: number
          start_time: string
          teacher_name: string
        }[]
      }
      get_receipt_by_token: {
        Args: { _token: string }
        Returns: {
          fees: number
          given_by_name: string
          issued_at: string
          item_label: string
          note: string
          paid_fees: number
          payment_method: string
          period_month: string
          phone_number: string
          receipt_number: number
          remaining_fees: number
          status: string
          student_name: string
        }[]
      }
      get_recent_signups: {
        Args: { _limit?: number }
        Returns: {
          avatar_url: string
          block_reason: string
          created_at: string
          email: string
          full_name: string
          has_access: boolean
          id: string
          is_student: boolean
          role: Database["public"]["Enums"]["app_role"]
        }[]
      }
      get_school_group_teacher_email: {
        Args: { _group_id: string }
        Returns: string
      }
      get_student_activity_feed: {
        Args: { _limit?: number; _user_id: string }
        Returns: {
          amount: number
          detail: string
          happened_at: string
          kind: string
          title: string
        }[]
      }
      get_student_slide_progress: {
        Args: { _user_id: string }
        Returns: {
          lesson_key: string
          reached: number
          total: number
          updated_at: string
        }[]
      }
      get_study_leaderboard: {
        Args: { _days?: number }
        Returns: {
          courses: Json
          days_studied: number
          email: string
          full_name: string
          total_seconds: number
          user_id: string
        }[]
      }
      get_teacher_group_enrollments: {
        Args: never
        Returns: {
          created_at: string
          group_days: string
          group_id: string
          group_level: string
          id: string
          status: string
          student_name: string
        }[]
      }
      get_teacher_level_assessments: {
        Args: never
        Returns: {
          completed_at: string
          id: string
          level_id: string
          passed: boolean
          score: number
          student_name: string
          teacher_note: string
          teacher_reviewed: boolean
          teacher_score: number
          total_questions: number
          user_id: string
        }[]
      }
      get_teacher_student_lessons: {
        Args: { _user_id: string }
        Returns: {
          completed: boolean
          completed_at: string
          created_at: string
          lesson_number: number
          level_id: string
          score: number
        }[]
      }
      get_teacher_students_progress: {
        Args: never
        Returns: {
          avg_accuracy: number
          current_streak: number
          enrolled_at: string
          group_days: string
          group_id: string
          group_level: string
          in_progress_count: number
          last_activity_date: string
          lessons_completed: number
          status: string
          student_name: string
          total_xp: number
          user_id: string
        }[]
      }
      get_tutor_reviews: {
        Args: { _teacher_id: string }
        Returns: {
          comment: string
          created_at: string
          id: string
          rating: number
          student_name: string
        }[]
      }
      get_tutors: {
        Args: never
        Returns: {
          avatar_url: string
          avg_rating: number
          bio: string
          full_name: string
          has_account: boolean
          headline: string
          id: string
          is_listed: boolean
          languages: string
          lesson_count: number
          review_count: number
          specialties: string
          student_count: number
          video_url: string
        }[]
      }
      grade_final_exam: {
        Args: { _note?: string; _result_id: string; _teacher_score: number }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      invite_tutor: { Args: { _user_id: string }; Returns: undefined }
      is_conversation_member: {
        Args: { _conv: string; _user: string }
        Returns: boolean
      }
      is_current_user_member: { Args: never; Returns: boolean }
      is_group_teacher: { Args: { _group_id: string }; Returns: boolean }
      is_listed_tutor: { Args: { _teacher_id: string }; Returns: boolean }
      is_public_group: { Args: { _group_id: string }; Returns: boolean }
      log_course_seconds: {
        Args: { _level_id: string; _seconds: number }
        Returns: undefined
      }
      log_study_seconds: {
        Args: { _seconds: number }
        Returns: {
          today_seconds: number
          total_seconds: number
          week_seconds: number
        }[]
      }
      mark_my_class: {
        Args: { _booking_id: string; _status: string }
        Returns: string
      }
      next_receipt_number: { Args: never; Returns: number }
      notify_admins: {
        Args: {
          _link?: string
          _message: string
          _title: string
          _type?: string
        }
        Returns: number
      }
      notify_students: {
        Args: {
          _link?: string
          _message: string
          _title: string
          _type?: string
        }
        Returns: number
      }
      placement_answer_key: { Args: { _question_id: number }; Returns: number }
      record_payment: {
        Args: {
          _fees: number
          _note: string
          _paid_fees: number
          _payment_date: string
          _payment_method: string
          _period_month: string
          _phone_number: string
          _student_name: string
          _user_id: string
        }
        Returns: string
      }
      review_tutor: {
        Args: { _comment: string; _rating: number; _teacher_id: string }
        Returns: undefined
      }
      student_covers_month: {
        Args: { _month: string; _student_id: string }
        Returns: boolean
      }
      submit_daily_challenge: {
        Args: { _answer: string; _challenge_id: string }
        Returns: {
          correct_answer: string
          is_correct: boolean
          xp_earned: number
        }[]
      }
      submit_level_assessment: {
        Args: {
          _answers: Json
          _level_id: string
          _score: number
          _total_questions: number
        }
        Returns: string
      }
      submit_placement_test: {
        Args: { _answers: Json; _time_taken_seconds?: number }
        Returns: {
          cefr_level: string
          id: string
          score: number
          total_questions: number
        }[]
      }
      sync_my_achievements: { Args: never; Returns: undefined }
      sync_user_achievements: { Args: { _user_id: string }; Returns: undefined }
      update_group_enrollment_status: {
        Args: { _enrollment_id: string; _status: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "student" | "teacher" | "secretary"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "student", "teacher", "secretary"],
    },
  },
} as const
