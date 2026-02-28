import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Layers,
  Users,
  BarChart3,
  Calendar,
  MessageSquare,
  FileText,
  Zap,
  Shield,
  Globe,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Bot,
  Workflow,
  Bell,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Feature categories
const featureCategories = [
  {
    id: 'project',
    label: 'Project Management',
    icon: Layers,
    features: [
      {
        title: 'Kanban Boards',
        description: 'Visualize your workflow with customizable boards. Drag and drop tasks between columns.',
        icon: Layers,
      },
      {
        title: 'Gantt Charts',
        description: 'Plan and track project timelines with interactive Gantt charts.',
        icon: BarChart3,
      },
      {
        title: 'Task Dependencies',
        description: 'Set up task relationships to ensure work flows in the right order.',
        icon: Workflow,
      },
      {
        title: 'Milestone Tracking',
        description: 'Mark important project milestones and celebrate achievements.',
        icon: CheckCircle2,
      },
    ],
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    icon: Users,
    features: [
      {
        title: 'Real-time Editing',
        description: 'Work together on documents and tasks simultaneously.',
        icon: FileText,
      },
      {
        title: 'Team Chat',
        description: 'Built-in messaging for quick team communication.',
        icon: MessageSquare,
      },
      {
        title: 'Comments & Mentions',
        description: 'Discuss tasks and notify team members with @mentions.',
        icon: Bell,
      },
      {
        title: 'File Sharing',
        description: 'Share and collaborate on files with version control.',
        icon: FileText,
      },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Zap,
    features: [
      {
        title: 'Workflow Automation',
        description: 'Automate repetitive tasks with custom workflows.',
        icon: Workflow,
      },
      {
        title: 'AI Assistant',
        description: 'Get smart suggestions and automate task creation.',
        icon: Bot,
      },
      {
        title: 'Smart Scheduling',
        description: 'AI-powered scheduling to optimize team availability.',
        icon: Calendar,
      },
      {
        title: 'Recurring Tasks',
        description: 'Set up tasks that repeat on a schedule automatically.',
        icon: Clock,
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    features: [
      {
        title: 'Dashboard',
        description: 'Get a bird\'s eye view of all your projects and metrics.',
        icon: BarChart3,
      },
      {
        title: 'Time Tracking',
        description: 'Track time spent on tasks and generate reports.',
        icon: Clock,
      },
      {
        title: 'Performance Insights',
        description: 'Analyze team performance and identify bottlenecks.',
        icon: Sparkles,
      },
      {
        title: 'Custom Reports',
        description: 'Create and export custom reports for stakeholders.',
        icon: FileText,
      },
    ],
  },
];

// Additional features list
const additionalFeatures = [
  { icon: Shield, title: 'Enterprise Security', description: 'SOC 2 compliant with end-to-end encryption' },
  { icon: Globe, title: 'Global CDN', description: 'Fast access from anywhere in the world' },
  { icon: Search, title: 'Global Search', description: 'Find anything across all your projects' },
  { icon: Zap, title: 'Integrations', description: 'Connect with 100+ popular tools' },
  { icon: Clock, title: 'Offline Mode', description: 'Work without internet, sync when connected' },
  { icon: Bell, title: 'Smart Notifications', description: 'Stay updated without the noise' },
];

// Hero Section
function FeaturesHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px]" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Badge
            variant="secondary"
            className="px-4 py-2 text-sm bg-primary/10 text-primary border border-primary/20"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Powerful Features
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Everything You Need to{' '}
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Work Smarter
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Discover all the powerful features that make TaskFlow the perfect choice for
          teams of all sizes.
        </motion.p>
      </motion.div>
    </section>
  );
}

// Main Features Tabs Section
function FeaturesTabs() {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="project" className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <TabsList className="w-full max-w-2xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2 mb-12 p-2 bg-muted/50">
              {featureCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  <category.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </motion.div>

          {featureCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground text-lg">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

// Additional Features Grid
function AdditionalFeatures() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            And More
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Additional{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Features
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            More powerful features to help you and your team work better.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {additionalFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Feature Comparison
function FeatureComparison() {
  const plans = [
    { name: 'Free', features: ['5 projects', '3 team members', 'Basic analytics', '1GB storage'] },
    { name: 'Pro', features: ['Unlimited projects', '25 team members', 'Advanced analytics', '100GB storage', 'Priority support', 'Custom integrations'] },
    { name: 'Enterprise', features: ['Everything in Pro', 'Unlimited team members', 'Dedicated support', 'Unlimited storage', 'SSO & SAML', 'Custom contracts'] },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Compare
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Plan
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Compare features across different plans to find the perfect fit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 rounded-2xl border ${
                plan.name === 'Pro'
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card'
              }`}
            >
              <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-purple-800" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

          <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start Using These Features Today
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Get started for free and upgrade as you grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                View Pricing
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Features Page
export default function Features() {
  return (
    <div className="relative">
      <FeaturesHero />
      <FeaturesTabs />
      <AdditionalFeatures />
      <FeatureComparison />
      <CTASection />
    </div>
  );
}
