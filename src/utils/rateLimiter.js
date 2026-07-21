import { supabase } from '../lib/supabase'

export async function checkRateLimit(userId) {
  try {
    // Get user's current usage
    const { data: user, error } = await supabase
      .from('users')
      .select('usage_count_today, last_usage')
      .eq('id', userId)
      .single()

    if (error) {
      throw error
    }

    // Reset usage if it's a new day
    const now = new Date()
    const lastUsage = user.last_usage ? new Date(user.last_usage) : new Date(0)
    const isSameDay = lastUsage.toDateString() === now.toDateString()

    if (!isSameDay) {
      // Reset usage count
      await supabase
        .from('users')
        .update({
          usage_count_today: 0,
          last_usage: now.toISOString()
        })
        .eq('id', userId)

      // Return false for free users (they can use it)
      return false
    }

    // Check if free user has exceeded limit
    if (user.usage_count_today >= 3) {
      return true
    }

    return false
  } catch (error) {
    console.error('Rate limit check error:', error)
    // On error, allow the request to proceed
    return false
  }
}

export async function getRemainingSessions(userId) {
  try {
    const { data: user } = await supabase
      .from('users')
      .select('usage_count_today, subscription_plan')
      .eq('id', userId)
      .single()

    if (user.subscription_plan === 'free') {
      return Math.max(0, 3 - user.usage_count_today)
    }

    return null // Unlimited for paid users
  } catch (error) {
    console.error('Get remaining sessions error:', error)
    return 0
  }
}