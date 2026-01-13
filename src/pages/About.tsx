import { motion } from 'framer-motion';
import { Info, Vote, Shield, Users, Clock, HelpCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const About = () => {
  const rules = [
    {
      icon: Vote,
      title: 'One Student, One Vote',
      description: 'Each registered student is entitled to exactly one vote per position. Multiple voting is strictly prohibited and will result in disqualification.',
    },
    {
      icon: Shield,
      title: 'Vote Confidentiality',
      description: 'Your vote is completely confidential. No one can see who you voted for, ensuring a free and fair election process.',
    },
    {
      icon: Users,
      title: 'Eligibility',
      description: 'Only registered students with valid matric numbers can participate in the election. Staff and external persons are not eligible.',
    },
    {
      icon: Clock,
      title: 'Voting Period',
      description: 'Voting is only available during the official election period. Once the deadline passes, no new votes will be accepted.',
    },
  ];

  const faqs = [
    {
      question: 'How do I register to vote?',
      answer: 'Click on the "Register" button on the homepage. Fill in your details including your name, email, matric number, department, and level. Once registered, you can immediately proceed to vote.',
    },
    {
      question: 'Can I change my vote after submitting?',
      answer: 'No, once you submit your vote, it cannot be changed. Please review your selections carefully before confirming your vote.',
    },
    {
      question: 'How do I know my vote was counted?',
      answer: 'After submitting your vote, you will receive a confirmation message. Your voting status will also be updated in your profile to show "Voted".',
    },
    {
      question: 'What if I forget my password?',
      answer: 'Currently, this is a demo application without password recovery. In a production environment, you would be able to reset your password via email.',
    },
    {
      question: 'When will the results be announced?',
      answer: 'Results are updated in real-time and can be viewed by administrators. Final results will be announced after the voting period ends.',
    },
    {
      question: 'Can I vote from my mobile phone?',
      answer: 'Yes! Our voting platform is fully responsive and works on all devices including smartphones, tablets, and desktop computers.',
    },
    {
      question: 'What happens if there is a tie?',
      answer: 'In case of a tie, the electoral committee will follow the established SUG constitution guidelines, which may include a run-off election.',
    },
    {
      question: 'How is the winner determined?',
      answer: 'The candidate with the highest number of votes for each position wins. Simple majority voting is used for all positions.',
    },
  ];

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
            <Info className="w-4 h-4" />
            About the Election
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4"
          >
            SUG Election Guide
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/80 max-w-2xl mx-auto"
          >
            Everything you need to know about the Student Union Government election process.
          </motion.p>
        </div>
      </section>

      {/* Election Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">How Voting Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our e-voting system is designed to be simple, secure, and transparent.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[
              { step: 1, title: 'Register', description: 'Create your account with your student credentials' },
              { step: 2, title: 'Login', description: 'Access your voting portal securely' },
              { step: 3, title: 'Vote', description: 'Select your preferred candidates for each position' },
              { step: 4, title: 'Confirm', description: 'Review and submit your final vote' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full hero-gradient flex items-center justify-center text-2xl font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">Election Rules</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Please familiarize yourself with these important guidelines.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {rules.map((rule, index) => (
              <motion.div
                key={rule.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center flex-shrink-0">
                    <rule.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{rule.title}</h3>
                    <p className="text-sm text-muted-foreground">{rule.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <HelpCircle className="w-4 h-4" />
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Have Questions?</h2>
            <p className="text-muted-foreground">
              Find answers to common questions about the election process.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-6">
              Contact the Electoral Committee for assistance.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-card border border-border">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium text-foreground">electoral@university.edu</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
