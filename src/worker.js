import { connect } from 'cloudflare:sockets';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

async function createMember(request, env) {
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;

  if (!supabaseUrl || !env.SUPABASE_SERVICE_ROLE_KEY) {
    const missing = [
      !supabaseUrl ? 'SUPABASE_URL' : null,
      !env.SUPABASE_SERVICE_ROLE_KEY ? 'SUPABASE_SERVICE_ROLE_KEY' : null,
    ].filter(Boolean);

    return json(
      {
        error: 'Server Supabase credentials are not configured.',
        missing,
        hint: 'These must be configured as runtime Worker bindings, not Workers Build variables.',
      },
      500
    );
  }

  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) {
    return json({ error: 'Authentication required.' }, 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }

  const {
    first_name,
    last_name,
    rank,
    cadet365_email,
    instrument,
    role,
    phone,
    temporary_password,
  } = body || {};

  if (!first_name || !last_name || !cadet365_email) {
    return json(
      { error: 'First name, last name, and email are required.' },
      400
    );
  }

  const serviceHeaders = {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
  };

  const callerResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: authorization,
    },
  });

  if (!callerResponse.ok) {
    return json({ error: 'Invalid or expired Supabase session.' }, 401);
  }

  const caller = await callerResponse.json();

  const callerProfileResponse = await fetch(
    `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(caller.id)}&select=id,role&limit=1`,
    { headers: serviceHeaders }
  );

  if (!callerProfileResponse.ok) {
    return json({ error: 'Could not verify administrator permissions.' }, 500);
  }

  const callerProfiles = await callerProfileResponse.json();
  if (!callerProfiles[0] || callerProfiles[0].role !== 'admin') {
    return json({ error: 'Unauthorized: Admin role required.' }, 403);
  }

  const temporaryPassword = String(temporary_password || '');

  if (temporaryPassword.length < 8) {
    return json({ error: 'An initial password of at least 8 characters is required.' }, 400);
  }

  const authResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
    method: 'POST',
    headers: serviceHeaders,
    body: JSON.stringify({
      email: String(cadet365_email).trim().toLowerCase(),
      password: temporaryPassword,
      email_confirm: true,
      user_metadata: {
        first_name,
        last_name,
        rank: rank || 'Cdt',
        instrument: instrument || 'Clarinet 1',
        role: role || 'member',
        phone: phone || null,
        must_change_password: true,
      },
    }),
  });

  const authResult = await authResponse.json();

  if (!authResponse.ok || !authResult.id) {
    return json(
      {
        error:
          authResult.msg ||
          authResult.message ||
          'Could not create Supabase Auth user.',
      },
      authResponse.status || 400
    );
  }

  // The Supabase on_auth_user_created trigger already creates this profile.
  // Update that row instead of inserting a second row with the same UUID.
  const profile = {
    id: authResult.id,
    first_name: String(first_name).trim(),
    last_name: String(last_name).trim(),
    rank: rank || 'Cdt',
    cadet365_email: String(cadet365_email).trim().toLowerCase(),
    instrument: instrument || 'Clarinet 1',
    role: role || 'member',
    phone: phone ? String(phone).trim() : null,
  };

  const profileResponse = await fetch(
    `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(authResult.id)}`,
    {
      method: 'PATCH',
      headers: {
        ...serviceHeaders,
        Prefer: 'return=representation',
      },
      body: JSON.stringify(profile),
    }
  );

  const profileResult = await profileResponse.json().catch(() => ({}));

  if (!profileResponse.ok || !Array.isArray(profileResult) || !profileResult[0]) {
    await fetch(
      `${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(authResult.id)}`,
      { method: 'DELETE', headers: serviceHeaders }
    );

    return json(
      {
        error:
          profileResult?.message ||
          profileResult?.msg ||
          'Auth user was created, but the profile could not be updated.',
      },
      profileResponse.status || 500
    );
  }

  return json({ profile: profileResult[0] }, 201);
}

