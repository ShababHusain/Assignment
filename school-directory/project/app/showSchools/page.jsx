import SchoolCard from '@/components/SchoolCard';
import { getPool } from '@/lib/db';

async function getSchools() {
  const pool = getPool();
  const [rows] = await pool.query('SELECT id, name, address, city, image FROM schools ORDER BY id DESC');
  return rows;
}

export default async function ShowSchools() {
  const schools = await getSchools();
  return (
    <div>
      <h1>Schools</h1>
      <div className="card-grid">
        {schools.map(s => (<SchoolCard key={s.id} school={s} />))}
      </div>
    </div>
  );
}
