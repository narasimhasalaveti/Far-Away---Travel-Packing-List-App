import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

export default function App() {
  const [items, setItems] = useState([]);

  function HandleItems(item) {
    setItems((items) => [...items, item]);
  }

  function HandleDeleteItem(id) {
    setItems((items) => items?.filter((items) => items?.id !== id));
  }

  function HandleToggleItem(id) {
    setItems((items) =>
      items?.map((item) =>
        item?.id === id ? { ...item, packed: !item?.packed } : item
      )
    );
  }

  function HandleClearList() {
    if (!items?.length) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all the items?"
    );

    if (confirmed) setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={HandleItems} />
      <PackingList
        items={items}
        onDeleteItem={HandleDeleteItem}
        onToggleItem={HandleToggleItem}
        onClearList={HandleClearList}
      />
      <Stats items={items} />
    </div>
  );
}
