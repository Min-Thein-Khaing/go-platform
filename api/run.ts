interface GoPlaygroundEvent {
  Message: string;
  Kind: 'stdout' | 'stderr';
  Delay: number;
}

interface GoPlaygroundResponse {
  Errors?: string;
  Events?: GoPlaygroundEvent[] | null;
}

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const code = req.body?.code;
  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Go code is required' });
  }

  try {
    const formBody = new URLSearchParams({
      version: '2',
      body: code,
      withVet: 'true',
    });

    const upstream = await fetch('https://go.dev/_/compile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      },
      body: formBody.toString(),
    });

    if (!upstream.ok) {
      return res
        .status(502)
        .json({ error: `Go Playground error (${upstream.status})` });
    }

    const data = (await upstream.json()) as GoPlaygroundResponse;

    let stdout = '';
    let stderr = '';
    if (Array.isArray(data.Events)) {
      for (const ev of data.Events) {
        if (ev.Kind === 'stderr') {
          stderr += ev.Message;
        } else {
          stdout += ev.Message;
        }
      }
    }

    return res.status(200).json({
      stdout,
      stderr,
      compileError: data.Errors || '',
    });
  } catch (err: any) {
    return res.status(500).json({
      error: err?.message || 'Failed to compile Go code',
    });
  }
}
