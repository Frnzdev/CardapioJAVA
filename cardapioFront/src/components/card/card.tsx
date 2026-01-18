import { useState } from "react";
import { useFoodDataDelete } from "../../hooks/use-food-data-delete";
import "./card.css";
import EditModal from "../edit-modal/edit-modal";

interface CardProps {
  id: number;
  price: number;
  title: string;
  image: string;
}

const Card = ({ id, price, title, image }: CardProps) => {
  const { mutate } = useFoodDataDelete();
  const [openModalE, setOpenModalE] = useState(false);

  const handleDelete = () => {
    mutate(id); // Dispara a deleção usando o ID recebido via props
  };

  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>
        <b>Valor:</b> R$ {price.toFixed(2)}
      </p>
      <button onClick={handleDelete}>remover</button>

      {openModalE && (
        <EditModal
          id={id}
          edit={() => setOpenModalE(false)}
          title={title}
          price={price}
          image={image}
          openModalE={setOpenModalE}
        />
      )}
      <button onClick={() => setOpenModalE(true)}>editar</button>
    </div>
  );
};

export default Card;
