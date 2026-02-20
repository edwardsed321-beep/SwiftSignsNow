import { useState } from 'react';
import { Check, ChevronRight, Upload, CheckCircle } from 'lucide-react';
import { supabase } from '../utils/supabase';
import PayInvoiceCTA from '../components/PayInvoiceCTA';

const PRODUCT_TYPES = [
  'Banner',
  'Yard Sign',
  'Window Decal',
  'Wall Graphics',
  'Stickers',
  'Other'
];

const BANNER_SIZES = ['2x4 ft', '3x6 ft', '4x8 ft', '5x10 ft', 'Custom'];
const YARD_SIGN_SIZES = ['12x18"', '18x24"', '24x18"', '24x32"'];

const MATERIALS = {
  Banner: ['13oz vinyl', '18oz vinyl (heavy duty)', 'Mesh (wind-resistant)'],
  'Yard Sign': ['4mm coroplast', '6mm coroplast', 'Aluminum'],
  'Window Decal': ['Clear vinyl', 'White vinyl', 'Perforated vinyl', 'Frosted vinyl'],
  'Wall Graphics': ['Premium vinyl', 'Fabric', 'Adhesive vinyl'],
  Stickers: ['Gloss vinyl', 'Matte vinyl', 'Clear vinyl', 'Holographic']
};

