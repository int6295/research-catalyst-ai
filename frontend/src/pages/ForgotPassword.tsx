import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import FloatingOrbs from '@/components/FloatingOrbs';

const ForgotPassword = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <FloatingOrbs />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-md glass-dark rounded-2xl p-8 mx-4">
        {sent ? (
          <div className="text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-success mx-auto" />
            <h2 className="font-display text-2xl font-bold text-foreground">Check your email</h2>
            <p className="text-muted-foreground text-sm">We've sent a password reset link to your email address.</p>
            <Link to="/login"><Button variant="outline" className="mt-4"><ArrowLeft className="mr-2 w-4 h-4" /> Back to Sign In</Button></Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">Reset your password</h2>
              <p className="text-muted-foreground text-sm mt-2">Enter your email and we'll send you a reset link</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input type="email" placeholder="Email address" className="pl-10 h-11 bg-card border-border" required />
              </div>
              <Button type="submit" className="w-full h-11 bg-gradient-primary text-primary-foreground hover:glow-primary">Send Reset Link</Button>
            </form>
            <Link to="/login" className="flex items-center gap-2 text-sm text-primary hover:text-primary-hover justify-center"><ArrowLeft className="w-4 h-4" /> Back to Sign In</Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
