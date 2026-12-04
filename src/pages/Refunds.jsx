import React from 'react';
import NavBar from '@/components/NavBar';
import { Card, CardContent } from '@/components/ui/card';
import { FileText } from 'lucide-react';

const EMAIL = 'richy@voiceexecai.com';
const Mail = () => <a href={`mailto:${EMAIL}`} className="text-blue-600 hover:underline">{EMAIL}</a>;

function S({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-slate-900 mb-3">{title}</h2>
      <div className="leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function Refunds() {
  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">Refunds and cancelling</h1>
          </div>
          <p className="text-slate-600">Last updated: December 4, 2026</p>
        </div>

        <Card>
          <CardContent className="p-8 space-y-6 text-slate-700">
            <p className="leading-relaxed">This is our plain-English summary of how cancelling and refunds work at VoiceExecAI. It is not legal advice, and it does not take away any right you have by law.</p>
            <S title="Cancelling">
              <p>You can cancel at any time by emailing <Mail /> from the email address on your account.</p>
              <p>Your membership runs to the end of the period you have paid for, then stops. We do not refund part of a period just because you stopped using VoiceExecAI before it ended.</p>
            </S>
            <S title="If something went wrong">
              <p>If you were charged twice, charged after cancelling, or VoiceExecAI did not work as described, email us within 14 days of the charge and tell us what happened.</p>
              <p>Where VoiceExecAI did not work as described, we refund the period concerned. Where the charge was a mistake, we refund it in full.</p>
            </S>
            <S title="What is not a fault">
              <p>VoiceExecAI drafts emails, meetings and tasks for you to check and send yourself. A draft you decide not to use, or an AI wording you would have put differently, is not a fault in the service.</p>
              <p>If you are not sure, ask us. We would rather sort it out with you than have you stay unhappy.</p>
            </S>
            <S title="How to ask">
              <p>Email <Mail /> with the email address on the account and the date of the charge. We reply to refund requests within a few working days.</p>
            </S>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
