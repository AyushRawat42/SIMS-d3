import { Link } from 'wouter';
import { Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { markLeadTracked, phoneFromHref, trackWhatsAppLeadClick } from '@/lib/analytics/trackLead';
import { CONTACT_DETAILS } from '@/lib/contact';
import { WHATSAPP_CONTACT } from '@/lib/site-content';
import { cn } from '@/lib/utils';

type OfficialVerificationNoticeProps = {
  showContactLink?: boolean;
  variant?: 'card' | 'compact';
  tone?: 'light' | 'dark';
  className?: string;
};

const VERIFICATION_WHATSAPP_HREF = `${WHATSAPP_CONTACT.href}?text=${encodeURIComponent(
  'Hello SIMS Admissions, I would like to verify 2027–28 eligibility, seat availability, and the official fee structure directly with the SIMS Dehradun Admissions Office.',
)}`;

export function OfficialVerificationNotice({
  showContactLink = false,
  variant = 'card',
  tone = 'light',
  className,
}: OfficialVerificationNoticeProps) {
  const primaryPhone = CONTACT_DETAILS.phones[0];

  if (variant === 'compact') {
    const isDark = tone === 'dark';
    return (
      <aside
        aria-label="Official Admissions Verification (2027–28)"
        className={cn(
          'inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm leading-snug',
          isDark
            ? 'border-white/25 bg-white/10 text-white'
            : 'border-sims-primary/20 bg-sims-surface text-sims-text',
          className,
        )}
      >
        <ShieldCheck
          className={cn('w-4 h-4 shrink-0', isDark ? 'text-amber-300' : 'text-sims-primary')}
          aria-hidden="true"
        />
        <span>
          <strong className={isDark ? 'text-white' : 'text-sims-primary'}>
            Official Admissions Verification (2027–28):
          </strong>{' '}
          Confirm 2027–28 eligibility, seats &amp; official fees directly with{' '}
          <Link
            href="/admissions"
            className={cn(
              'font-semibold underline underline-offset-2',
              isDark ? 'text-amber-300 hover:text-white' : 'text-sims-primary hover:text-sims-primary-2',
            )}
          >
            SIMS Dehradun Admissions
          </Link>
          .
        </span>
      </aside>
    );
  }

  return (
    <aside
      aria-labelledby="official-verification-heading"
      className={cn(
        'rounded-2xl border border-sims-primary/20 bg-sims-surface p-5 sm:p-6 shadow-sm',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-sims-primary text-white flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3
            id="official-verification-heading"
            className="font-display text-base sm:text-lg font-bold text-sims-primary leading-snug mb-1.5"
          >
            Official Admissions Verification (2027–28)
          </h3>
          <p className="text-sm text-sims-text leading-relaxed mb-3.5">
            For accurate 2027–28 eligibility criteria, seat availability, and the official fee
            structure, always confirm directly with the SIMS Dehradun Admissions Office.
            Third-party portals and online directories may display outdated or unverified
            information.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <a
              href={`tel:${primaryPhone.tel}`}
              className="inline-flex items-center gap-1.5 font-semibold text-sims-primary hover:text-sims-primary-2 underline underline-offset-2 min-h-[36px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </a>
            <a
              href={VERIFICATION_WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              data-lead-placement="general_inquiry"
              onClick={(event) => {
                trackWhatsAppLeadClick({
                  whatsappNumber: phoneFromHref(VERIFICATION_WHATSAPP_HREF),
                  buttonPlacement: 'general_inquiry',
                });
                markLeadTracked(event);
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0E6436] hover:text-[#094826] underline underline-offset-2 min-h-[36px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Verify via WhatsApp</span>
            </a>
            {showContactLink ? (
              <Link
                href="/contact-us"
                className="inline-flex items-center font-semibold text-sims-primary-2 hover:text-sims-primary underline underline-offset-2 min-h-[36px]"
              >
                Official Contact Office
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}
