import { useTranslations } from "next-intl";

export function SocialProof() {
	const t = useTranslations("landing.socialProof");

	const stats = [
		{ count: t("stat1.count"), label: t("stat1.label") },
		{ count: t("stat2.count"), label: t("stat2.label") },
		{ count: t("stat3.count"), label: t("stat3.label") },
	];

	return (
		<section className="border-white/5 border-t bg-[#160e1e] py-16 sm:py-20">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="mb-14 grid grid-cols-3 gap-6 text-center">
					{stats.map((stat) => (
						<div className="flex flex-col gap-2" key={stat.label}>
							<span className="font-serif text-4xl text-[#f5c7a9] sm:text-5xl">
								{stat.count}
							</span>
							<span className="text-[#cdb9ca] text-sm">{stat.label}</span>
						</div>
					))}
				</div>

				<figure className="mx-auto max-w-xl rounded-[1.6rem] border border-white/10 bg-[#23162d] px-8 py-10 text-center">
					<blockquote className="font-serif text-xl text-[#fff1e7] italic leading-relaxed">
						&ldquo;{t("testimonial.quote")}&rdquo;
					</blockquote>
					<figcaption className="mt-6 text-[#cdb9ca] text-sm">
						<span className="font-semibold text-[#f5c7a9]">
							{t("testimonial.author")}
						</span>
						<span className="mx-2 text-[#cdb9ca]/40">·</span>
						{t("testimonial.context")}
					</figcaption>
				</figure>
			</div>
		</section>
	);
}
