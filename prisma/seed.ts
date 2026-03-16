import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Create a user for authoring
  const author = await prisma.user.upsert({
    where: { email: 'admin@novasoft.example.com' },
    update: {},
    create: {
      email: 'admin@novasoft.example.com',
      name: 'NovaSoft Admin',
    },
  })

  // Sample Products
  const products = [
    {
      title: 'Enterprise CRM Matrix',
      slug: 'enterprise-crm-matrix',
      description: 'The next generation of customer relationship management. Powered by AI to predict market trends and automate client interactions.',
      demoUrl: 'https://demo.novasoft.example/crm',
      details: '<h3>Why Matrix?</h3><ul><li>Predictive Lead Scoring</li><li>Real-time Data Sync</li><li>Automated Workflow Orchestrator</li></ul>',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
      authorId: author.id,
    },
    {
      title: 'Cloud Analytics Pro',
      slug: 'cloud-analytics-pro',
      description: 'Transform raw data into actionable insights with our state-of-the-art cloud processing engine.',
      demoUrl: 'https://demo.novasoft.example/analytics',
      details: '<h3>Deep Data Processing</h3><p>Handle petabytes of data with sub-second latency using our proprietary indexing technology.</p>',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
      authorId: author.id,
    },
    {
      title: 'SecureGuard AI',
      slug: 'secureguard-ai',
      description: 'Autonomous security protocols that live and breathe within your infrastructure, defending against zero-day threats in real-time.',
      demoUrl: 'https://demo.novasoft.example/security',
      details: '<h3>Uncompromising Security</h3><p>Bank-grade encryption combined with neural-network threat detection. Your data has never been safer.</p>',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop',
      authorId: author.id,
    }
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    })
  }

  // Sample Posts
  const posts = [
    {
      title: 'The Future of Neural Architectures',
      slug: 'future-of-neural-architectures',
      content: '<p>As we move into 2026, the landscape of software engineering is shifting from static codebases to fluid, self-optimizing neural architectures.</p><p>We are seeing unprecedented growth in adaptive systems that learn from user behavior to restructure their own internal logic for maximum efficiency.</p>',
      published: true,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop',
      authorId: author.id,
    },
    {
      title: 'Redefining the Seaside Workspace',
      slug: 'redefining-seaside-workspace',
      content: '<p>Architecture is no longer just about bricks and mortar. It is about the dialogue between human consciousness and the environment.</p><p>At NovaSoft, we apply these architectural principles to our UI/UX design, creating spaces that breathe and flow with the user.</p>',
      published: true,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop',
      authorId: author.id,
    }
  ]

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    })
  }

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
