import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import path from 'path';
import { promises as fs } from 'fs';

const saveLocal = true;

export async function GET(){
  try{
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, name, address, city, image FROM schools ORDER BY id DESC');
    return NextResponse.json({ ok:true, data: rows });
  } catch(e){
    return NextResponse.json({ ok:false, error: e.message }, { status: 500 });
  }
}

export async function POST(req){
  try{
    const form = await req.formData();
    const name = (form.get('name')||'').toString().trim();
    const address = (form.get('address')||'').toString().trim();
    const city = (form.get('city')||'').toString().trim();
    const state = (form.get('state')||'').toString().trim();
    const contact = (form.get('contact')||'').toString().trim();
    const email_id = (form.get('email_id')||'').toString().trim();
    const file = form.get('image');

    if (!name || !address || !city || !state || !contact || !email_id || !file) {
      return NextResponse.json({ ok:false, error: 'All fields are required' }, { status: 400 });
    }

    if (!/^\S+@\S+\.\S+$/.test(email_id)) return NextResponse.json({ ok:false, error:'Invalid email' }, { status: 400 });
    if (!/^[0-9+\-()\s]{6,20}$/.test(contact)) return NextResponse.json({ ok:false, error:'Invalid contact' }, { status: 400 });

    let imagePath = '';

    if (saveLocal) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
      await fs.mkdir(uploadDir, { recursive: true });
      const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '')}`;
      const fullPath = path.join(uploadDir, safeName);
      await fs.writeFile(fullPath, buffer);
      imagePath = `/schoolImages/${safeName}`;
    } else {
      return NextResponse.json({ ok:false, error:'Remote storage not configured' }, { status: 500 });
    }

    const pool = getPool();
    const sql = `INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(sql, [name, address, city, state, contact, imagePath, email_id]);

    return NextResponse.json({ ok:true, message:'School added successfully' });
  } catch(e){
    return NextResponse.json({ ok:false, error: e.message }, { status: 500 });
  }
}
