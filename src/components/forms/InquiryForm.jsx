import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { submitBusinessInquiry } from '../../services/api';

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-surface-canvas px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-royal focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-royal/20';

export default function InquiryForm({ defaultBusinessType = 'Retailer', submitLabel = 'Submit Business Inquiry' }) {
  const [serverError, setServerError] = useState('');
  const [submitResult, setSubmitResult] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      companyName: '',
      businessEmail: '',
      phoneNumber: '',
      businessType: defaultBusinessType,
      cityState: '',
      deviceVolume: '50 - 250 devices / month',
      message: '',
    },
  });

  const onSubmit = async (values) => {
    setServerError('');
    setSubmitResult(null);
    try {
      const response = await submitBusinessInquiry(values);
      setSubmitResult(response);
      reset({ ...values, message: '' });
    } catch (err) {
      setServerError(err.message || 'Submission failed. Please verify your details and try again.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-elevated space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-brand-deep mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your full name"
            className={INPUT_CLASS}
            {...register('fullName', {
              required: 'Full name is required.',
              minLength: { value: 2, message: 'Enter at least 2 characters.' },
            })}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-brand-deep mb-1.5">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="Store, distributor, or institution name"
            className={INPUT_CLASS}
            {...register('companyName', {
              required: 'Company name is required.',
            })}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-sm font-semibold text-brand-deep mb-1.5">
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            placeholder="name@company.com"
            className={INPUT_CLASS}
            {...register('businessEmail', {
              required: 'Business email is required.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address.',
              },
            })}
          />
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-red-600">{errors.businessEmail.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-semibold text-brand-deep mb-1.5">
            Phone Number *
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            className={INPUT_CLASS}
            {...register('phoneNumber', {
              required: 'Phone number is required.',
              pattern: {
                value: /^[0-9+\-\s()]{7,18}$/,
                message: 'Enter a valid phone number.',
              },
            })}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessType" className="block text-sm font-semibold text-brand-deep mb-1.5">
            Business Type *
          </label>
          <select
            id="businessType"
            className={INPUT_CLASS}
            {...register('businessType', { required: 'Please select a business type.' })}
          >
            <option value="Retailer">Mobile Retailer</option>
            <option value="Distributor">Regional Distributor</option>
            <option value="NBFC / Lending Partner">NBFC / Lending Partner</option>
            <option value="Multi-Store Chain">Multi-Store Retail Chain</option>
            <option value="Other">Other Financing Business</option>
          </select>
        </div>

        <div>
          <label htmlFor="cityState" className="block text-sm font-semibold text-brand-deep mb-1.5">
            City and State *
          </label>
          <input
            id="cityState"
            type="text"
            placeholder="e.g., Pune, Maharashtra"
            className={INPUT_CLASS}
            {...register('cityState', { required: 'City and state are required.' })}
          />
          {errors.cityState && (
            <p className="mt-1 text-xs text-red-600">{errors.cityState.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="deviceVolume" className="block text-sm font-semibold text-brand-deep mb-1.5">
          Estimated Monthly Device Volume *
        </label>
        <select
          id="deviceVolume"
          className={INPUT_CLASS}
          {...register('deviceVolume', { required: 'Please select an estimated volume.' })}
        >
          <option value="Under 50 devices / month">Under 50 devices / month</option>
          <option value="50 - 250 devices / month">50 - 250 devices / month</option>
          <option value="250 - 1,000 devices / month">250 - 1,000 devices / month</option>
          <option value="1,000+ devices / month">1,000+ devices / month</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-deep mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your retail counters, distribution territory, or lending workflow goals..."
          className={INPUT_CLASS}
          {...register('message', {
            required: 'Please include a short message about your requirements.',
            minLength: { value: 10, message: 'Please provide at least 10 characters.' },
          })}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {submitResult && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-brand-deep"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <div>
            <div className="font-bold">Inquiry Recorded</div>
            <p className="mt-0.5 text-xs text-slate-700 leading-relaxed">{submitResult.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm sm:text-base font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all duration-200 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            {submitLabel}
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
