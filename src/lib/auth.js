import jwt from 'jsonwebtoken'
import { supabase } from './supabase'

const JWT_SECRET = process.env.JWT_SECRET

export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    return decoded
  } catch (error) {
    return null
  }
}

export async function authMiddleware(request) {
  const authHeader = request.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { user: null, error: 'Missing or invalid authorization header' }
  }

  const token = authHeader.substring(7)
  const decoded = verifyToken(token)

  if (!decoded) {
    return { user: null, error: 'Invalid token' }
  }

  // Verify user exists in database
  const { data: user, error } = await supabase
    .from('users')
    .select('id, email, name, subscription_plan, usage_count_today')
    .eq('id', decoded.userId)
    .single()

  if (error || !user) {
    return { user: null, error: 'User not found' }
  }

  return { user, error: null }
}

export async function requireAuth(request) {
  const result = await authMiddleware(request)

  if (result.error) {
    throw new Error(result.error)
  }

  return result.user
}

export async function requireSubscription(request, requiredPlan = 'pro') {
  const user = await requireAuth(request)

  if (user.subscription_plan !== requiredPlan && user.subscription_plan !== 'enterprise') {
    throw new Error('Premium subscription required')
  }

  return user
}