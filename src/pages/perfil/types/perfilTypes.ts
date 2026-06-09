export interface UpdateUserPayload {
  full_name: string
  email: string
  profile_type: number
  password?: string
}

export interface UpdateLocationPayload {
  city: string
  state: string
  latitude: number
  longitude: number
}