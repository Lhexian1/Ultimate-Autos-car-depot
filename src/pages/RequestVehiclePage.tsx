import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useDealership } from '../context/DealershipContext';
import { validateVehicleRequestForm, type ValidationErrors, type VehicleRequestFormValues } from '../utils/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { SEOHead } from '../components/SEOHead';

const INITIAL_VALUES: VehicleRequestFormValues = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  preferredMake: '',
  preferredModel: '',
  condition: 'Foreign Used',
  preferredYear: '',
  budgetRange: '',
  message: '',
  consent: false,
};

export function RequestVehiclePage() {
  const { submitEnquiry } = useDealership();
  const [values, setValues] = useState<VehicleRequestFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ValidationErrors<VehicleRequestFormValues>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    id: string;
    mode: 'firestore' | 'local-demo';
    summaryText: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateVehicleRequestForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        type: 'vehicle_request',
        fullName: values.fullName,
        phone: values.phone,
        whatsapp: values.whatsapp,
        email: values.email,
        preferredMake: values.preferredMake,
        preferredModel: values.preferredModel,
        condition: values.condition,
        preferredYear: values.preferredYear,
        budgetRange: values.budgetRange,
        message: values.message,
        consent: values.consent,
      });

      const summaryText = `Hello Ultimate Autos NG, I submitted a vehicle request (Ref: ${res.id}) for a ${values.preferredYear || 'recent'} ${values.preferredMake} ${values.preferredModel} (${values.condition}, Budget: ${values.budgetRange}). Name: ${values.fullName}, Phone: ${values.phone}.`;
      setSubmittedResult({ id: res.id, mode: res.mode, summaryText });
      setValues(INITIAL_VALUES);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Request a Vehicle | Ultimate Autos NG"
        description="Tell Ultimate Autos NG the foreign used or locally used vehicle you are looking for and let our Lagos team assist you."
      />

      <section className="bg-[#101114] text-white py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-semibold mb-3">
            Vehicle Request
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Request a Vehicle</h1>
          <p className="mt-4 text-base text-[#A5A7AD]">
            Share your preferred make, model, condition, and budget. Our team will review your request and follow up directly.
          </p>
        </div>
      </section>

      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-14">
        {submittedResult ? (
          <div className="bg-white border border-black/10 p-8 sm:p-10 space-y-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#C8A45D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-2xl font-bold text-[#101114]">
                  {submittedResult.mode === 'firestore'
                    ? 'Vehicle Request Submitted'
                    : 'Vehicle Request Saved Locally'}
                </h2>
                <p className="mt-2 text-sm text-[#555860] leading-relaxed">
                  {submittedResult.mode === 'firestore'
                    ? `Your vehicle request has been recorded (Reference: ${submittedResult.id}). You can also send the details directly to our WhatsApp desk for faster conversation.`
                    : `Cloud database sync was unavailable, so this request has been saved in your browser's local storage (Reference: ${submittedResult.id}) and has NOT been transmitted to the dealership server. Please click below to send it directly via WhatsApp.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppButton
                message={submittedResult.summaryText}
                label="Follow Up on WhatsApp"
              />
              <button
                type="button"
                onClick={() => setSubmittedResult(null)}
                className="px-5 py-2.5 border border-black/20 text-sm font-semibold text-[#101114] cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-black/10 p-6 sm:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="req-name" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="req-name"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="req-phone" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="req-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => setValues({ ...values, phone: e.target.value })}
                  placeholder="e.g. 0816 569 5833"
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="req-whatsapp" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  WhatsApp Number
                </label>
                <input
                  id="req-whatsapp"
                  type="tel"
                  value={values.whatsapp}
                  onChange={(e) => setValues({ ...values, whatsapp: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.whatsapp && <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>}
              </div>

              <div>
                <label htmlFor="req-email" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  id="req-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues({ ...values, email: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="req-make" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Preferred Vehicle Make *
                </label>
                <input
                  id="req-make"
                  type="text"
                  value={values.preferredMake}
                  onChange={(e) => setValues({ ...values, preferredMake: e.target.value })}
                  placeholder="e.g. Lexus, BMW, Mercedes-Benz, Toyota, Acura"
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.preferredMake && (
                  <p className="mt-1 text-xs text-red-700">{errors.preferredMake}</p>
                )}
              </div>

              <div>
                <label htmlFor="req-model" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Preferred Model *
                </label>
                <input
                  id="req-model"
                  type="text"
                  value={values.preferredModel}
                  onChange={(e) => setValues({ ...values, preferredModel: e.target.value })}
                  placeholder="e.g. RX 350, Camry, GLE"
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.preferredModel && (
                  <p className="mt-1 text-xs text-red-700">{errors.preferredModel}</p>
                )}
              </div>

              <div>
                <label htmlFor="req-condition" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Condition *
                </label>
                <select
                  id="req-condition"
                  value={values.condition}
                  onChange={(e) => setValues({ ...values, condition: e.target.value })}
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Foreign Used">Foreign Used</option>
                  <option value="Locally Used">Locally Used</option>
                  <option value="Either">Either Brand New or Pre-Owned</option>
                </select>
                {errors.condition && <p className="mt-1 text-xs text-red-700">{errors.condition}</p>}
              </div>

              <div>
                <label htmlFor="req-year" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Preferred Year
                </label>
                <input
                  id="req-year"
                  type="text"
                  value={values.preferredYear}
                  onChange={(e) => setValues({ ...values, preferredYear: e.target.value })}
                  placeholder="e.g. 2018 or 2017–2020"
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="req-budget" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Budget Range *
                </label>
                <input
                  id="req-budget"
                  type="text"
                  value={values.budgetRange}
                  onChange={(e) => setValues({ ...values, budgetRange: e.target.value })}
                  placeholder="e.g. ₦20,000,000 – ₦28,000,000"
                  className="w-full h-11 px-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.budgetRange && (
                  <p className="mt-1 text-xs text-red-700">{errors.budgetRange}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="req-notes" className="block text-xs font-semibold text-[#101114] mb-1.5">
                  Additional Requirements
                </label>
                <textarea
                  id="req-notes"
                  rows={4}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Preferred colour, interior, trim, or timeline..."
                  className="w-full p-3.5 bg-[#F5F5F3] border border-black/15 text-sm text-[#101114]"
                />
                {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
              </div>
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
                  I agree that Ultimate Autos NG may contact me by phone or WhatsApp regarding this vehicle request.
                </span>
              </label>
              {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent}</p>}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-[#C8A45D] text-[#08090B] text-sm font-semibold hover:bg-[#b5914a] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Vehicle Request'}
              </button>
              <WhatsAppButton
                message="Hello Ultimate Autos NG, I would like to request a specific vehicle."
                label="Message on WhatsApp Instead"
                variant="outline"
              />
            </div>
          </form>
        )}
      </section>
    </>
  );
}
