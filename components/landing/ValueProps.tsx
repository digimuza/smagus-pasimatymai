import { useTranslations } from "next-intl";

export function ValueProps() {
	const t = useTranslations("landing.valueProps");

	const props = [
		{ description: t("prop1.description"), icon: t("prop1.icon"), title: t("prop1.title") },
		{ description: t("prop2.description"), icon: t("prop2.icon"), title: t("prop2.title") },
		{ description: t("prop3.description"), icon: t("prop3.icon"), title: t("prop3.title") },
	];

	return (
		<section className="bg-[#1b1024] py-20 sm:py-28">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<h2 className="mb-14 text-center font-serif text-4xl text-[#fff1e7] md:text-5xl">
					{t("title")}
				</h2>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					{props.map((prop) => (
						<div
							className="flex flex-col gap-5 rounded-[1.6rem] border border-white/10 bg-[#23162d] px-7 py-9"
							key={prop.title}
						>
							<div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f5c7a9]/15 bg-[#f5c7a9]/10 text-2xl">
								{prop.icon}
							</div>
							<h3 className="font-serif text-2xl text-[#fff1e7]">{prop.title}</h3>
							<p className="text-[#cdb9ca] text-sm leading-relaxed">{prop.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
