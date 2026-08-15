import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { CertificateItem } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({ certificates }) => {
  return (
    <section id="certificates" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Credentials & Mastery"
          title="Verified Certifications & Skill Badges"
          subtitle="Validated skill assessments in Java programming, algorithmic problem solving, and relational database queries."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <TiltCard maxTilt={5} scale={1.02} glowColor="rgba(167, 139, 250, 0.16)">
                <GlassCard className="p-5 sm:p-6 h-full flex flex-col justify-between" glow glowColor="violet">
                  
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="p-2.5 rounded-2xl bg-violet-500/10 text-violet-300 border border-violet-400/25">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-lg text-white tracking-tight">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-mono text-violet-300 mt-1 font-medium">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      <span>Issued: {cert.issueDate}</span>
                    </div>

                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-violet-500/10 border border-violet-500/15 text-violet-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {cert.credentialUrl && (
                    <div className="pt-3.5 mt-3.5 border-t border-violet-500/15">
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-violet-300 hover:text-white hover:underline cursor-pointer"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
