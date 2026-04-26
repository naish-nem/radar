import React from 'react';
import { ACCOUNTS, STAGE_CONFIG } from '../data/mockData';
import { Users, ChevronRight } from 'lucide-react';
import { AccountDetailView } from './AccountDetailView';
import { useNavigation } from './NavigationContext';

interface Props {
  targetSlug?: string | null;
}

export const BrainBrowser: React.FC<Props> = ({ targetSlug }) => {
  const [selectedSlug, setSelectedSlug] = React.useState<string | null>(null);
  const { navigateToAccount } = useNavigation();

  // If a target slug is passed from outside (e.g., clicking an account link elsewhere), use it
  const activeSlug = targetSlug || selectedSlug;
  const selected = ACCOUNTS.find(a => a.slug === activeSlug);

  if (selected) {
    return (
      <AccountDetailView
        account={selected}
        onBack={() => {
          setSelectedSlug(null);
          // If we were deep-linked, navigate back to accounts list
          if (targetSlug) {
            navigateToAccount('');
          }
        }}
      />
    );
  }

  return (
    <div className="brain-browser">
      <div className="brain-browser-inner">
        <div style={{ marginBottom: 'var(--space-xl)' }}>
          <h1 style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-md)',
          }}>
            <Users size={24} />
            Accounts
          </h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-size-md)' }}>
            All your accounts. Click any to see the full picture.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {ACCOUNTS.map(acc => {
            const statusEmoji = acc.statusFlag === 'cold' ? '🔴' : acc.statusFlag === 'stale' ? '🟡' : acc.statusFlag === 'warm' ? '🟡' : '🟢';
            return (
              <div
                key={acc.id}
                onClick={() => setSelectedSlug(acc.slug)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 'var(--space-lg)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-hover)';
                  (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-hover)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateX(4px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLDivElement).style.background = 'var(--bg-secondary)';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateX(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--text-muted)',
                    minWidth: 140,
                  }}>
                    /accounts/{acc.slug}.md
                  </span>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{acc.name}</span>
                  <span className={`tag tag-stage ${acc.stage}`}>{STAGE_CONFIG[acc.stage].label}</span>
                  <span className={`tag tag-status ${acc.statusFlag}`}>{statusEmoji}</span>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
