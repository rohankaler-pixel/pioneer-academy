import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Subscription, Auto-Pay & Cancellation Policy | Pioneer Academy Bikaner',
  description: 'Subscription, Auto-Pay (E-Mandate), withdrawal, and refund policy for Pioneer Academy Bikaner (A Unit of Prem Kanwar Group of Education).',
};

export default function SubscriptionPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      {/* Top Contact Bar */}
      <div className="bg-[#0d1a40] text-gray-200 text-xs md:text-sm py-2 px-4 border-b border-blue-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 font-medium">
            <span className="text-[#f9d200]">📞 Helpline:</span>
            <span>8302224782</span> • <span>7891002402</span> • <span>7891002403</span>
            <span className="hidden md:inline text-gray-500">|</span>
            <span className="text-gray-300 font-semibold">A Unit of Prem Kanwar Group of Education</span>
          </div>
          <Link href="/" className="text-[#f9d200] hover:underline font-bold">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#162b66] text-white shadow-md py-3 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex flex-col items-start">
            <Image src="/logo.png" alt="Pioneer Academy Bikaner" width={200} height={42} className="h-11 w-auto object-contain" />
            <span className="text-[10px] text-[#f9d200] font-semibold tracking-wider uppercase mt-0.5">
              A Unit of Prem Kanwar Group of Education
            </span>
          </Link>
          <Link href="/#counseling-form" className="bg-[#f9d200] text-[#162b66] px-4 py-2 rounded-md font-bold text-sm hover:bg-yellow-400 transition">
            Book Counseling
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12 flex-grow">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-12 space-y-8">
          {/* Header */}
          <div className="border-b-2 border-[#f9d200] pb-6">
            <span className="bg-[#162b66]/10 text-[#162b66] text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              Version 1.1 • Updated Policy
            </span>
            <h1 className="text-3xl md:text-4xl font-black text-[#162b66] mt-3">
              Subscription, Auto-Pay (E-Mandate) and Cancellation Policy
            </h1>
            <p className="text-sm font-bold text-gray-500 mt-2">
              Pioneer Academy Bikaner (A Unit of Prem Kanwar Group of Education) • Payment Partner: PayU Payments Private Limited
            </p>
          </div>

          {/* Institute Summary Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <th className="bg-gray-50 p-3 font-bold text-[#162b66] w-1/3">Institute</th>
                  <td className="p-3">Pioneer Academy Bikaner, a unit of Prem Kanwar Group of Education</td>
                </tr>
                <tr>
                  <th className="bg-gray-50 p-3 font-bold text-[#162b66]">Address</th>
                  <td className="p-3">Near City Dispensary No. 6, Outside Nathusar Gate, Bikaner, Rajasthan 334001</td>
                </tr>
                <tr>
                  <th className="bg-gray-50 p-3 font-bold text-[#162b66]">Helpline / WhatsApp</th>
                  <td className="p-3">8302224782 | 7891002402 | 7891002403</td>
                </tr>
                <tr>
                  <th className="bg-gray-50 p-3 font-bold text-[#162b66]">Payment Queries Email</th>
                  <td className="p-3">prem18121956@gmail.com</td>
                </tr>
                <tr>
                  <th className="bg-gray-50 p-3 font-bold text-[#162b66]">Courses Covered</th>
                  <td className="p-3">NEET, IIT-JEE and Foundation (Class 9 to 12) classroom programmes</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-[#162b66]">1. Purpose and Scope</h2>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base">
              This policy explains how Pioneer Academy Bikaner (the &ldquo;Institute&rdquo;) collects course fees in instalments through an Auto-Pay (e-mandate) subscription, how a parent or guardian can manage or cancel that subscription, and how withdrawals and refunds are handled. It applies to every student who chooses the instalment (Auto-Pay) option at admission. Payments are processed by the Institute&apos;s payment partner, PayU Payments Private Limited (&ldquo;PayU&rdquo;), through banks and card networks regulated by the Reserve Bank of India (RBI).
            </p>
            <div className="bg-blue-50/70 p-4 rounded-xl text-sm text-gray-700 space-y-1 border border-blue-100">
              <p><strong>Parent/Guardian:</strong> The adult who authorises the payment from their own bank account, UPI ID, or card.</p>
              <p><strong>Fee Plan:</strong> The course, total fee, number of instalments, and due dates agreed at admission.</p>
              <p><strong>Mandate:</strong> The recurring-payment authorisation given by the Parent/Guardian.</p>
              <p><strong>Instalment:</strong> One debit under the Fee Plan.</p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-[#162b66]">2. How the Subscription Works</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li><strong>Fixed Term, Not Open-Ended:</strong> The Mandate covers only the instalments in the Fee Plan. It ends automatically after the last instalment and never renews into the next session.</li>
              <li><strong>Optional:</strong> Auto-Pay is a convenience, not a condition of admission. Parents can alternatively pay each instalment manually via payment link or pay the full fee at once.</li>
              <li><strong>Fixed Amount &amp; Dates:</strong> The instalment amount, count, due dates, and maximum debit limit are displayed on the plan summary page before authorisation.</li>
              <li><strong>Adult Mandate Holder:</strong> Only an adult Parent/Guardian registers the Mandate using their own UPI app, card, or bank account. Students under 18 are not Mandate holders.</li>
              <li><strong>Payment Methods &amp; Charges:</strong> Supports UPI AutoPay, Credit/Debit Card Standing Instructions, and eNACH. Any payment gateway charge is shown upfront before consent.</li>
              <li><strong>No Mid-Course Fee Increase:</strong> The fee for an enrolled student does not increase during the ongoing course.</li>
            </ul>
          </section>

          {/* Section 3 & 4 */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-[#162b66]">3. RBI E-Mandate Safeguards &amp; Notifications</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li><strong>One-Time Registration with AFA:</strong> Every Mandate requires Additional Factor Authentication (UPI PIN, card OTP, or net-banking login).</li>
              <li><strong>24-Hour Pre-Debit Notice:</strong> Sent at least 24 hours before every scheduled debit stating the Institute name, amount, date/time, and mandate reference.</li>
              <li><strong>₹15,000 AFA Limit:</strong> Instalments up to ₹15,000 per debit are processed automatically after the 24-hour notice. Any single debit above ₹15,000 requires fresh OTP/PIN approval from the Parent/Guardian each time.</li>
              <li><strong>Post-Debit Confirmation:</strong> Every successful debit triggers a bank SMS alert and an official Institute fee receipt.</li>
            </ul>
          </section>

          {/* Section 5 + Visual How-To Guide */}
          <section className="space-y-4">
            <h2 className="text-xl font-black text-[#162b66]">4. How to Cancel or Pause Your Auto-Pay Mandate</h2>
            <p className="text-gray-700 text-sm md:text-base">
              You can cancel your recurring Auto-Pay mandate at any time with zero penalty using either of the two methods below:
            </p>

            {/* Visual Step-by-Step UI Guide */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-4">
              <h3 className="font-black text-[#162b66] text-base uppercase tracking-wide">
                Method A: Instant Cancellation via Your UPI App (Visual Guide)
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {/* Step 1 */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#162b66] text-[#f9d200] font-black flex items-center justify-center text-sm mb-3">1</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Open AutoPay Section</h4>
                  <ul className="text-xs text-gray-600 space-y-1.5">
                    <li><strong>Google Pay:</strong> Tap Profile Photo → <em>Autopay</em></li>
                    <li><strong>PhonePe:</strong> Tap Profile Photo → <em>Autopay Settings</em></li>
                    <li><strong>Paytm:</strong> Tap Profile Photo → <em>UPI &amp; Payment Settings</em> → <em>Automatic Payments</em></li>
                  </ul>
                </div>

                {/* Step 2 */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#162b66] text-[#f9d200] font-black flex items-center justify-center text-sm mb-3">2</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Select Active Mandate</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Under the <strong>Live / Active</strong> tab, tap on <strong>&ldquo;Pioneer Academy Bikaner&rdquo;</strong> (or PayU Mandate) to view your recurring schedule.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#162b66] text-[#f9d200] font-black flex items-center justify-center text-sm mb-3">3</div>
                  <h4 className="font-bold text-gray-900 text-sm mb-2">Revoke &amp; Enter UPI PIN</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Tap <strong>&ldquo;Cancel Autopay&rdquo;</strong> or <strong>&ldquo;Revoke Mandate&rdquo;</strong> at the bottom of the screen and enter your UPI PIN to confirm.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <h3 className="font-black text-[#162b66] text-base uppercase tracking-wide mb-1">
                  Method B: Request Cancellation Through the Institute
                </h3>
                <p className="text-xs md:text-sm text-gray-700">
                  Send a written request via WhatsApp (<strong>8302224782</strong>), email (<strong>prem18121956@gmail.com</strong>), or at our Nathusar Gate office from your registered mobile/email. The Institute submits the cancellation request to PayU within <strong>2 working days</strong> and confirms via SMS/email.
                </p>
              </div>
            </div>

            {/* Impact Comparison Table */}
            <div className="grid md:grid-cols-2 gap-4 pt-2">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-bold text-green-900 text-sm mb-2">✓ What Cancelling the Mandate DOES:</h4>
                <ul className="list-disc pl-4 text-xs text-green-800 space-y-1">
                  <li>Stops all future automatic debits immediately.</li>
                  <li>Moves remaining fee instalments to manual payment links.</li>
                  <li>Takes effect with zero cancellation penalty.</li>
                </ul>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="font-bold text-amber-900 text-sm mb-2">✕ What Cancelling the Mandate DOES NOT Do:</h4>
                <ul className="list-disc pl-4 text-xs text-amber-800 space-y-1">
                  <li>Does <strong>not</strong> cancel the student&apos;s classroom admission.</li>
                  <li>Does <strong>not</strong> waive instalments that have already fallen due.</li>
                  <li>Does <strong>not</strong> automatically trigger a fee refund (see Section 5).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 6: Withdrawals & Refunds */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-[#162b66]">5. Withdrawal of Admission &amp; Refund Policy</h2>
            <p className="text-gray-700 text-sm md:text-base">
              A Parent/Guardian may withdraw a student&apos;s admission at any time via written request (WhatsApp, email, or in-person at the office):
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li><strong>Before Batch Starts:</strong> Full refund of fee paid, less the non-refundable registration/admission processing fee stated on the admission form.</li>
              <li><strong>After Batch Starts:</strong> Pro-rata refund for the remaining (unattended) days of the course, counted from the date the written withdrawal request is received. Fees for days already attended and separately itemised study material/test-series kits already issued are non-refundable.</li>
              <li><strong>Duplicate or Failed-but-Debited Payments:</strong> 100% refunded within <strong>7 working days</strong> of verification.</li>
              <li><strong>Refund Timeline:</strong> Approved refunds are initiated within <strong>10 days</strong> of the written request back to the original payment method (UPI, card, or bank account).</li>
            </ul>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs md:text-sm text-gray-700">
              <strong>Illustrative Example:</strong> If total course fee is ₹60,000 for 300 teaching days (₹200/day) and a written withdrawal request is received on Day 90, the fee for the remaining 210 days (<strong>210 × ₹200 = ₹42,000</strong>) is refunded (less any non-refundable registration fee stated on the receipt). For instalment plans, refunds are calculated on the net amount paid to date, and future unpaid instalments are cancelled.
            </div>
          </section>

          {/* Section 7: Grievance Redressal */}
          <section className="space-y-3">
            <h2 className="text-xl font-black text-[#162b66]">6. Grievance Redressal &amp; Governing Law</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li><strong>Level 1 (Institute Helpline):</strong> Call/WhatsApp 8302224782, 7891002402, or 7891002403, or email prem18121956@gmail.com (acknowledged within 2 working days; resolved within 7 working days).</li>
              <li><strong>Level 2 (Centre Head):</strong> Written escalation to the Centre Head, Pioneer Academy Bikaner, Outside Nathusar Gate, Bikaner (resolved within 10 working days).</li>
              <li><strong>Level 3 (External Escalation):</strong> For unresolved bank/payment issues, contact your issuing bank or the RBI Complaint Management System (<em>cms.rbi.org.in</em>). For consumer matters, contact the National Consumer Helpline (1915).</li>
              <li><strong>Jurisdiction:</strong> Governed by the laws of India and applicable Rajasthan coaching regulations, subject to the jurisdiction of courts at Bikaner, Rajasthan.</li>
            </ul>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0d1a40] text-gray-300 py-8 px-4 border-t-4 border-[#f9d200] mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div>
            <p className="font-bold text-[#f9d200]">Pioneer Academy Bikaner — A Unit of Prem Kanwar Group of Education</p>
            <p className="text-xs text-gray-400 mt-1">Near City Dispensary No. 6, Outside Nathusar Gate, Bikaner, Rajasthan 334001</p>
          </div>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-[#f9d200] transition">Home</Link>
            <Link href="/subscription-policy" className="text-[#f9d200] font-semibold">Cancellation &amp; Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}