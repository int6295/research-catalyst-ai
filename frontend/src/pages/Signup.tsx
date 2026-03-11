import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Sparkles, User, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import FloatingOrbs from '@/components/FloatingOrbs';
import { authApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

const departments = ['Computer Science', 'Physics', 'Biology', 'Chemistry', 'Mathematics', 'Engineering', 'Social Sciences', 'Humanities', 'Medical Sciences', 'Other'];
const roles = ['Professor', 'Associate Professor', 'Assistant Professor', 'Post-Doc', 'PhD Scholar', 'Research Associate', 'Graduate Student'];

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [department, setDepartment] = useState('');
  const navigate = useNavigate();
  const { toast } = useToast();

  const getStrength = () => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  };
  const strength = getStrength();
  const strengthColors = ['bg-destructive', 'bg-warning', 'bg-info', 'bg-success'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authApi.signup({ email, password, full_name: fullName, institution, department });
      navigate('/dashboard');
    } catch (error: any) {
      toast({ title: 'Signup failed', description: error.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-[45%] relative bg-card overflow-hidden items-center justify-center">
        <FloatingOrbs />
        <div className="relative z-10 text-center px-12 space-y-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center animate-pulse-glow">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="font-display text-3xl font-bold text-gradient">ResearchForge AI</h2>
          <p className="text-muted-foreground">Join thousands of researchers accelerating their work</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-6">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Create your account</h1>
            <p className="text-muted-foreground mt-2">Start your research journey today</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Full Name" className="pl-10 h-11 bg-card border-border" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input type="email" placeholder="Email address" className="pl-10 h-11 bg-card border-border" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="relative">
              <Building className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Institution / University" className="pl-10 h-11 bg-card border-border" required value={institution} onChange={(e) => setInstitution(e.target.value)} />
            </div>
            <Select value={department} onValueChange={setDepartment}><SelectTrigger className="h-11 bg-card border-border"><SelectValue placeholder="Department" /></SelectTrigger><SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select>
            <Select><SelectTrigger className="h-11 bg-card border-border"><SelectValue placeholder="Role" /></SelectTrigger><SelectContent>{roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent></Select>
            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input type={showPassword ? 'text' : 'password'} placeholder="Password" className="pl-10 pr-10 h-11 bg-card border-border" required value={password} onChange={e => setPassword(e.target.value)} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">{[0, 1, 2, 3].map(i => <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < strength ? strengthColors[strength - 1] : 'bg-muted'}`} />)}</div>
                  <p className="text-xs text-muted-foreground">{strength > 0 ? strengthLabels[strength - 1] : 'Enter a password'}</p>
                </div>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input type="password" placeholder="Confirm Password" className="pl-10 h-11 bg-card border-border" required />
            </div>
            <label className="flex items-start gap-2 text-sm text-muted-foreground">
              <input type="checkbox" className="mt-0.5 rounded border-border" required />
              <span>I agree to the <span className="text-primary cursor-pointer">Terms of Service</span> and <span className="text-primary cursor-pointer">Privacy Policy</span></span>
            </label>
            <Button type="submit" className="w-full h-11 bg-gradient-primary text-primary-foreground hover:glow-primary active:scale-[0.98] transition-all" disabled={loading}>
              {loading ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : 'Create Account'}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="text-primary hover:text-primary-hover font-medium">Sign in</Link></p>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
