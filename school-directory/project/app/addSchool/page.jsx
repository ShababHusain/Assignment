'use client';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [msg, setMsg] = useState(null);

  const onSubmit = async (data) => {
    setMsg(null);
    const form = new FormData();
    Object.entries(data).forEach(([k, v]) => {
      if (k === 'image') form.append(k, v[0]); else form.append(k, v);
    });

    try {
      const res = await fetch('/api/schools', { method: 'POST', body: form });
      const j = await res.json();
      if (j.ok) { setMsg({ type: 'ok', text: j.message }); reset(); }
      else setMsg({ type: 'err', text: j.error || 'Server error' });
    } catch (e) {
      setMsg({ type: 'err', text: e.message });
    }
  };

  return (
    <div>
      <h1>Add School</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <div className="full">
          <label>School Name</label>
          <input {...register('name',{ required: 'Name is required' })} placeholder="School name" />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>
        <div className="full">
          <label>Address</label>
          <textarea {...register('address',{ required: 'Address required' })} rows={3} placeholder="Address" />
          {errors.address && <p className="error">{errors.address.message}</p>}
        </div>
        <div>
          <label>City</label>
          <input {...register('city',{ required: 'City is required' })} placeholder="City" />
          {errors.city && <p className="error">{errors.city.message}</p>}
        </div>
        <div>
          <label>State</label>
          <input {...register('state',{ required: 'State is required' })} placeholder="State" />
          {errors.state && <p className="error">{errors.state.message}</p>}
        </div>
        <div>
          <label>Contact</label>
          <input {...register('contact',{ required: 'Contact required' })} placeholder="9876543210" />
          {errors.contact && <p className="error">{errors.contact.message}</p>}
        </div>
        <div>
          <label>Email</label>
          <input type="email" {...register('email_id',{ required: 'Email required' })} placeholder="name@example.com" />
          {errors.email_id && <p className="error">{errors.email_id.message}</p>}
        </div>
        <div className="full">
          <label>School Image</label>
          <input type="file" accept="image/*" {...register('image',{ required: 'Image required' })} />
          {errors.image && <p className="error">{errors.image.message}</p>}
        </div>
        <div className="full" style={{display:'flex',gap:12}}>
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save School'}</button>
          <button type="button" onClick={() => reset()}>Reset</button>
        </div>
        {msg && (<p className={msg.type === 'ok' ? 'success' : 'error'}>{msg.text}</p>)}
      </form>
    </div>
  );
}
