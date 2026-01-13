import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, GraduationCap, BookOpen, Shield, Vote, CheckCircle, XCircle, LogOut, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const profileItems = [
    { icon: Mail, label: 'Email', value: user.email },
    { icon: GraduationCap, label: 'Matric Number', value: user.matricNumber },
    { icon: BookOpen, label: 'Department', value: user.department },
    { icon: BookOpen, label: 'Level', value: user.level },
    { icon: Shield, label: 'Role', value: user.role === 'admin' ? 'Administrator' : 'Voter' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-foreground/10 backdrop-blur-sm border-4 border-primary-foreground/20 flex items-center justify-center"
          >
            <User className="w-12 h-12 text-primary-foreground" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2"
          >
            {user.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80"
          >
            {user.role === 'admin' ? 'Electoral Committee Member' : 'Registered Voter'}
          </motion.p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-12 -mt-8">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Voting Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-xl p-6 mb-8 border ${
              user.hasVoted
                ? 'bg-primary/5 border-primary/20'
                : 'bg-sug-gold/5 border-sug-gold/20'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${
                user.hasVoted ? 'bg-primary/10' : 'bg-sug-gold/10'
              }`}>
                {user.hasVoted ? (
                  <CheckCircle className="w-7 h-7 text-primary" />
                ) : (
                  <Vote className="w-7 h-7 text-sug-gold" />
                )}
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg text-foreground">
                  {user.hasVoted ? 'Vote Submitted' : 'Vote Pending'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {user.hasVoted
                    ? 'Thank you for participating in the election!'
                    : 'You haven\'t cast your vote yet.'}
                </p>
              </div>
              {!user.hasVoted && user.role !== 'admin' && (
                <Link to="/vote">
                  <Button className="gap-2">
                    Vote Now
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-xl border border-border overflow-hidden"
          >
            <div className="p-6 border-b border-border">
              <h2 className="font-bold text-lg text-foreground">Profile Information</h2>
              <p className="text-sm text-muted-foreground">Your registered details</p>
            </div>

            <div className="divide-y divide-border">
              {profileItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="flex items-center gap-4 p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Button
              variant="outline"
              onClick={handleLogout}
              className="w-full gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
