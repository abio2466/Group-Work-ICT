import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Users, Vote, Trophy } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { positions, candidates, getPositionTitle } from '@/lib/mockData';
import { getVotesByPosition, getTotalVotes, getVotes } from '@/lib/storage';
import { useAuth } from '@/contexts/AuthContext';
import CandidateCard from '@/components/candidates/CandidateCard';

const CHART_COLORS = ['#1a5a3c', '#2d8659', '#3fa876', '#52ca93', '#65ecb0', '#d4a84a', '#e6bc5c'];

const Results = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const totalVotes = getTotalVotes();
  const allVotes = getVotes();

  // Check if user is admin
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (!isAdmin && !user.hasVoted) {
      navigate('/vote');
    }
  }, [user, isAdmin, navigate]);

  if (!user) return null;

  // Non-admin users who haven't voted are redirected
  if (!isAdmin && !user.hasVoted) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="hero-gradient py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground text-sm mb-6">
              <BarChart3 className="w-4 h-4" />
              {isAdmin ? 'Admin Dashboard' : 'Live Results'}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Election Results
            </h1>
            <p className="text-primary-foreground/80">
              Real-time vote counts and statistics
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-8 -mt-8">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sug"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center">
                  <Vote className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Votes</p>
                  <p className="text-2xl font-bold text-foreground">{totalVotes}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sug"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-sug-gold/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-sug-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Positions</p>
                  <p className="text-2xl font-bold text-foreground">{positions.length}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-xl p-6 border border-border shadow-sug"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Candidates</p>
                  <p className="text-2xl font-bold text-foreground">{candidates.length}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results by Position */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {positions.map((position, positionIndex) => {
            const voteCounts = getVotesByPosition(position.id);
            const positionCandidates = candidates.filter(c => c.position === position.id);
            const totalPositionVotes = Object.values(voteCounts).reduce((a, b) => a + b, 0);

            // Prepare chart data
            const chartData = positionCandidates.map(candidate => ({
              name: candidate.name.split(' ')[0],
              votes: voteCounts[candidate.id] || 0,
              fullName: candidate.name,
            }));

            // Find winner
            const winner = positionCandidates.reduce((prev, current) => {
              const prevVotes = voteCounts[prev.id] || 0;
              const currentVotes = voteCounts[current.id] || 0;
              return currentVotes > prevVotes ? current : prev;
            });
            const winnerVotes = voteCounts[winner.id] || 0;

            return (
              <motion.div
                key={position.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: positionIndex * 0.1 }}
                className="mb-16 last:mb-0"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center">
                      <span className="text-xl font-bold text-primary-foreground">
                        {positionIndex + 1}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{position.title}</h2>
                      <p className="text-muted-foreground">
                        {totalPositionVotes} {totalPositionVotes === 1 ? 'vote' : 'votes'} cast
                      </p>
                    </div>
                  </div>
                  {winnerVotes > 0 && (
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-sug-gold/10 text-sug-gold">
                      <Trophy className="w-4 h-4" />
                      <span className="text-sm font-medium">Leading: {winner.name}</span>
                    </div>
                  )}
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Chart */}
                  <div className="bg-card rounded-xl p-6 border border-border">
                    <h3 className="font-semibold text-foreground mb-4">Vote Distribution</h3>
                    {totalPositionVotes > 0 ? (
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={chartData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                            <YAxis 
                              dataKey="name" 
                              type="category" 
                              width={80}
                              stroke="hsl(var(--muted-foreground))"
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'hsl(var(--card))',
                                border: '1px solid hsl(var(--border))',
                                borderRadius: '8px',
                              }}
                              formatter={(value: number, name: string, props: any) => [
                                `${value} votes`,
                                props.payload.fullName,
                              ]}
                            />
                            <Bar dataKey="votes" radius={[0, 4, 4, 0]}>
                              {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="h-64 flex items-center justify-center text-muted-foreground">
                        No votes recorded yet
                      </div>
                    )}
                  </div>

                  {/* Candidates with results */}
                  <div className="space-y-4">
                    {positionCandidates.map((candidate) => (
                      <CandidateCard
                        key={candidate.id}
                        candidate={candidate}
                        showResults
                        voteCount={voteCounts[candidate.id] || 0}
                        totalVotes={totalPositionVotes}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Results;
