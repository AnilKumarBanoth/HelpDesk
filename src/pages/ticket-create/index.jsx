import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { ticketsAPI } from '../../services/api';

const TicketCreate = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Title is required';
    if (!form.description.trim()) next.description = 'Description is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await ticketsAPI.createTicket({
        title: form.title,
        description: form.description,
        priority: form.priority,
        category: form.category || null,
      });
      navigate('/ticket-list');
    } catch (err) {
      const msg = err?.response?.data?.error || 'Failed to create ticket';
      setErrors((prev) => ({ ...prev, general: msg }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-3xl mx-auto px-6 py-8">
          <button
            onClick={() => navigate('/ticket-list')}
            className="text-sm text-muted-foreground hover:text-foreground mb-6 flex items-center"
          >
            <Icon name="ArrowLeft" size={16} className="mr-2" /> Back to Tickets
          </button>

          <h1 className="text-3xl font-bold text-foreground mb-2">Create Ticket</h1>
          <p className="text-muted-foreground mb-6">Submit a new support request.</p>

          {errors.general && (
            <div className="p-3 rounded border border-red-200 bg-red-50 text-red-700 mb-4">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Title"
              name="title"
              placeholder="Brief summary of the issue"
              value={form.title}
              onChange={handleChange}
              error={errors.title}
              required
              disabled={submitting}
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Description</label>
              <textarea
                name="description"
                rows={6}
                className="w-full rounded-md border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="Describe the issue in detail"
                value={form.description}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-600">{errors.description}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                options={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                ]}
                disabled={submitting}
              />

              <Input
                label="Category (optional)"
                name="category"
                placeholder="e.g. billing, technical, feature"
                value={form.category}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" loading={submitting} iconName="Plus">
                Create Ticket
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default TicketCreate;
