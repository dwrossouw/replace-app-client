
function ListingFormSectionHeader({
  icon: Icon,
  step,
  title,
  description,
}) {
  return (
    <header className="flex items-start gap-4">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage/15">

        <Icon
          className="w-6 h-6 text-forest"
          strokeWidth={1.5}
          aria-hidden="true"
        />

      </div>

      <div>

        <p className="mb-1 text-[10px] font-extrabold tracking-widest text-terracotta">
          STEP {step} OF 4
        </p>

        <h2 className="text-xl sm:text-2xl font-bold">
          {title}
        </h2>

        <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
          {description}
        </p>

      </div>

    </header>
  );
}

export default ListingFormSectionHeader;
