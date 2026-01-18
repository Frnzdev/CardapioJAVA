import "./create-modal.css";

import { useEffect, useState } from "react";
import Notification from "../notification/notification";
import { useFoodDataMutate } from "../../hooks/use-food-data-mutate";
import type { FoodData } from "../../interface/FoodData";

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

interface ModalProps {
  closeModal(): void;
}

const CreateModal = ({ closeModal }: ModalProps) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const { mutate, isSuccess } = useFoodDataMutate();
  const [notification, setNotification] = useState("");

  const submit = () => {
    const foodData: FoodData = {
      title,
      price,
      image,
    };
    if (title === "" || image === "" || price <= 0) {
      setNotification("Por favor, preencha todos os campos corretamente.");
      return;
    }
    mutate(foodData);
  };

  useEffect(() => {
    if (!isSuccess) return;
    closeModal();
  }, [isSuccess]);

  return (
    <div className="modal-overlay">
      {notification && (
        <Notification
          message={notification}
          onClose={() => setNotification("")}
        />
      )}
      <div className="modal-body">
        <h2>Cadastre um novo item no cardápio</h2>
        <form className="input-container" action="">
          <button onClick={closeModal}> X</button>
          <Input label="title" value={title} updateValue={setTitle} />
          <Input label="price" value={price} updateValue={setPrice} />
          <Input label="image" value={image} updateValue={setImage} />
          <button className="btn-secundary" onClick={submit}>
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateModal;
