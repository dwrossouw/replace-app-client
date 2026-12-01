
import {
  Package,
  ChevronDown,
  Info,
} from "lucide-react";

import { categories } from "../utils/categories";

import ListingFormSectionHeader from "./ListingFormSectionHeader";

import {
  sectionClasses,
  labelClasses,
  inputClasses,
  helperClasses,
} from "../utils/listingFormStyles";

function ListingBasicInfo({
  listingData,
  setListingData,
}) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setListingData((previousData) => ({
      ...previousData,
      [name]:
        name === "quantity" && value !== ""
          ? Number(value)
          : value,
    }));
  };

  return (
    <section className={sectionClasses}>

      <ListingFormSectionHeader
        icon={Package}
        step={1}
        title="Tell us about your treasure"
        description="Help your neighbours discover what makes your treasure special."
      />

      {/* Treasure title */}

      <div>

        <label
          htmlFor="title"
          className={labelClasses}
        >
          Treasure title *
        </label>

        <input
          type="text"
          id="title"
          name="title"
          value={listingData.title}
          onChange={handleChange}
          maxLength={80}
          placeholder="e.g. A collection of fantasy novels"
          required
          aria-describedby="titleCount"
          className={inputClasses}
        />

        <p
          id="titleCount"
          className={`${helperClasses} text-right`}
        >
          {listingData.title.length}/80 characters
        </p>

      </div>

      {/* Treasure description */}

      <div>

        <label
          htmlFor="description"
          className={labelClasses}
        >
          Description *
        </label>

        <textarea
          id="description"
          name="description"
          value={listingData.description}
          onChange={handleChange}
          maxLength={1000}
          placeholder="Tell your neighbours about your treasure and its condition..."
          rows={5}
          required
          aria-describedby="descriptionCount"
          className={`${inputClasses} resize-y`}
        />

        <p
          id="descriptionCount"
          className={`${helperClasses} text-right`}
        >
          {listingData.description.length}/1000 characters
        </p>

      </div>

      {/* Category and quantity */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Category */}

        <div className="min-w-0">

          <label
            htmlFor="category"
            className={labelClasses}
          >
            Category *
          </label>

          <div className="relative">

            <select
              id="category"
              name="category"
              value={listingData.category}
              onChange={handleChange}
              required
              className={`${inputClasses} appearance-none pr-10 cursor-pointer`}
            >

              <option value="">
                Select a category
              </option>

              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}

            </select>

            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sage pointer-events-none"
              aria-hidden="true"
            />

          </div>

        </div>

        {/* Quantity */}

        <div>

          <label
            htmlFor="quantity"
            className={labelClasses}
          >
            Quantity *
          </label>

          <input
            type="number"
            id="quantity"
            name="quantity"
            value={listingData.quantity}
            onChange={handleChange}
            min={1}
            step={1}
            required
            aria-describedby="quantityHelp"
            className={inputClasses}
          />

        </div>

      </div>

      {/* Quantity information */}

      <div className="flex items-start gap-3 rounded-xl bg-cream p-4">

        <Info
          className="w-5 h-5 shrink-0 text-sage"
          aria-hidden="true"
        />

        <p
          id="quantityHelp"
          className="text-xs sm:text-sm text-charcoal/70 leading-relaxed"
        >
          All items in this listing will be shared together
          with one recipient.
        </p>

      </div>

    </section>
  );
}

export default ListingBasicInfo;