async function updateMemberAuth(request, env) {
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  if (!supabaseUrl || !env.SUPABASE_SERVICE_ROLE_KEY) return json({ error: 'Server Supabase credentials are not configured.' }, 500);
  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return json({ error: 'Authentication required.' }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid request body.' }, 400); }
  const userId = String(body?.user_id || '');
  if (!userId) return json({ error: 'Member ID is required.' }, 400);
  const serviceHeaders = { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' };
  const callerResponse = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: authorization } });
  if (!callerResponse.ok) return json({ error: 'Invalid or expired Supabase session.' }, 401);
  const caller = await callerResponse.json();
  const adminProfileResponse = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(caller.id)}&select=id,role&limit=1`, { headers: serviceHeaders });
  const adminProfiles = adminProfileResponse.ok ? await adminProfileResponse.json() : [];
  if (adminProfiles[0]?.role !== 'admin') return json({ error: 'Unauthorized: Admin role required.' }, 403);
  const getUserResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`, { headers: serviceHeaders });
  const current = await getUserResponse.json().catch(() => ({}));
  // Supabase's raw REST admin endpoint returns the user object directly (not { user: ... }).
  if (!getUserResponse.ok || !current.id) return json({ error: current.message || current.msg || 'Could not find Auth user for this profile.' }, getUserResponse.status || 404);
  const updates = {};
  if (body.email !== undefined) {
    const email = String(body.email).trim().toLowerCase();
    if (!email) return json({ error: 'Email cannot be blank.' }, 400);
    updates.email = email;
    updates.email_confirm = true;
  }
  const metadata = { ...(current.user_metadata || {}) };
  for (const key of ['first_name', 'last_name', 'rank', 'instrument', 'role', 'phone']) if (body[key] !== undefined) metadata[key] = body[key];
  updates.user_metadata = metadata;
  const updateResponse = await fetch(`${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`, { method: 'PUT', headers: serviceHeaders, body: JSON.stringify(updates) });
  const result = await updateResponse.json().catch(() => ({}));
  if (!updateResponse.ok) return json({ error: result.msg || result.message || result.error_description || 'Could not update Auth account.' }, updateResponse.status || 400);
  return json({ success: true, user: result.user || result });
}

async function resetMemberPassword(request, env) {
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  if (!supabaseUrl || !env.SUPABASE_SERVICE_ROLE_KEY) {
    const missing = [
      !supabaseUrl ? 'SUPABASE_URL' : null,
      !env.SUPABASE_SERVICE_ROLE_KEY ? 'SUPABASE_SERVICE_ROLE_KEY' : null,
    ].filter(Boolean);

    return json(
      {
        error: 'Server Supabase credentials are not configured.',
        missing,
        hint: 'These must be configured as runtime Worker bindings, not Workers Build variables.',
      },
      500
    );
  }
  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return json({ error: 'Authentication required.' }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid request body.' }, 400); }
  const userId = String(body?.user_id || '');
  const newPassword = String(body?.new_password || '');
  if (!userId || newPassword.length < 8) {
    return json({ error: 'Member ID and a password of at least 8 characters are required.' }, 400);
  }
  const serviceHeaders = {
    apikey: env.SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
    'Content-Type': 'application/json',
  };
  const callerResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: authorization },
  });
  if (!callerResponse.ok) return json({ error: 'Invalid or expired Supabase session.' }, 401);
  const caller = await callerResponse.json();
  const callerProfileResponse = await fetch(
    `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(caller.id)}&select=id,role&limit=1`,
    { headers: serviceHeaders }
  );
  if (!callerProfileResponse.ok) return json({ error: 'Could not verify administrator permissions.' }, 500);
  const callerProfiles = await callerProfileResponse.json();
  if (!callerProfiles[0] || callerProfiles[0].role !== 'admin') return json({ error: 'Unauthorized: Admin role required.' }, 403);

  const response = await fetch(
    `${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`,
    { method: 'PUT', headers: serviceHeaders, body: JSON.stringify({ password: newPassword }) }
  );
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = result.msg || result.message || result.error_description || result.error || result.details;
    const error = typeof details === 'string' ? details : (details ? JSON.stringify(details) : 'Could not reset the member password.');
    return json({ error }, response.status || 400);
  }
  return json({ success: true });
}


