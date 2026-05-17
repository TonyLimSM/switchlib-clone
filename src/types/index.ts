export type Region = 'na' | 'eu' | 'jp' | 'as'

export interface Game {
  id: string
  title: string
  slug: string
  cover_url: string | null
  publisher: string | null
  developer: string | null
  genre: string[] | null
  release_na: string | null
  release_eu: string | null
  release_jp: string | null
  release_as: string | null
  is_limited: boolean
  is_upcoming: boolean
  description: string | null
  created_at: string
}

export interface Profile {
  id: string
  username: string
  display_name: string | null
  avatar_url: string | null
  bio: string | null
  created_at: string
}

export interface CollectionEntry {
  id: string
  user_id: string
  game_id: string
  added_at: string
  notes: string | null
  game?: Game
}

export interface WishlistEntry {
  id: string
  user_id: string
  game_id: string
  added_at: string
  game?: Game
}

export interface PreorderEntry {
  id: string
  user_id: string
  game_id: string
  added_at: string
  game?: Game
}

export type ListType = 'collection' | 'wishlist' | 'preorder'
