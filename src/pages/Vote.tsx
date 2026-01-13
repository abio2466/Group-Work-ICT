import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote as VoteIcon, CheckCircle, AlertCircle, ArrowRight, ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import CandidateCard from '@/components/candidates/CandidateCard';
import { positions, candidates, getPositionTitle } from '@/lib/mockData';
import { submitVotes } from '@/lib/storage';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Vote = () => {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  // If user has already voted
  if (user.hasVoted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-card rounded-2xl p-8 text-center border border-border"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-3">You've Already Voted!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for participating in the SUG Election 2025. Your vote has been recorded.
          </p>
          <Button onClick={() => navigate('/results')} className="gap-2">
            View Live Results
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    );
  }

  // Admin cannot vote
  if (user.role === 'admin') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-card rounded-2xl p-8 text-center border border-border"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-sug-gold/10 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-sug-gold" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-3">Admin Access</h1>
          <p className="text-muted-foreground mb-6">
            As an admin, you cannot vote but can view the election results.
          </p>
          <Button onClick={() => navigate('/results')} className="gap-2">
            View Results Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    );
  }

  const currentPosition = positions[currentStep];
  const positionCandidates = candidates.filter(c => c.position === currentPosition.id);

  const handleSelectCandidate = (candidateId: string) => {
    setSelections({ ...selections, [currentPosition.id]: candidateId });
  };

  const handleNext = () => {
    if (currentStep < positions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowConfirmDialog(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmitVotes = () => {
    setIsSubmitting(true);
    
    const voteData = Object.entries(selections).map(([position, candidateId]) => ({
      position,
      candidateId,
    }));

    const success = submitVotes(user.id, voteData);

    if (success) {
      setShowConfirmDialog(false);
      setShowSuccessDialog(true);
      refreshUser();
    } else {
      toast({
        title: 'Error',
        description: 'Failed to submit your vote. Please try again.',
        variant: 'destructive',
      });
    }

    setIsSubmitting(false);
  };

  const progress = ((currentStep + 1) / positions.length) * 100;
  const isCurrentSelected = !!selections[currentPosition.id];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="hero-gradient py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
              <VoteIcon className="w-4 h-4" />
              <span>Voting in Progress</span>
            </div>
            <span className="text-primary-foreground/80 text-sm">
              Step {currentStep + 1} of {positions.length}
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="h-2 bg-primary-foreground/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-sug-gold rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Voting Area */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPosition.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  <span>Position {currentStep + 1}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {currentPosition.title}
                </h1>
                <p className="text-muted-foreground">{currentPosition.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {positionCandidates.map((candidate) => (
                  <CandidateCard
                    key={candidate.id}
                    candidate={candidate}
                    isSelected={selections[currentPosition.id] === candidate.id}
                    showVoteButton
                    onVote={() => handleSelectCandidate(candidate.id)}
                  />
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!isCurrentSelected}
                  className="gap-2"
                >
                  {currentStep === positions.length - 1 ? (
                    <>
                      Review & Submit
                      <Send className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Next Position
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Confirm Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Confirm Your Votes</DialogTitle>
            <DialogDescription>
              Please review your selections before submitting. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 my-4">
            {positions.map((position) => {
              const selectedCandidate = candidates.find(c => c.id === selections[position.id]);
              return (
                <div key={position.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="font-medium text-sm">{position.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {selectedCandidate?.name || 'Not selected'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)} className="flex-1">
              Go Back
            </Button>
            <Button onClick={handleSubmitVotes} disabled={isSubmitting} className="flex-1 gap-2">
              {isSubmitting ? 'Submitting...' : 'Submit Votes'}
              <CheckCircle className="w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="max-w-md text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full hero-gradient flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-primary-foreground" />
          </motion.div>
          
          <DialogHeader>
            <DialogTitle className="text-2xl">Vote Submitted!</DialogTitle>
            <DialogDescription>
              Thank you for participating in the SUG Election 2025. Your vote has been securely recorded.
            </DialogDescription>
          </DialogHeader>

          <Button onClick={() => navigate('/results')} className="w-full mt-4 gap-2">
            View Live Results
            <ArrowRight className="w-4 h-4" />
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Vote;