async function sendGmailEmail(request, env) {
  if (!env.SUPABASE_URL && !env.VITE_SUPABASE_URL) return json({ error: 'Supabase URL is not configured.' }, 500);
  if (!env.SUPABASE_SERVICE_ROLE_KEY) return json({ error: 'Admin verification is not configured.' }, 500);
  if (!env.GMAIL_ADDRESS || !env.GMAIL_APP_PASSWORD) return json({ error: 'Gmail sender settings are missing. Add GMAIL_ADDRESS and GMAIL_APP_PASSWORD as Worker secrets.' }, 500);
  const authorization = request.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return json({ error: 'Authentication required.' }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid request body.' }, 400); }
  const to = Array.isArray(body?.to) ? body.to : [];
  const cc = Array.isArray(body?.cc) ? body.cc : [];
  const subject = String(body?.subject || '').trim();
  const message = String(body?.message || '');
  const validEmail = value => typeof value === 'string' && value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
  if (to.length + cc.length < 1 || to.length + cc.length > 150 || [...to, ...cc].some(value => !validEmail(value))) return json({ error: 'Select between 1 and 150 valid email recipients.' }, 400);
  const normalizedTo = to.map(value => value.trim().toLowerCase());
  const normalizedCc = cc.map(value => value.trim().toLowerCase());
  if (new Set([...normalizedTo, ...normalizedCc]).size !== normalizedTo.length + normalizedCc.length) return json({ error: 'An email address cannot appear in both To and CC or more than once.' }, 400);
  if (!subject || subject.length > 200 || /[\r\n]/.test(subject)) return json({ error: 'Enter a valid subject (maximum 200 characters).' }, 400);
  if (!message.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim() || message.length > 40000) return json({ error: 'Enter a message (maximum 40,000 characters).' }, 400);
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const serviceHeaders = { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` };
  const callerResponse = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: authorization } });
  if (!callerResponse.ok) return json({ error: 'Invalid or expired session.' }, 401);
  const caller = await callerResponse.json();
  const profileResponse = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(caller.id)}&select=role&limit=1`, { headers: serviceHeaders });
  const callerProfiles = profileResponse.ok ? await profileResponse.json() : [];
  if (callerProfiles[0]?.role !== 'admin') return json({ error: 'Unauthorized: Admin role required.' }, 403);
  try {
    const socket = connect({ hostname: 'smtp.gmail.com', port: 465 }, { secureTransport: 'on' });
    await socket.opened;
    const reader = socket.readable.getReader();
    const writer = socket.writable.getWriter();
    const decoder = new TextDecoder();
    let buffer = '';
    const readResponse = async () => {
      while (true) {
        const end = buffer.indexOf('\r\n');
        if (end >= 0) {
          const line = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          if (/^\d{3} /.test(line)) return line;
          continue;
        }
        const { value, done } = await reader.read();
        if (done) throw new Error('Gmail closed the SMTP connection.');
        buffer += decoder.decode(value, { stream: true });
      }
    };
    const expect = async (codes) => {
      let line;
      do { line = await readResponse(); } while (/^\d{3}-/.test(line));
      if (!codes.includes(Number(line.slice(0, 3)))) throw new Error(`Gmail SMTP error: ${line}`);
    };
    const command = async (line, codes) => { await writer.write(new TextEncoder().encode(line + '\r\n')); await expect(codes); };
    await expect([220]);
    await command('EHLO webpage.phantomflightband.workers.dev', [250]);
    await command('AUTH LOGIN', [334]);
    await command(btoa(env.GMAIL_ADDRESS), [334]);
    await command(btoa(env.GMAIL_APP_PASSWORD.replace(/\s/g, '')), [235]);
    await command(`MAIL FROM:<${env.GMAIL_ADDRESS}>`, [250]);
    const recipients = [...normalizedTo, ...normalizedCc];
    for (const recipient of recipients) await command(`RCPT TO:<${recipient}>`, [250, 251]);
    await command('DATA', [354]);
    const encodeHeader = value => `=?UTF-8?B?${btoa(unescape(encodeURIComponent(value)))}?=`;
    const safeHtml = message
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|iframe|object|embed|form|input|button)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
      .replace(/<(script|style|iframe|object|embed|form|input|button)\b[^>]*\/?\s*>/gi, '')
      .replace(/\s(on[a-z]+|src|href|contenteditable|id|class)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi, (_match, _all, doubleStyle, singleStyle) => {
        const style = doubleStyle ?? singleStyle ?? '';
        const allowed = style.split(';').map(rule => rule.trim()).filter(rule => /^(font-family|font-size|color|background-color|font-weight|font-style|text-decoration|text-align)\s*:/i.test(rule) && !/url\s*\(|expression|[<>]/i.test(rule));
        return allowed.length ? ' style="' + allowed.join('; ') + '"' : '';
      })
      .replace(/<(\/?)([a-z0-9]+)([^>]*)>/gi, (_tag, slash, name, attrs) => {
        const allowedTags = ['p','div','br','strong','b','em','i','u','s','strike','del','span','font','h1','h2','h3','ul','ol','li','blockquote'];
        if (!allowedTags.includes(name.toLowerCase())) return '';
        if (slash) return '</' + name.toLowerCase() + '>';
        let cleanAttrs = '';
        const styleMatch = attrs.match(/\sstyle="([^"]*)"/i);
        if (styleMatch) cleanAttrs += ' style="' + styleMatch[1] + '"';
        if (name.toLowerCase() === 'font') {
          const faceMatch = attrs.match(/\sface="([^"]*)"/i);
          const sizeMatch = attrs.match(/\ssize="([1-7])"/i);
          if (faceMatch && /^(Arial|Georgia|Verdana|Tahoma|Times New Roman|Courier New)$/i.test(faceMatch[1])) cleanAttrs += ' face="' + faceMatch[1] + '"';
          if (sizeMatch) cleanAttrs += ' size="' + sizeMatch[1] + '"';
        }
        return '<' + name.toLowerCase() + cleanAttrs + '>';
      });
    const header = [
      `From: 888 Band - Phantom Flight <${env.GMAIL_ADDRESS}>`,
      `To: ${normalizedTo.length ? normalizedTo.join(', ') : 'undisclosed-recipients:;'}`,
      ...(normalizedCc.length ? [`Cc: ${normalizedCc.join(', ')}`] : []),
      `Subject: ${encodeHeader(subject)}`,
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset=UTF-8',
      'Content-Transfer-Encoding: 8bit',
    ].join('\r\n');
    const safeBody = safeHtml.replace(/\r?\n/g, '\r\n').split('\r\n').map(line => line.startsWith('.') ? '.' + line : line).join('\r\n');
    const data = `${header}\r\n\r\n${safeBody}\r\n.\r\n`;
    await writer.write(new TextEncoder().encode(data));
    await expect([250]);
    await command('QUIT', [221]);
    writer.releaseLock(); reader.releaseLock(); socket.close();
    return json({ success: true, sent: recipients.length });
  } catch (error) {
    return json({ error: error?.message || 'Gmail SMTP delivery failed.' }, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/admin/send-email') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
      return sendGmailEmail(request, env);
    }

    if (url.pathname === '/api/admin/create-member') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
      return createMember(request, env);
    }

    if (url.pathname === '/api/admin/update-member-auth') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
      return updateMemberAuth(request, env);
    }

    if (url.pathname === '/api/admin/reset-member-password') {
      if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
      return resetMemberPassword(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
