import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Palette, Key, Database, Info, Camera } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { getStoredUser, userApi, authApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'api', label: 'API Keys', icon: Key },
  { id: 'data', label: 'Data', icon: Database },
  { id: 'about', label: 'About', icon: Info },
];

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const storedUser = getStoredUser();
  const { toast } = useToast();

  const [fullName, setFullName] = useState(storedUser?.full_name || '');
  const [institution, setInstitution] = useState(storedUser?.institution || '');
  const [department, setDepartment] = useState(storedUser?.department || '');
  const [bio, setBio] = useState(storedUser?.bio || '');

  const handleSaveProfile = async () => {
    try {
      await userApi.updateProfile({ full_name: fullName, institution, department, bio });
      toast({ title: 'Profile updated', description: 'Your profile has been saved.' });
    } catch {
      toast({ title: 'Update failed', description: 'Could not update profile. Is the backend running?', variant: 'destructive' });
    }
  };

  const initials = (storedUser?.full_name || 'U')
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex gap-8 max-w-5xl">
      {/* Sidebar */}
      <div className="w-48 flex-shrink-0 space-y-1">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === t.id ? 'bg-primary/10 text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 space-y-6">
        {activeTab === 'profile' && (
          <>
            <h3 className="font-display text-xl font-bold text-foreground">Profile</h3>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground text-2xl font-bold relative group cursor-pointer">
                {initials}
                <div className="absolute inset-0 rounded-full bg-background/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-5 h-5 text-foreground" />
                </div>
              </div>
              <div>
                <p className="font-semibold text-foreground">{storedUser?.full_name || 'User'}</p>
                <p className="text-sm text-muted-foreground">{storedUser?.email || ''}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm text-muted-foreground">Full Name</label><Input value={fullName} onChange={e => setFullName(e.target.value)} className="mt-1 bg-card border-border" /></div>
              <div><label className="text-sm text-muted-foreground">Email</label><Input value={storedUser?.email || ''} className="mt-1 bg-card border-border" disabled /></div>
              <div><label className="text-sm text-muted-foreground">Institution</label><Input value={institution} onChange={e => setInstitution(e.target.value)} className="mt-1 bg-card border-border" /></div>
              <div><label className="text-sm text-muted-foreground">Department</label><Input value={department} onChange={e => setDepartment(e.target.value)} className="mt-1 bg-card border-border" /></div>
            </div>
            <div><label className="text-sm text-muted-foreground">Bio</label><Textarea value={bio} onChange={e => setBio(e.target.value)} className="mt-1 bg-card border-border" /></div>
            <div className="flex gap-3">
              <Button onClick={handleSaveProfile} className="bg-gradient-primary text-primary-foreground hover:glow-primary">Save Changes</Button>
              <Button variant="outline" onClick={() => authApi.logout()}>Sign Out</Button>
            </div>
          </>
        )}
        {activeTab === 'appearance' && (
          <>
            <h3 className="font-display text-xl font-bold text-foreground">Appearance</h3>
            <div className="glass-dark rounded-xl p-5 space-y-4">
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Theme</p>
                <div className="flex gap-3">
                  {['System', 'Dark', 'Light'].map(t => (
                    <button key={t} className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all first:bg-primary/10 first:text-primary first:border-primary/30">{t}</button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
        {activeTab === 'api' && (
          <>
            <h3 className="font-display text-xl font-bold text-foreground">API Keys</h3>
            <p className="text-sm text-muted-foreground">Your API keys are encrypted and stored securely.</p>
            {['OpenAI API Key', 'Semantic Scholar API Key', 'Hugging Face Token'].map(k => (
              <div key={k} className="glass-dark rounded-xl p-4">
                <label className="text-sm font-medium text-foreground">{k}</label>
                <div className="flex gap-2 mt-2">
                  <Input type="password" placeholder={`Enter your ${k}`} className="bg-card border-border" />
                  <Button variant="outline" size="sm">Save</Button>
                </div>
              </div>
            ))}
          </>
        )}
        {activeTab === 'data' && (
          <>
            <h3 className="font-display text-xl font-bold text-foreground">Data Management</h3>
            <div className="space-y-4">
              <Button variant="outline">Export All Data (JSON)</Button>
              <div>
                <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">Delete Account</Button>
                <p className="text-xs text-muted-foreground mt-1">This action is irreversible.</p>
              </div>
            </div>
          </>
        )}
        {activeTab === 'about' && (
          <>
            <h3 className="font-display text-xl font-bold text-foreground">About ResearchForge AI</h3>
            <div className="glass-dark rounded-xl p-5 space-y-3">
              <p className="text-sm text-muted-foreground">Version 1.0.0</p>
              <p className="text-sm text-muted-foreground">An AI-powered academic research assistant with 7 autonomous agents for literature discovery, gap analysis, methodology design, and grant proposal generation.</p>
              <p className="text-sm text-muted-foreground">Built with React, TypeScript, Tailwind CSS, and Framer Motion.</p>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default SettingsPage;
