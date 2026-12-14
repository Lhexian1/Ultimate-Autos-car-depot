import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { validateContactForm, type ContactFormValues, type ValidationErrors } from '../utils/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SEOHead } from '../components/SEOHead';

const INITIAL_CONTACT: ContactFormValues = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  message: '',
  consent: false,
};

export function ContactPage() {
  const { siteContent, submitEnquiry } = useDealership();
  const [searchParams] = useSearchParams();
  const isTestDriveBooking = searchParams.get('subject') === 'test-drive';
  const [values, setValues] = useState<ContactFormValues>({
    ...INITIAL_CONTACT,
    message: isTestDriveBooking
      ? 'I would like to book a test drive / inspection at your Lagos showroom.'
      : '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactFormValues>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    id: string;
    mode: 'firestore' | 'local-demo';
    whatsappText: string;
  } | null>(null);

  useEffect(() => {
    if (isTestDriveBooking && !values.message.trim()) {
      setValues((prev) => ({
        ...prev,
        message: 'I would like to book a test drive / inspection at your Lagos showroom.',
      }));
    }
  }, [isTestDriveBooking]);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Ultimate Autos NG ${siteContent.location}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        type: 'contact',
        fullName: values.fullName,
        phone: values.phone,
        whatsapp: values.whatsapp,
        email: values.email,
        message: values.message,
        consent: values.consent,
      });

      setSubmitted({
        id: res.id,
        mode: res.mode,
        whatsappText: `Hello Ultimate Autos NG, my name is ${values.fullName} (${values.phone}). ${values.message}`,
      });
      setValues(INITIAL_CONTACT);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Ultimate Autos NG — Lagos Showroom"
        description="Contact Ultimate Autos NG on 0816 569 5833 or WhatsApp +2348165695833 to schedule a private viewing or test drive in Lagos, Nigeria."
      />

      <section className="bg-[#101114] text-white py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Speak With Ultimate Autos NG
          </h1>
          <p className="mt-4 text-base text-[#A5A7AD]">
            Call, message us on WhatsApp, or visit our Lagos showroom to enquire about brand new and certified pre-owned Lexus, BMW, Mercedes-Benz, Toyota, and Acura models.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Direct Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-black/10 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#101114]">Ultimate Autos NG</h2>
              <p className="text-xs text-[#6B6E75] mt-1">
                Luxury &amp; Executive Vehicles · Lexus, BMW, Mercedes-Benz, Toyota &amp; Acura
              </p>
            </div>

            <div className="space-y-4 text-sm text-[#101114] border-t border-black/10 pt-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-[#555860] mt-0.5">{siteContent.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a
                    href={`tel:${siteContent.whatsapp}`}
                    className="text-[#555860] hover:text-[#101114] tabular-nums mt-0.5 inline-block"
                  >
                    {siteContent.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Confirmed Hours</p>
                  <p className="text-[#555860] mt-0.5">{siteContent.sundayHours}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 space-y-3">
              <WhatsAppButton
                message="Hello Ultimate Autos NG, I would like to make an enquiry."
                label={`WhatsApp (${siteContent.whatsapp})`}
                fullWidth
              />
              <a
                href={`tel:${siteContent.whatsapp}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#101114] text-white text-sm font-semibold hover:bg-[#08090B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8A45D]" aria-hidden="true" />
                <span>Call {siteContent.phone}</span>
              </a>
            </div>
          </div>

          {/* Map / Location Reference Card */}
          <div className="bg-[#101114] text-white p-6 sm:p-8 border border-black/10">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D] font-semibold mb-2">
              Directions
            </p>
            <h3 className="text-lg font-semibold">Lekki Phase 1 Flagship Showroom</h3>
            <p className="mt-2 text-sm text-[#A5A7AD] leading-relaxed">
              {siteContent.location}
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <span>Open Location in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-white border border-black/10 p-8 sm:p-10 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-2xl font-bold text-[#101114]">
                    {submitted.mode === 'firestore'
                      ? 'Enquiry Submitted'
                      : 'Enquiry Saved Locally'}
                  </h2>
                  <p className="mt-2 text-sm text-[#555860] leading-relaxed">
                    {submitted.mode === 'firestore'
                      ? `Thank you for contacting Ultimate Autos NG. Reference: ${submitted.id}. Our team will review your message.`
                      : `Cloud database sync was unavailable, so this message was saved in local browser storage (${submitted.id}) and has NOT been sent to the dealership server. Please forward via WhatsApp below for immediate assistance.`}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <WhatsAppButton message={submitted.whatsappText} label="Send via WhatsApp" />
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-black/10 p-6 sm:p-10 space-y-5"
            >
              <h2 className="text-xl font-bold text-[#101114]">Send an Enquiry</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#101114] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-[#101114] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => setValues({ ...values, phone: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="c-whatsapp" className="block text-xs font-semibold text-[#101114] mb-1.5">
                    WhatsApp Number
                  </label>
                  <input
                    id="c-whatsapp"
                    type="tel"
                    value={values.whatsapp}
                    onChange={(e) => setValues({ ...values, whatsapp: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-[#101114] mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Tell us which vehicle you are interested in or how we can help..."
                  className="w-full p-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>

              <div>
                <label className="flex items-start gap-3 text-xs text-[#555860] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => setValues({ ...values, consent: e.target.checked })}
                    className="mt-0.5 w-4 h-4 accent-[#101114]"
                  />
                  <span>
                    I consent to Ultimate Autos NG contacting me regarding my enquiry.
                  </span>
                </label>
                {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-[#C8A45D] text-[#08090B] text-sm font-semibold hover:bg-[#b5914a] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
