import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { Candidate } from '@/lib/mockData';
import { Button } from '@/components/ui/button';

interface CandidateCardProps {
  candidate: Candidate;
  onVote?: () => void;
  isSelected?: boolean;
  showVoteButton?: boolean;
  voteCount?: number;
  showResults?: boolean;
  totalVotes?: number;
}

const CandidateCard = ({
  candidate,
  onVote,
  isSelected,
  showVoteButton = false,
  voteCount = 0,
  showResults = false,
  totalVotes = 0,
}: CandidateCardProps) => {
  const percentage = totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`group relative bg-card rounded-xl border overflow-hidden transition-all duration-300 ${
        isSelected
          ? 'border-primary shadow-sug-lg ring-2 ring-primary/20'
          : 'border-border hover:border-primary/30 hover:shadow-sug'
      }`}
    >
      {/* Selected Badge */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-10 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
          Selected
        </div>
      )}

      {/* Photo */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={candidate.photo}
          alt={candidate.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-bold text-lg text-foreground">{candidate.name}</h3>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <GraduationCap className="w-4 h-4" />
              {candidate.department}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {candidate.level}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {candidate.manifesto}
        </p>

        {/* Results Bar */}
        {showResults && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{voteCount} votes</span>
              <span className="font-semibold text-primary">{percentage}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full hero-gradient rounded-full"
              />
            </div>
          </div>
        )}

        {/* Vote Button */}
        {showVoteButton && (
          <Button
            onClick={onVote}
            variant={isSelected ? 'default' : 'outline'}
            className="w-full"
          >
            {isSelected ? 'Selected ✓' : 'Select Candidate'}
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default CandidateCard;
