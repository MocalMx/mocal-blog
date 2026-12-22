import { getSupabaseClient } from "../lib/supabase"

/** Version of the line under the form. Change it whenever that text changes. */
export const NEWSLETTER_CONSENT_TEXT_VERSION = "2026-12-newsletter-v1"

export const NEWSLETTER_UNSUBSCRIBED_NOTICE =
  "Antes te diste de baja de los correos de Mocal. Para volver a recibirlos, actívalos en Configuración > Notificaciones."

/** With a session, subscribing also records the consent (MOC-35). It never fails the subscription. */
async function recordNewsletterConsent(supabase: ReturnType<typeof getSupabaseClient>) {
  try {
    const { data } = await supabase.auth.getSession()
    if (!data.session) return false
    const { data: consent, error } = await supabase.rpc("set_marketing_consent", {
      p_granted: true,
      p_source: "newsletter",
      p_text_version: NEWSLETTER_CONSENT_TEXT_VERSION,
    })
    if (error) throw error
    return (consent as { unsubscribed_in_brevo?: boolean } | null)?.unsubscribed_in_brevo === true
  } catch (error) {
    console.warn("set_marketing_consent failed", error)
    return false
  }
}

/**
 * Subscribe an email to the Brevo newsletter list.
 *
 * - Uses the `newsletter` list key for all blog newsletter flows; the backend resolves it to the
 *   Brevo list id of the environment (MOC-236), so no list id lives in this repo.
 * - Calls the Supabase Edge Function `create-brevo-contact`.
 */
export async function subscribeToNewsletter(email: string) {
  const trimmedEmail = email.trim()
  if (!trimmedEmail) {
    throw new Error("Email is required to subscribe to the newsletter.")
  }

  const supabase = getSupabaseClient()
  const payload = {
    email: trimmedEmail,
    list: "newsletter",
  }

  const { data, error } = await supabase.functions.invoke("create-brevo-contact", {
    body: payload,
  })

  if (error) throw error

  if ((data as any)?.error) {
    throw new Error(typeof (data as any).error === "string" ? (data as any).error : "No se pudo registrar tu correo.")
  }

  return { unsubscribed: await recordNewsletterConsent(supabase) }
}

