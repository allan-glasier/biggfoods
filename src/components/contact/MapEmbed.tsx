import FadeIn from "@/components/animations/FadeIn";

export default function MapEmbed() {
  return (
    <FadeIn>
      <div className="overflow-hidden rounded-xl border border-charcoal-700">
        <iframe
          src="https://maps.google.com/maps?q=Old+Strathcona+Farmers+Market,+Edmonton,+AB&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Big G Foods at Old Strathcona Farmers' Market"
          className="w-full invert-[.9] hue-rotate-180"
        />
      </div>
    </FadeIn>
  );
}
