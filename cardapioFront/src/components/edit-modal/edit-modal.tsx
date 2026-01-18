import { useState } from "react";
import { useFoodEdit } from "../../hooks/use-food-data-edit";

interface InputProps {
  label: string;
  value: string | number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateValue(value: any): void;
}

const Input = ({ label, value, updateValue }: InputProps) => {
  return (
    <>
      <label htmlFor="">{label}</label>
      <input
        value={value}
        onChange={(e) => updateValue(e.target.value)}
        type="text"
        name=""
        id=""
      />
    </>
  );
};

interface EditProps {
  id?: number;
  edit(): void;
  title: string;
  price: number;
  image: string;
  openModalE(value: boolean): void;
}

const EditModal = ({
  id,
  edit,
  title: initialTitle,
  price: initialPrice,
  image: initialImage,
  openModalE,
}: EditProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [price, setPrice] = useState(initialPrice);
  const [image, setImage] = useState(initialImage);
  const { mutate } = useFoodEdit();

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ id, title, price: Number(price), image });
    openModalE(false);
  };
  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <h2>Editar item do cardápio</h2>
        <form className="input-container" onSubmit={handleEdit}>
          <button type="button" onClick={edit}>
            X
          </button>
          <Input label="title" value={title} updateValue={setTitle} />
          <Input label="price" value={price} updateValue={setPrice} />
          <Input label="image" value={image} updateValue={setImage} />
          <button className="btn-secundary" type="submit">
            Salvar
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
