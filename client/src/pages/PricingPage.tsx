import React, { useState } from 'react';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const PricingCard = ({ plan, price, features, popular = false }) => (
  <div className={`flex flex-col gap-6 rounded-xl border bg-gray-800/50 backdrop-blur-sm p-8 h-full transition-all duration-300 ${popular ? 'border-2 border-cyan-400 transform scale-105 animate-pulse-cyan' : 'border-gray-700'}`}>
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{plan}</h2>
        {popular && <span className="text-gray-900 text-xs font-bold tracking-wider uppercase rounded-full bg-cyan-400 px-3 py-1">Most Popular</span>}
      </div>
      <p className="flex items-baseline gap-1.5">
        <span className="text-5xl font-black tracking-tighter">{price.amount}</span>
        <span className="text-base font-bold text-gray-400">{price.period}</span>
      </p>
    </div>
    <button
      onClick={() => alert(`Selected plan: ${plan}`)}
      className={`w-full flex items-center justify-center rounded-md h-12 px-6 text-base font-bold transition-colors ${popular ? 'bg-cyan-400 text-gray-900 hover:bg-cyan-300' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
    >
      Get Started
    </button>
    <div className="flex flex-col gap-3 text-gray-300">
      {features.map((feature, index) => (
        <div key={index} className="flex items-center gap-3">
          <CheckIcon />
          <span>{feature}</span>
        </div>
      ))}
    </div>
  </div>
);

export function PricingPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = {
    monthly: [
      { plan: 'Basic', price: { amount: 'Free', period: 'forever' }, features: ['Unlimited masters', 'AI mastering', 'Cloud storage', 'Basic support'] },
      { plan: 'Pro', price: { amount: '$29', period: '/ month' }, features: ['Everything in Basic, plus:', 'Advanced mastering', 'Priority support', 'Collaboration tools'], popular: true },
      { plan: 'Studio', price: { amount: '$99', period: '/ month' }, features: ['Everything in Pro, plus:', 'Dedicated support', 'Custom integrations', 'Enterprise features'] },
    ],
    annually: [
      { plan: 'Basic', price: { amount: 'Free', period: 'forever' }, features: ['Unlimited masters', 'AI mastering', 'Cloud storage', 'Basic support'] },
      { plan: 'Pro', price: { amount: '$23', period: '/ month' }, features: ['Everything in Basic, plus:', 'Advanced mastering', 'Priority support', 'Collaboration tools'], popular: true },
      { plan: 'Studio', price: { amount: '$79', period: '/ month' }, features: ['Everything in Pro, plus:', 'Dedicated support', 'Custom integrations', 'Enterprise features'] },
    ]
  };

  return (
    <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-16 pt-32">
      <div className="layout-content-container flex flex-col max-w-7xl flex-1 items-center">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tighter text-center mb-6">Find the Plan That Fits Your Studio</h1>
        <div className="flex items-center justify-center rounded-full bg-gray-800 p-1 mb-12">
          <label className="flex cursor-pointer h-10 items-center justify-center rounded-full px-6 has-[:checked]:bg-cyan-400 has-[:checked]:text-gray-900 text-gray-400 text-sm font-medium transition-colors">
            <span className="truncate">Monthly</span>
            <input checked={billingCycle === 'monthly'} onChange={() => setBillingCycle('monthly')} className="invisible w-0" name="billing-cycle" type="radio" value="monthly"/>
          </label>
          <label className="flex cursor-pointer h-10 items-center justify-center rounded-full px-6 has-[:checked]:bg-cyan-400 has-[:checked]:text-gray-900 text-gray-400 text-sm font-medium transition-colors">
            <span className="truncate">Annually (Save 20%)</span>
            <input checked={billingCycle === 'annually'} onChange={() => setBillingCycle('annually')} className="invisible w-0" name="billing-cycle" type="radio" value="annually"/>
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start w-full">
          {plans[billingCycle].map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </div>
  );
}
