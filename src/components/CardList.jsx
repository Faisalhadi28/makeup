import CardCommerceComp from "./CardCommerceComp";
import CardComp from "./CardComp";
import ModalCartComp from "./ModalCartComp";
import { useState } from "react";

export default function CardList({ data, type, children, onCategoryClick }) {
  const [openModal, setOpenModal] = useState(false);
  const [product, setProduct] = useState({});

  function handleOpenModal(item) {
    setProduct(item);
    setOpenModal(true);
  }

  function handleCloseModal() {
    setOpenModal(false);
  }

  return (
    <div>
      {children}
      <div
        className={`${
          type === "category"
            ? "max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-3 px-4"
            : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
        }`}
      >
        {data.map((item, index) =>
          type === "category" ? (
            <CardComp
              key={index}
              item={item}
              onClick={() => onCategoryClick && onCategoryClick(item.name)}
            />
          ) : (
            <CardCommerceComp
              key={index}
              item={item}
              handleOpenModal={handleOpenModal}
            />
          )
        )}
      </div>

      <ModalCartComp
        openModal={openModal}
        handleCloseModal={handleCloseModal}
        item={product}
      />
    </div>
  );
}