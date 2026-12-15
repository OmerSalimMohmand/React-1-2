import { useState } from "react";
import Message from "./components/Message";
import { produce } from "immer";
import NavBar from "./components/NavBar";
import Carts from "./components/Carts";
import ExpandableText from "./components/ExpandableText";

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
    // setBugs(bugs.map((bug) => (bug.id === 1 ? { ...bug, fixed: true } : bug)));
    setBugs(
      produce((draft) => {
        const bug = draft.find((bug) => bug.id === 1);
        if (bug) bug.fixed = true;
      }),
    );
  };

  const [cartItems, setCartItems] = useState(["product1", "product2"]);

  const [game, setGame] = useState({
    id: 1,
    player: {
      name: "Ibrahim",
    },
  });

  const handleClick6 = () => {
    return setGame({
      ...game,
      player: { ...game.player, name: "Omer" },
    });
  };

  const [pizza, setPizza] = useState({
    name: "Hala Chicken Pizza",
    toppings: ["Mushroom"],
  });

  const handleClick7 = () => {
    setPizza({
      ...pizza,
      toppings: [...pizza.toppings, "Ketchup"],
    });
  };

  const [cart, setCart] = useState([
    { id: 1, title: "product1", quantity: 10 },
    { id: 2, title: "product2", quantity: 20 },
  ]);

  const handleClick8 = () => {
    setCart(
      cart.map((item) =>
        item.id === 1 ? { ...item, quantity: item.quantity + 5 } : item,
      ),
    );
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
      <br />
      <hr />
      <NavBar cartItemsCount={cartItems.length}></NavBar>
      <hr />
      <Carts
        cartItems={cartItems}
        onClear={() => setCartItems([])}
        onRemove={(item) =>
          setCartItems(cartItems.filter((cartItem) => cartItem != item))
        }
      ></Carts>
      <hr />
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick6()}
      >
        Change Player
      </button>
      <br />
      {JSON.stringify(game)}
      <hr />
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick7()}
      >
        Add Topping
      </button>
      <br />
      {JSON.stringify(pizza)}
      <hr />
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => handleClick8()}
      >
        Change Qty
      </button>
      <br />
      {JSON.stringify(cart)}
      <hr />
      <ExpandableText maxChars={100}>
        The sun was setting behind the mountains, painting the sky in shades of
        orange and purple. A gentle breeze moved through the trees as people
        walked along the quiet streets. Somewhere nearby, a little café was
        serving freshly brewed coffee, while soft music played in the
        background. Life seemed peaceful, and for a moment, nobody was in a
        hurry.
      </ExpandableText>
    </div>
  );
};

export default App;
