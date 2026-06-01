import { NextResponse } from 'next/server';
import { insforge } from '@/lib/insforge';

export async function POST(request: Request) {
  try {
    // 1. Authenticate
    const authHeader = request.headers.get('authorization');
    const apiKeyHeader = request.headers.get('x-api-key');
    
    const secret = process.env.WEBHOOK_SECRET;
    
    if (!secret) {
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    const isValidBearer = authHeader === `Bearer ${secret}`;
    const isValidApiKey = apiKeyHeader === secret;

    if (!isValidBearer && !isValidApiKey) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse Payload
    const body = await request.json();
    const { supabase_id, titulo, tema, resumen, cuerpo, fecha_publicacion } = body;

    // 3. Validate Payload
    if (!supabase_id || !titulo || !cuerpo) {
      return NextResponse.json(
        { error: 'Missing required fields: supabase_id, titulo, cuerpo' },
        { status: 400 }
      );
    }

    // 4. Insert into InsForge Database
    const { data, error } = await insforge.database
      .from('articles')
      .insert([
        {
          supabase_id,
          titulo,
          tema,
          resumen,
          cuerpo,
          fecha_publicacion: fecha_publicacion || new Date().toISOString()
        }
      ])
      .select();

    if (error) {
      console.error('Error inserting article:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    // 5. Return Success
    return NextResponse.json(
      { status: 'success', message: 'Noticia publicada', post_id: data?.[0]?.id },
      { status: 201 }
    );

  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