export default function Quote() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    productType: '',
    size: '',
    customSize: '',
    quantity: 1,
    material: '',
    hasArtwork: false,
    needsDesign: false,
    timeline: 'Standard',
    deliveryMethod: 'Pickup',
    deliveryAddress: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    businessName: '',
    notes: '',
    requestCall: false,
    preferredContactTime: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalSteps = 5;

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.productType !== '';
      case 2:
        return formData.size !== '' && formData.material !== '';
      case 3:
        return formData.hasArtwork || formData.needsDesign;
      case 4:
        return true;
      case 5:
        return (
          formData.customerName !== '' &&
          formData.customerEmail !== '' &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)
        );
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('quotes').insert([
        {
          product_type: formData.productType,
          size: formData.size,
          custom_size: formData.customSize,
          quantity: formData.quantity,
          material: formData.material,
          has_artwork: formData.hasArtwork,
          needs_design: formData.needsDesign,
          timeline: formData.timeline,
          delivery_method: formData.deliveryMethod,
          delivery_address: formData.deliveryAddress,
          customer_name: formData.customerName,
          customer_email: formData.customerEmail,
          customer_phone: formData.customerPhone,
          business_name: formData.businessName,
          notes: formData.notes,
          request_call: formData.requestCall,
          preferred_contact_time: formData.preferredContactTime
        }
      ]);

      if (error) throw error;
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting quote:', error);
      alert('There was an error submitting your quote. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSizeOptions = () => {
    switch (formData.productType) {
      case 'Banner':
        return BANNER_SIZES;
      case 'Yard Sign':
        return YARD_SIGN_SIZES;
      case 'Magnets':
        return MAGNET_SIZES;
      default:
        return ['Custom'];
    }
  };

  const getMaterialOptions = () => {
    return MATERIALS[formData.productType as keyof typeof MATERIALS] || ['Standard'];
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-red-50 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Quote Submitted!</h2>
          <p className="text-xl text-slate-600 mb-8">
            Thank you for your request. We'll review your quote and get back to you within 2 hours
            during business hours.
          </p>
          <div className="bg-slate-50 rounded-xl p-6 mb-8">
            <p className="text-slate-700 mb-2">
              <span className="font-semibold">Confirmation sent to:</span>
            </p>
            <p className="text-red-600 font-semibold">{formData.customerEmail}</p>
          </div>
          <button
            onClick={() => (window.location.hash = '/')}
            className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-orange-500 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Instant Quote</h1>
            <p className="text-red-100">
              Answer a few quick questions and we'll get back to you fast
            </p>
          </div>

          <div className="p-8">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                {[...Array(totalSteps)].map((_, index) => (
                  <div key={index} className="flex items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        index + 1 < step
                          ? 'bg-green-500 text-white'
                          : index + 1 === step
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {index + 1 < step ? <Check className="w-5 h-5" /> : index + 1}
                    </div>
                    {index < totalSteps - 1 && (
                      <div
                        className={`h-1 flex-1 mx-2 transition-all ${
                          index + 1 < step ? 'bg-green-500' : 'bg-slate-200'
                        }`}
                      ></div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-center text-slate-600 font-semibold">
                Step {step} of {totalSteps}
              </p>
            </div>

            <div className="min-h-[400px]">
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    What do you need?
                  </h2>
                  <p className="text-slate-600">Select the product type</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {PRODUCT_TYPES.map((type) => (
                      <button
                        key={type}
                        onClick={() => updateFormData('productType', type)}
                        className={`p-6 rounded-xl border-2 transition-all text-left ${
                          formData.productType === type
                            ? 'border-red-600 bg-red-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-slate-900">{type}</span>
                          {formData.productType === type && (
                            <Check className="w-6 h-6 text-red-600" />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Size & Material
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Size
                    </label>
                    <div className="grid md:grid-cols-3 gap-3">
                      {getSizeOptions().map((size) => (
                        <button
                          key={size}
                          onClick={() => updateFormData('size', size)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            formData.size === size
                              ? 'border-red-600 bg-red-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="font-semibold text-slate-900">{size}</span>
                        </button>
                      ))}
                    </div>
                    {formData.size === 'Custom' && (
                      <input
                        type="text"
                        value={formData.customSize}
                        onChange={(e) => updateFormData('customSize', e.target.value)}
                        placeholder="Enter custom size (e.g., 10x20 ft)"
                        className="mt-3 w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) => updateFormData('quantity', parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Material
                    </label>
                    <div className="space-y-2">
                      {getMaterialOptions().map((material) => (
                        <button
                          key={material}
                          onClick={() => updateFormData('material', material)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                            formData.material === material
                              ? 'border-red-600 bg-red-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <span className="font-semibold text-slate-900">{material}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Design & Artwork
                  </h2>
                  <p className="text-slate-600">
                    Do you have print-ready artwork, or do you need design help?
                  </p>
                  <div className="space-y-4">
                    <button
                      onClick={() => {
                        updateFormData('hasArtwork', !formData.hasArtwork);
                        if (!formData.hasArtwork) updateFormData('needsDesign', false);
                      }}
                      className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                        formData.hasArtwork
                          ? 'border-red-600 bg-red-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-slate-900">
                          I have print-ready artwork
                        </span>
                        {formData.hasArtwork && <Check className="w-6 h-6 text-red-600" />}
                      </div>
                      <p className="text-slate-600 text-sm">
                        You'll be able to upload your files after submitting this quote
                      </p>
                    </button>
                    <button
                      onClick={() => {
                        updateFormData('needsDesign', !formData.needsDesign);
                        if (!formData.needsDesign) updateFormData('hasArtwork', false);
                      }}
                      className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                        formData.needsDesign
                          ? 'border-red-600 bg-red-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-slate-900">
                          I need design help
                        </span>
                        {formData.needsDesign && <Check className="w-6 h-6 text-red-600" />}
                      </div>
                      <p className="text-slate-600 text-sm">
                        We'll include design services in your quote
                      </p>
                    </button>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <div className="flex items-start space-x-3">
                      <Upload className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-slate-900 mb-1">File Upload</p>
                        <p className="text-slate-600 text-sm">
                          After submitting this quote, you'll receive an email with a secure link
                          to upload your files.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Timeline & Delivery
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Timeline
                    </label>
                    <div className="space-y-3">
                      {['Standard', 'Rush (if available)'].map((option) => (
                        <button
                          key={option}
                          onClick={() => updateFormData('timeline', option)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                            formData.timeline === option
                              ? 'border-red-600 bg-red-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-900">{option}</span>
                            {formData.timeline === option && (
                              <Check className="w-5 h-5 text-red-600" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Delivery Method
                    </label>
                    <div className="space-y-3">
                      {['Pickup', 'Delivery'].map((option) => (
                        <button
                          key={option}
                          onClick={() => updateFormData('deliveryMethod', option)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                            formData.deliveryMethod === option
                              ? 'border-red-600 bg-red-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-900">{option}</span>
                            {formData.deliveryMethod === option && (
                              <Check className="w-5 h-5 text-red-600" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                    {formData.deliveryMethod === 'Delivery' && (
                      <input
                        type="text"
                        value={formData.deliveryAddress}
                        onChange={(e) => updateFormData('deliveryAddress', e.target.value)}
                        placeholder="Enter delivery address"
                        className="mt-3 w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    )}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Your Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => updateFormData('customerName', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={formData.customerEmail}
                        onChange={(e) => updateFormData('customerEmail', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.customerPhone}
                        onChange={(e) => updateFormData('customerPhone', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => updateFormData('businessName', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => updateFormData('notes', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none resize-none"
                        placeholder="Any specific requirements or questions?"
                      />
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                      <label className="flex items-start space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.requestCall}
                          onChange={(e) => updateFormData('requestCall', e.target.checked)}
                          className="mt-1"
                        />
                        <div>
                          <span className="font-semibold text-slate-900">Request a call</span>
                          <p className="text-slate-600 text-sm mt-1">
                            We'll call you to discuss your project
                          </p>
                        </div>
                      </label>
                      {formData.requestCall && (
                        <input
                          type="text"
                          value={formData.preferredContactTime}
                          onChange={(e) =>
                            updateFormData('preferredContactTime', e.target.value)
                          }
                          placeholder="Preferred contact time (e.g., Mon-Fri 2-4pm)"
                          className="mt-3 w-full px-4 py-2 rounded-lg border-2 border-slate-200 focus:border-red-500 focus:outline-none"
                        />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mt-8 pt-8 border-t border-slate-200">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 rounded-lg border-2 border-slate-200 font-semibold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Back
                </button>
              ) : (
                <div></div>
              )}

              {step < totalSteps ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed()}
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed() || isSubmitting}
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Quote'}</span>
                  <CheckCircle className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <PayInvoiceCTA />
    </div>
  );
}
