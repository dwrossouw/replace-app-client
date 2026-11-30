import { categories } from "../utils/cagegories";

function ListingBasicInfo({ listingData, setListingData }) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setListingData((previousData) => ({
      ...previousData,
      [name]: name === "quantity" && value !== ""
        ? Number(value)
        : value,
    }));
  };

  return (
    <section>
      <h2>Tell us about your treasure</h2>

      <div>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={listingData.title}
          onChange={handleChange}
          maxLength={80}
          placeholder="What are you sharing?"
          required
        />
        <p>{listingData.title.length}/80 characters</p>
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={listingData.description}
          onChange={handleChange}
          maxLength={1000}
          placeholder="Describe your treasure and its condition..."
          rows={5}
          required
        />
        <p>{listingData.description.length}/1000 characters</p>
      </div>

      <div>
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={listingData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="quantity">Quantity</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={listingData.quantity}
          onChange={handleChange}
          min={1}
          step={1}
          required
        />
        <p>All items will be shared together.</p>
      </div>
    </section>
  );
}

export default ListingBasicInfo;
