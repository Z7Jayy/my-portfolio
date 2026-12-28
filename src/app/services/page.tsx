// src/app/services/page.tsx
// Client-facing services and prices. The content is in src/data/services.ts.
import type { Metadata } from 'next';
import Image from 'next/image';
import ClientLayout from '@/components/ClientLayout';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import StarTrailBackground from '@/components/StarTrailBackground';
import { carePlans, contact, services, steps, work } from '@/data/services';

export const metadata: Metadata = {
    title: 'Services & Prices | Johnathon Richardson',
    description:
        'Websites, online shops, booking systems, mobile apps and custom software for businesses in the UK and Anguilla. See starting prices.',
};

const quoteLink = (subject: string) =>
    `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        'Hi Johnathon,\n\nMy business/project:\nWhat I need:\nMy rough budget:\nWhen I need it by:\n'
    )}`;

const heading =
    'text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-400';
const card = 'rounded-2xl border border-gray-700/50 bg-gray-900/80 backdrop-blur-sm';
const primaryButton =
    'rounded-full border-2 border-transparent bg-gradient-to-r from-gray-200 to-gray-400 bg-origin-border px-8 py-4 text-center font-semibold text-gray-900 shadow-lg transition-shadow hover:shadow-white/30';
const secondaryButton =
    'rounded-full border-2 border-gray-400 px-8 py-4 text-center font-semibold text-gray-200 transition-colors hover:bg-white/10';

export default function ServicesPage() {
    return (
        <ClientLayout>
            <ScrollProgressBar />
            <StarTrailBackground />

            <div className="mx-auto max-w-6xl px-4">
                <header className="mx-auto max-w-3xl pb-16 pt-20 text-center sm:pt-28">
                    <h1 className="text-4xl font-bold text-gray-100 sm:text-5xl md:text-6xl">
                        What I can build for you
                    </h1>
                    <p className="mt-6 text-lg leading-relaxed text-gray-300">
                        I’m Johnathon, a software engineer building websites, apps and custom software for
                        businesses in the UK and Anguilla. These are starting prices. You’ll get a fixed quote
                        before any work begins.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                        <a href={quoteLink('Project quote')} className={primaryButton}>
                            Get a quote
                        </a>
                        <a href="#prices" className={secondaryButton}>
                            See prices
                        </a>
                    </div>
                </header>

                <section id="prices" className="scroll-mt-28 py-12">
                    <h2 className={heading}>Services and prices</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {services.map((service) => (
                            <article key={service.title} className={`${card} flex flex-col p-6 sm:p-8`}>
                                <h3 className="text-2xl font-bold text-gray-100">{service.title}</h3>
                                <p className="mt-2 text-gray-300">{service.summary}</p>
                                <ul className="mb-8 mt-5 list-disc space-y-2 pl-5 text-gray-300 marker:text-gray-500">
                                    {service.includes.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-gray-700/60 pt-5">
                                    <div>
                                        <p className="text-gray-300">
                                            {service.from && 'From '}
                                            <span className="text-3xl font-bold text-white">{service.price}</span>
                                            {service.unit && ` ${service.unit}`}
                                        </p>
                                        {service.note && (
                                            <p className="mt-1 text-sm text-gray-400">{service.note}</p>
                                        )}
                                    </div>
                                    <a
                                        href={quoteLink(`Quote: ${service.title}`)}
                                        aria-label={`Ask about ${service.title.toLowerCase()}`}
                                        className="rounded-full border border-gray-500 px-5 py-2.5 text-sm font-semibold text-gray-200 transition-colors hover:bg-white/10"
                                    >
                                        Ask about this
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                    <p className="mt-6 text-sm leading-relaxed text-gray-400">
                        Domains, hosting, app store accounts and payment processing fees are paid to those
                        providers and aren’t included. Anguilla clients can be quoted in US dollars.
                    </p>
                </section>

                <section className="py-12">
                    <h2 className={heading}>Monthly care</h2>
                    <p className="mt-3 max-w-2xl text-gray-300">
                        Optional support after launch, so you’re not left to run it alone.
                    </p>
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {carePlans.map((plan) => (
                            <article key={plan.title} className={`${card} p-6 sm:p-8`}>
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h3 className="text-xl font-bold text-gray-100">{plan.title}</h3>
                                    <p className="text-gray-300">
                                        <span className="text-2xl font-bold text-white">{plan.price}</span> per month
                                    </p>
                                </div>
                                <p className="mt-3 text-gray-300">{plan.summary}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="py-12">
                    <h2 className={heading}>Recent work</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {work.map((item) => (
                            <article key={item.title} className={`${card} overflow-hidden`}>
                                <div className="relative h-48">
                                    <Image
                                        src={item.image}
                                        alt={`${item.title} screenshot`}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold text-gray-100">{item.title}</h3>
                                    <p className="mt-2 text-gray-300">{item.detail}</p>
                                    {item.link && (
                                        <a
                                            href={item.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 inline-block font-medium text-blue-300 underline-offset-4 hover:underline"
                                        >
                                            Visit {item.title}
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="py-12">
                    <h2 className={heading}>How it works</h2>
                    <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <li key={step.title} className="border-t border-gray-600 pt-5">
                                <h3 className="text-lg font-bold text-gray-100">
                                    {index + 1}. {step.title}
                                </h3>
                                <p className="mt-2 text-gray-300">{step.detail}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className={`${card} mt-12 px-6 py-14 text-center`}>
                    <h2 className={heading}>Got something in mind?</h2>
                    <p className="mx-auto mt-4 max-w-xl text-gray-300">
                        Tell me what you need, even if it’s only a rough idea. If it isn’t on this page, ask anyway.
                    </p>
                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                        <a href={quoteLink('Project quote')} className={primaryButton}>
                            Email me
                        </a>
                        <a
                            href={contact.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={secondaryButton}
                        >
                            DM on Instagram
                        </a>
                    </div>
                    <p className="mt-6 text-gray-400">{contact.email}</p>
                </section>
            </div>
        </ClientLayout>
    );
}
