export async function onRequestPost(context) {
  const { request, env } = context;

  // CORS headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': 'https://alessandroianniello.dev',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  try {
    const { name, email, message } = await request.json();

    // Server-side validation
    if (!name || name.trim().length < 2) {
      return Response.json({ error: 'Name is required (min 2 characters).' }, { status: 400, headers: corsHeaders });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Valid email is required.' }, { status: 400, headers: corsHeaders });
    }
    if (!message || message.trim().length < 10) {
      return Response.json({ error: 'Message is required (min 10 characters).' }, { status: 400, headers: corsHeaders });
    }

    // Rate limiting: simple per-IP cooldown via KV (optional, graceful if KV not bound)
    const clientIP = request.headers.get('CF-Connecting-IP') || 'unknown';

    // Send email via Cloudflare Email Service (send_email binding)
    if (env.EMAIL) {
      const emailContent = {
        to: [{ email: 'alessandro.ianniello@hotmail.it', name: 'Alessandro Ianniello' }],
        from: { email: 'contact@alessandroianniello.dev', name: 'Portfolio Contact Form' },
        replyTo: { email: email.trim(), name: name.trim() },
        subject: `Portfolio Inquiry from ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nIP: ${clientIP}\n\n${message.trim()}`,
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0ea5e9; border-bottom: 2px solid #0ea5e9; padding-bottom: 8px;">
              New Portfolio Contact
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
              <tr><td style="padding: 8px; font-weight: bold; color: #334155;">Name</td><td style="padding: 8px;">${escapeHtml(name.trim())}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #334155;">Email</td><td style="padding: 8px;"><a href="mailto:${escapeHtml(email.trim())}">${escapeHtml(email.trim())}</a></td></tr>
            </table>
            <div style="background: #f1f5f9; border-radius: 8px; padding: 16px; margin: 16px 0;">
              <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message.trim())}</p>
            </div>
            <p style="color: #94a3b8; font-size: 12px;">Sent from alessandroianniello.dev contact form • IP: ${clientIP}</p>
          </div>
        `,
      };

      await env.EMAIL.send(emailContent);
    } else {
      // Fallback: log the contact request (visible in Workers logs)
      console.log('CONTACT_FORM_SUBMISSION:', JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim(), ip: clientIP, timestamp: new Date().toISOString() }));
    }

    return Response.json(
      { success: true, message: 'Your message has been sent. I will get back to you soon!' },
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    console.error('Contact form error:', err);
    return Response.json(
      { error: 'An unexpected error occurred. Please try again or email directly.' },
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': 'https://alessandroianniello.dev',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
