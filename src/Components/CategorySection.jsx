import './CategorySection.css';

import MenuCard from "./MenuCard";

function CategorySection({ category }) {
  return (
    <section
      className="category-section"
      id={category.name.toLowerCase()}
    >
      <div className="category-header">
        <img src={category.image} alt={category.name} />
        <h2>{category.name}</h2>
      </div>

      <div className="category-items">
        {category.items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {category.supplements?.length > 0 && (
        <div className="category-supplements">

          <h3>EXTRA SUPPLEMENTS</h3>
          <p>Add extra ingredients to your meal</p>

          <div className="supplements-list">
            {category.supplements.map((extra) => (
              <div className="supplement-item" key={extra.id}>

                <span className="supplement-name">
                  {extra.name}
                </span>

                <div className="supplement-prices">
                  {Object.entries(extra.price).map(([size, price]) => (
                    <span key={size}>
                      {price === 0 ? `${size}: Offert` : `${size}: +${price} DA`}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </section>
  );
}

export default CategorySection;
