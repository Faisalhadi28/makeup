import { Dropdown, DropdownItem } from "flowbite-react";

const PRICE_PRESETS = [
  { label: "Semua Harga", min: "", max: "" },
  { label: "Di bawah $5", min: "", max: "5" },
  { label: "$5 - $10", min: "5", max: "10" },
  { label: "$10 - $20", min: "10", max: "20" },
  { label: "Di atas $20", min: "20", max: "" },
];

export default function FilterComp({
  filters,
  brands,
  onFilterChange,
  onReset,
}) {
  const {
    brand,
    price_greater_than: priceMin,
    price_less_than: priceMax,
  } = filters;

  const activePriceLabel = PRICE_PRESETS.find(
    (p) => p.min === priceMin && p.max === priceMax,
  )?.label;

  const hasFilter = brand || priceMin || priceMax;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Dropdown
        label={brand ? brand.charAt(0).toUpperCase() + brand.slice(1) : "Brand"}
        color="pink"
        dismissOnClick={true}
      >
        {[
          { value: "", label: "Semua Brand" },
          ...brands.map((b) => ({ value: b, label: b })),
        ].map(({ value, label }) => (
          <DropdownItem
            key={label}
            onClick={() => onFilterChange({ brand: value })}
            className="capitalize"
            style={{
              color: brand === value ? "#ec4899" : undefined,
              fontWeight: brand === value ? "600" : "400",
            }}
          >
            {label}
          </DropdownItem>
        ))}
      </Dropdown>

      <Dropdown
        label={
          activePriceLabel && activePriceLabel !== "Semua Harga"
            ? activePriceLabel
            : "Harga"
        }
        color="pink"
        dismissOnClick={true}
      >
        {PRICE_PRESETS.map((preset) => {
          const isActive = preset.min === priceMin && preset.max === priceMax;
          return (
            <DropdownItem
              key={preset.label}
              onClick={() =>
                onFilterChange({
                  price_greater_than: preset.min,
                  price_less_than: preset.max,
                })
              }
              style={{
                color: isActive ? "#ec4899" : undefined,
                fontWeight: isActive ? "600" : "400",
              }}
            >
              {preset.label}
            </DropdownItem>
          );
        })}
      </Dropdown>

      {hasFilter && (
        <button
          onClick={onReset}
          className="px-4 py-2 rounded-full text-sm font-medium text-pink-500 border border-pink-200 hover:bg-pink-50 transition"
        >
          Reset
        </button>
      )}
    </div>
  );
}
