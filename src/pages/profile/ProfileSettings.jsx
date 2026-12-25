import React, { useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import Select from '../../components/ui/Select';
import { usersAPI } from '../../services/api';

const ProfileSettings = ({ currentUser: initialUser }) => {
  const [user, setUser] = useState(initialUser || null);
  const [loading, setLoading] = useState(!initialUser);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(initialUser?.avatar || '');

  // form fields
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [role, setRole] = useState('user');

  // API fallbacks if usersAPI is not implemented
  const fetchMe = async () => {
    if (usersAPI?.me) return usersAPI.me();
    const res = await fetch('/api/me');
    return res.ok ? res.json() : null;
  };
  const updateUser = async (id, payload, isForm = false) => {
    if (usersAPI?.update) return usersAPI.update(id, payload);
    const opts = {
      method: 'PUT',
      headers: isForm ? undefined : { 'Content-Type': 'application/json' },
      body: isForm ? payload : JSON.stringify(payload)
    };
    const res = await fetch(`/api/users/${id}`, opts);
    return res.json();
  };

  useEffect(() => {
    if (initialUser) {
      populate(initialUser);
      setLoading(false);
      return;
    }
    (async () => {
      setLoading(true);
      try {
        const res = await fetchMe();
        const u = res?.user || res;
        if (u) {
          populate(u);
          setUser(u);
        }
      } catch (e) {
        console.error('load user failed', e);
      } finally {
        setLoading(false);
      }
    })();
    // cleanup preview on unmount
    return () => {
      if (avatarPreview && avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialUser]);

  function populate(u) {
    setUser(u);
    setName(u?.name || '');
    setUsername(u?.username || '');
    setEmail(u?.email || '');
    setRole(u?.role || 'user');
    setAvatarPreview(u?.avatar || '');
  }

  const validate = () => {
    const err = {};
    if (!name.trim()) err.name = 'Name is required';
    if (!username.trim()) err.username = 'Username is required';
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) err.email = 'Valid email is required';
    if (password && password.length < 8) err.password = 'Password must be at least 8 characters';
    if (password && password !== passwordConfirm) err.passwordConfirm = 'Passwords do not match';
    return err;
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    // revoke previous blob if present
    if (avatarPreview && avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarPreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess('');
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    if (!user?.id) {
      setErrors({ submit: 'No current user id' });
      return;
    }

    try {
      setSaving(true);
      let result;
      if (avatarFile) {
        const form = new FormData();
        form.append('name', name);
        form.append('username', username);
        form.append('email', email);
        if (password) form.append('password', password);
        form.append('role', role);
        form.append('avatar', avatarFile);
        result = await updateUser(user.id, form, true);
      } else {
        const payload = { name, username, email, role };
        if (password) payload.password = password;
        result = await updateUser(user.id, payload, false);
      }

      const updated = result?.user || result?.updated || result;
      if (updated) {
        populate(updated);
        setUser((prev) => ({ ...(prev || {}), ...(updated || {}) }));
        setSuccess('Profile updated successfully');
      } else {
        setSuccess('Profile updated');
      }
    } catch (err) {
      console.error('update failed', err);
      setErrors({ submit: err?.message || 'Failed to update profile' });
    } finally {
      setSaving(false);
      setPassword('');
      setPasswordConfirm('');
    }
  };

  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-card rounded-lg border border-border">
      <h2 className="text-lg font-semibold mb-4">Profile Settings</h2>

      {success && <div className="mb-4 text-sm text-green-700 bg-green-100 p-2 rounded">{success}</div>}
      {errors.submit && <div className="mb-4 text-sm text-red-700 bg-red-100 p-2 rounded">{errors.submit}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-start space-x-6">
          <div className="w-32">
            <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
              {avatarPreview ? (
                <img src={avatarPreview} alt="avatar preview" className="w-full h-full object-cover" />
              ) : (
                <Icon name="User" size={48} />
              )}
            </div>

            <label className="mt-2 block text-xs text-muted-foreground cursor-pointer inline-flex items-center">
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              <span className="px-3 py-1 bg-primary text-white rounded text-xs">Change avatar</span>
            </label>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full rounded border border-border p-2 bg-transparent" />
              {errors.name && <div className="text-xs text-red-600 mt-1">{errors.name}</div>}
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Username</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 block w-full rounded border border-border p-2 bg-transparent" />
              {errors.username && <div className="text-xs text-red-600 mt-1">{errors.username}</div>}
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full rounded border border-border p-2 bg-transparent" />
              {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Role (optional)</label>
              <Select
                options={[
                  { value: 'user', label: 'User' },
                  { value: 'agent', label: 'Agent' },
                  { value: 'admin', label: 'Admin' }
                ]}
                value={{ value: role, label: role?.charAt(0)?.toUpperCase() + role?.slice(1) }}
                onChange={(opt) => {
                  const val = opt && typeof opt === 'object' ? opt.value : opt;
                  setRole(val);
                }}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-muted-foreground">New password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded border border-border p-2 bg-transparent" />
            {errors.password && <div className="text-xs text-red-600 mt-1">{errors.password}</div>}
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Confirm password</label>
            <input type="password" value={passwordConfirm} onChange={(e) => setPasswordConfirm(e.target.value)} className="mt-1 block w-full rounded border border-border p-2 bg-transparent" />
            {errors.passwordConfirm && <div className="text-xs text-red-600 mt-1">{errors.passwordConfirm}</div>}
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3">
          <Button variant="ghost" type="button" onClick={() => populate(user)}>
            Reset
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSettings;