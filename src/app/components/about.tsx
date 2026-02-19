import { Emblem } from './emblem';

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="flex items-center gap-5 mb-6">
          <Emblem size={56} />
          <div>
            <span className="section-label">ABOUT</span>
            <h1
              className="text-foreground tracking-tight mt-1"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.1 }}
            >
              Damilola Afolabi
            </h1>
          </div>
        </div>
        <p className="text-muted-foreground max-w-xl text-sm" style={{ lineHeight: 1.7 }}>
          Building the future of African technology, one system at a time.
        </p>
        <div className="accent-line mt-8" />
      </section>

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 pb-24 md:pb-32">
        <div className="prose prose-lg max-w-none">
          <h2>Who I Am</h2>
          <p>
            I'm Damilola Afolabi, a Senior Technical Lead specializing in cloud-native and AI-native architectures. Based in Nigeria, I work at the intersection of infrastructure, product, and policy - building systems that scale and advocating for the frameworks that enable African tech to thrive.
          </p>

          <h2>What I Do</h2>
          <p>
            By day, I architect and build distributed systems for companies operating across Africa. I've designed infrastructure that processes millions of transactions, scaled platforms across five countries, and optimized systems that balance accuracy, speed, and cost.
          </p>
          <p>
            Beyond engineering, I'm deeply involved in technical education and community building. I've mentored 600+ engineers through Nigeria's 3MTT program, helped 1,500+ engineers get Kubernetes certifications through the Andela x CNCF initiative, and spoken at conferences about infrastructure patterns for African markets.
          </p>

          <h2>What I Write About</h2>
          <p>
            This blog is organized around six themes that reflect my interests and work:
          </p>
          <ul>
            <li><strong>DREAM</strong> - Essays on AI regulation, African tech ecosystems, and infrastructure governance</li>
            <li><strong>BUILD</strong> - Deep technical case studies from production systems</li>
            <li><strong>SHIP</strong> - Products and ventures I'm launching</li>
            <li><strong>LEAD</strong> - Speaking, mentorship, and community impact</li>
            <li><strong>LEARN</strong> - Free resources for engineers: guides, question banks, curricula</li>
            <li><strong>EVOLVE</strong> - Personal reflections on growth, failure, and resilience</li>
          </ul>

          <h2>My Philosophy</h2>
          <p>
            I believe that Africa's tech ecosystem has the talent, market size, and urgency to become globally significant. What we need is better infrastructure (physical and policy), more knowledge sharing, and builders who understand both global best practices and local contexts.
          </p>
          <p>
            I write to share what I'm learning, to advocate for better technical and policy frameworks, and to help engineers avoid the mistakes I've made. If even one person builds something better because of something I wrote, this blog is worth it.
          </p>

          <h2>Current Focus</h2>
          <ul>
            <li>Building Safeboxx - digital escrow platform for online transactions</li>
            <li>Launching DevOps Africa - practical DevOps training for African engineers</li>
            <li>Mentoring through 3MTT Fellowship program</li>
            <li>Writing about AI governance and compute infrastructure in Africa</li>
            <li>Speaking at conferences about multi-region architecture patterns</li>
          </ul>

          <h2>Get in Touch</h2>
          <p>
            I'm always open to conversations about:
          </p>
          <ul>
            <li>Infrastructure architecture and distributed systems</li>
            <li>Building products for African markets</li>
            <li>Technical education and mentorship</li>
            <li>AI/cloud policy and governance</li>
            <li>Speaking opportunities at conferences</li>
          </ul>
          <p>
            Reach me at{' '}
            <a href="mailto:hello@damilola.dev">hello@damilola.dev</a>{' '}
            or connect on{' '}
            <a href="https://twitter.com/damilola">Twitter</a>,{' '}
            <a href="https://linkedin.com/in/damilola">LinkedIn</a>, or{' '}
            <a href="https://github.com/damilola">GitHub</a>.
          </p>

          <h2>Colophon</h2>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)', opacity: 0.75 }}>
            This site is built with React, TypeScript, and Tailwind CSS. Typography uses Playfair Display and Jost.
            All content is written by me unless otherwise noted.
          </p>
        </div>
      </section>
    </div>
  );
}
