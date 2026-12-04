import { Link, useLocation } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

const LegalPage = () => {
  const isPrivacy = useLocation().pathname === '/privacy';
  return <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 px-4 pb-20 pt-28 text-Dg">
    <ParticleBackground />
    <article className="relative mx-auto max-w-4xl rounded-[2rem] border border-white/60 bg-white/65 p-7 shadow-xl backdrop-blur-xl sm:p-12">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-Mg">HealthCove · {isPrivacy ? 'Privacy' : 'Terms'}</p>
      <h1 className="mt-3 text-4xl font-bold">{isPrivacy ? 'Privacy Policy' : 'Terms of Service & Health Disclaimer'}</h1>
      <p className="mt-3 text-sm text-slate-500">Effective date: December 4, 2026</p>
      {isPrivacy ? <div className="mt-8 space-y-7 leading-7">
        <section><h2 className="text-xl font-bold">Information collected</h2><p>HealthCove may collect account details such as name and email, profile photo, contact messages, newsletter email preferences, and appointment details including phone number, age, health concerns, selected date and time, and notes you choose to provide. Meal planner preferences are used to generate a plan in your browser and may be sent to the configured AI service when you request generation.</p></section>
        <section><h2 className="text-xl font-bold">How information is used</h2><p>We use this information to manage accounts, respond to messages, administer appointments, provide requested site features, and maintain newsletter subscriptions. Passwords are stored as hashes. Reset tokens are stored as hashes and expire after 30 minutes.</p></section>
        <section><h2 className="text-xl font-bold">Storage and access</h2><p>Account, appointment, contact, review, and subscription records are stored in the site’s MongoDB database. Authorized administrators can access records needed to operate the service. Password recovery emails are sent through the configured email provider. We do not sell personal information.</p></section>
        <section><h2 className="text-xl font-bold">Retention and your choices</h2><p>Records are retained while needed to provide the service or meet operational requirements. You can request access, correction, or deletion by contacting <a className="font-semibold text-Mg underline" href="mailto:dn.areejfatima.1@gmail.com">HealthCove support</a>. Use the <Link className="font-semibold text-Mg underline" to="/unsubscribe">unsubscribe page</Link> to stop newsletter messages.</p></section>
        <section><h2 className="text-xl font-bold">Security and third parties</h2><p>We use access controls and standard safeguards, but no internet transmission or storage system can be guaranteed completely secure. Google sign-in and AI meal planning may involve the providers needed to deliver those features; their own privacy terms also apply.</p></section>
      </div> : <div className="mt-8 space-y-7 leading-7">
        <section><h2 className="text-xl font-bold">Using HealthCove</h2><p>Use the website lawfully and provide accurate information when creating an account, requesting a consultation, or sending a message. Keep your sign-in credentials private. We may suspend access where misuse threatens users or the service.</p></section>
        <section><h2 className="text-xl font-bold">Health disclaimer</h2><p>Website content, calculators, chatbot responses, and AI-generated meal plans are general educational tools. They are not a diagnosis, prescription, or substitute for individual advice from a qualified clinician. AI-generated plans may be incomplete or inaccurate. Check suitability with a qualified health professional, especially if pregnant, managing a condition, taking medication, or experiencing urgent symptoms.</p></section>
        <section><h2 className="text-xl font-bold">Appointments and cancellations</h2><p>A booking submitted through the website is a request, not a confirmed appointment. HealthCove will contact you to confirm availability and any session details. If you need to change or cancel a request, contact HealthCove as soon as possible through the contact page or the WhatsApp number listed there. Any fees or cancellation terms will be communicated before a paid session is confirmed.</p></section>
        <section><h2 className="text-xl font-bold">Content and availability</h2><p>Website content is provided as available and may change. Service descriptions and appointment availability are subject to confirmation. Do not rely on the website for emergency care.</p></section>
        <section><h2 className="text-xl font-bold">Contact</h2><p>Questions about these terms can be sent through the <Link className="font-semibold text-Mg underline" to="/contact">contact page</Link>.</p></section>
      </div>}
      <div className="mt-10 flex gap-5 border-t border-slate-200 pt-6 text-sm font-semibold text-Mg"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
    </article>
  </main>;
};
export default LegalPage;
