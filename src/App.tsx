import { useState } from "react";
import Message from "./components/Message";

const App = () => {
  const [drink, setDrink] = useState({
    title: "Americano",
    price: 5,
  });
  const [person, setPerson] = useState({
    firstName: "",
    lastName: "",
  });
  const [isVisible, setVisibility] = useState(false);

  const [customer, setCustomer] = useState({
    name: "Omer",
    address: {
      city: "Edmonton",
      zipCode: 1001,
    },
  });

  const [tags, setTags] = useState(["happy", "cheerful"]);

  const [bugs, setBugs] = useState([
    { id: 1, title: "bug 1", fixed: false },
    { id: 2, title: "bug 2", fixed: false },
  ]);

  const handleClick = () => {
    setVisibility(true);
    console.log(isVisible); //Still holds the previous value as the handler isn't completed yet

    setPerson({ firstName: "Omer Salim", lastName: "Mohmand" });
    console.log(person);
  };

  const handleClick2 = () => {
    // drink.price = 10; // This isn't working as drink is readonly
    // setDrink(drink);

    setDrink({
      ...drink,
      price: 10,
    });
  };

  const handleClick3 = () => {
    // const newCustomer = { ...customer }; // creating new object though we have taken a shallow copy of the inner object
    // newCustomer.address.zipCode = 1002; // this works, but the newly created object has the same address object in memory as the previous object
    // setCustomer(newCustomer);

    // When updaing state in React applications, we should make sure that our new
    // state object is completely independent of the existing state object.
    // They don't share anything.

    setCustomer({
      ...customer,
      address: { ...customer.address, zipCode: 1002 },
    });
  };

  const handleClick4 = () => {
    // Add
    // setTags([...tags, "exciting"]);

    // Remove
    // setTags(tags.filter((tag) => tag !== "happy"));

    // Update
    setTags(tags.map((tag) => (tag === "happy" ? "exciting" : tag)));
  };

  const handleClick5 = () => {
    setBugs(bugs.map((bug) => (bug.id === 1 ? { ...bug, fixed: true } : bug)));
  };

  return (
    <div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick()}
      >
        Button
      </button>
      <br />
      <br />
      <Message></Message>
      {/* <Message></Message>
      <Message></Message> */}

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick2()}
      >
        Update Drink
      </button>
      <br />
      {drink.price}
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick3()}
      >
        Update ZipCode
      </button>
      <br />
      {[customer.name, customer.address.zipCode]}

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick4()}
      >
        Update Tags Array
      </button>
      <br />
      {tags.join(", ")}

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick5()}
      >
        Update Bug Objects Array
      </button>
      <br />
      {JSON.stringify(bugs)}
    </div>
  );
};

export default App;
