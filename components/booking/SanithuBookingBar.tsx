'use client';

import React from 'react';
import { SanithuBookingEnquiry } from './SanithuBookingEnquiry';

export function SanithuBookingBar() {
  return (
    <div id="booking" className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10 mb-12">
      <SanithuBookingEnquiry />
    </div>
  );
}
