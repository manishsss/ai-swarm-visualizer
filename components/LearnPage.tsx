import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; icon: string; }> = ({ title, children, icon }) => (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#00A37A] hover:shadow-lg">
        <h3 className="text-xl font-bold font-space-mono text-[#00FFC6] mb-3"><span className="mr-3">{icon}</span>{title}</h3>
        <p className="text-gray-400 leading-relaxed">{children}</p>
    </div>
);

const LearnPage: React.FC = () => {
  return (
    <div className="pt-28 pb-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-space-mono text-white mb-4">
                What You Just Saw
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">The real-world Gensyn concept behind the animation.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <InfoCard title="Centralized AI Today" icon="1️⃣">
                Right now, most AI training happens in huge data centers. Only a few companies own the GPUs. Access is limited. Innovation slows.
            </InfoCard>
            <InfoCard title="The Gensyn Vision" icon="2️⃣">
                Gensyn connects thousands of independent machines into a single decentralized network for AI training. Anyone can contribute GPU power and earn.
            </InfoCard>
            <InfoCard title="How It Stays Trustless" icon="3️⃣">
                Using zk verification (Verde), Gensyn verifies that every training step is correct — without trusting anyone.
            </InfoCard>
            <InfoCard title="The Impact" icon="4️⃣">
                Open, verifiable AI compute. Global access to model training. Fair rewards for contributors.
            </InfoCard>
        </div>

        <div className="text-center mt-16">
            <a href="https://docs.gensyn.ai" target="_blank" rel="noopener noreferrer" className="btn-primary font-space-mono">
                Explore the Docs →
            </a>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;