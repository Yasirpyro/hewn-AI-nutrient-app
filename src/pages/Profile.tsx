import React, { useState, useEffect } from 'react';
import { User, LogOut, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { useGlobalContext } from '@/src/context/GlobalContext';

export default function Profile() {
  const { user, profile, loading, loginWithGoogle, logout, updateProfile } = useGlobalContext();
  const [formData, setFormData] = useState({ name: '', age: '', weight: '', goals: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        age: profile.age || '',
        weight: profile.weight || '',
        goals: profile.goals || ''
      });
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateProfile(formData);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-6 text-center animate-in fade-in duration-500 max-w-md mx-auto px-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-stone-100 text-stone-500">
          <User className="h-10 w-10" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-2">Sign in to sync</h1>
          <p className="text-stone-500">Save your progress, personal details, and get accurate macro tracking.</p>
        </div>
        <Button onClick={loginWithGoogle} className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-full py-6 shadow-md border-0 text-lg">
          <svg className="w-5 h-5 mr-3 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 mb-1">Your Profile</h1>
          <p className="text-stone-500 text-sm">Update your details to help Hewn calculate accurate macros.</p>
        </div>
      </div>

      <Card className="border-stone-200 shadow-sm overflow-hidden border-none shadow-md">
        <CardHeader className="bg-stone-50 border-b border-stone-100 flex flex-row items-center gap-4 py-5">
          <div className="h-14 w-14 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xl font-bold border-2 border-white shadow-sm overflow-hidden">
            {user.photoURL ? <img src={user.photoURL} alt="Avatar" /> : user.displayName?.charAt(0) || <User />}
          </div>
          <div className="flex-1">
            <CardTitle className="text-xl font-bold text-stone-900">{profile?.name || user.displayName || 'Hewn User'}</CardTitle>
            <p className="text-sm text-stone-500">{user.email}</p>
          </div>
          <Button variant="ghost" onClick={logout} className="text-stone-500 hover:text-stone-900 hover:bg-stone-200">
            <LogOut className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Display Name</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="Ali Khan"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Age</label>
                <input 
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="e.g. 28"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-stone-700">Weight (kg)</label>
                <input 
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="e.g. 75"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-stone-700">Fitness Goals & Context</label>
              <textarea 
                name="goals"
                value={formData.goals}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors resize-none"
                placeholder="I want to lose 5kg but I love Nihari. Help me build lean muscle..."
              />
              <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-brand-500" /> Hewn will use this to personalize advice.
              </p>
            </div>

            <div className="pt-2">
              <Button 
                type="submit" 
                disabled={saving} 
                className={`w-full md:w-auto rounded-full px-8 py-6 text-sm font-bold shadow-md transition-all ${saved ? 'bg-green-600 hover:bg-green-700' : 'bg-stone-900 hover:bg-stone-800'} text-white`}
              >
                {saving ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : saved ? 'Saved Successfully!' : 'Save Details'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
