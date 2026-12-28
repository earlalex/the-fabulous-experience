// pages/contact/contact.js — The Fabulous Experience Comic, Guest & Sponsor Form Controller
import { contentDB } from '../../core/db.js';
import { toast } from '../../utils/toast.js';

export async function initContactPage() {
  const form = document.getElementById('fe-contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const topic = document.getElementById('fe-topic')?.value || 'General';
    const name = document.getElementById('fe-name')?.value.trim() || '';
    const email = document.getElementById('fe-email')?.value.trim() || '';
    const social = document.getElementById('fe-social')?.value.trim() || '';
    const msg = document.getElementById('fe-msg')?.value.trim() || '';
    if (!name || !email || !msg) {
      toast.error('Please complete all required fields.');
      return;
    }
    try {
      await contentDB.registerOrMergeUser({
        name,
        email,
        role: 'prospect',
        lastInquiry: { topic, social, msg, date: new Date().toISOString() }
      });
      toast.success(`Received! Our Fabulous Experience producers will follow up on your "${topic}" inquiry shortly.`);
      form.reset();
    } catch {
      toast.error('Unable to submit right now — email contact@thefabulousexperience.com directly.');
    }
  });
}
