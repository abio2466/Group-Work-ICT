import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import CandidateCard from '@/components/candidates/CandidateCard';
import { candidates, positions, getPositionTitle } from '@/lib/mockData';

const Candidates = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground text-sm mb-6"
          >
            <Users className="w-4 h-4" />
            Meet Your Candidates
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
          >
            Election Candidates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/80 max-w-2xl mx-auto"
          >
            Learn about each candidate and their vision for our student community. Make an informed choice.
          </motion.p>
        </div>
      </section>

      {/* Candidates by Position */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {positions.map((position, positionIndex) => {
            const positionCandidates = candidates.filter(c => c.position === position.id);
            
            return (
              <motion.div
                key={position.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: positionIndex * 0.1 }}
                className="mb-16 last:mb-0"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">
                      {positionIndex + 1}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{position.title}</h2>
                    <p className="text-muted-foreground">{position.description}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {positionCandidates.map((candidate, index) => (
                    <CandidateCard
                      key={candidate.id}
                      candidate={candidate}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Candidates;
